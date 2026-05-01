// DOM元素
const urlInput = document.getElementById('urlInput');
const rememberCheckbox = document.getElementById('rememberList');
const openBtn = document.getElementById('openUrls');
const clearBtn = document.getElementById('clearBtn');
const radioButtons = document.querySelectorAll('input[name="openMode"]');

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    loadSavedData();
    setupEventListeners();
});

// 设置事件监听器
function setupEventListeners() {
    openBtn.addEventListener('click', openUrls);
    clearBtn.addEventListener('click', clearUrls);
    rememberCheckbox.addEventListener('change', saveSettings);
    radioButtons.forEach(radio => {
        radio.addEventListener('change', saveSettings);
    });
    
    // 自动保存URL输入
    urlInput.addEventListener('input', function() {
        if (rememberCheckbox.checked) {
            saveUrls();
        }
    });
}

// 加载保存的数据
function loadSavedData() {
    chrome.storage.sync.get(['urls', 'rememberList', 'openMode'], function(result) {
        if (result.urls && result.rememberList) {
            urlInput.value = result.urls;
            rememberCheckbox.checked = true;
        }
        
        if (result.openMode) {
            const radio = document.querySelector(`input[value="${result.openMode}"]`);
            if (radio) {
                radio.checked = true;
            }
        }
    });
}

// 保存设置
function saveSettings() {
    const openMode = document.querySelector('input[name="openMode"]:checked').value;
    
    chrome.storage.sync.set({
        rememberList: rememberCheckbox.checked,
        openMode: openMode
    });
    
    if (rememberCheckbox.checked) {
        saveUrls();
    } else {
        // 如果不记住列表，清除保存的URL
        chrome.storage.sync.remove(['urls']);
    }
}

// 保存URLs
function saveUrls() {
    if (rememberCheckbox.checked) {
        chrome.storage.sync.set({
            urls: urlInput.value
        });
    }
}

// 解析和验证URLs
function parseUrls(text) {
    const urls = text.split('\n')
        .map(url => url.trim())
        .filter(url => url.length > 0);
    
    const validUrls = [];
    const invalidUrls = [];
    
    urls.forEach(url => {
        if (isValidUrl(url)) {
            validUrls.push(url);
        } else {
            invalidUrls.push(url);
        }
    });
    
    return { validUrls, invalidUrls };
}

// 验证URL
function isValidUrl(string) {
    try {
        // 如果没有协议，添加http://
        if (!string.match(/^https?:\/\//)) {
            string = 'http://' + string;
        }
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// 标准化URL
function normalizeUrl(url) {
    if (!url.match(/^https?:\/\//)) {
        return 'http://' + url;
    }
    return url;
}

// 按域名分组URLs
function groupUrlsByDomain(urls) {
    const groups = {};
    urls.forEach(url => {
        try {
            const domain = new URL(normalizeUrl(url)).hostname;
            if (!groups[domain]) {
                groups[domain] = [];
            }
            groups[domain].push(url);
        } catch (e) {
            // 如果URL无效，放入未知组
            if (!groups['unknown']) {
                groups['unknown'] = [];
            }
            groups['unknown'].push(url);
        }
    });
    return groups;
}

// 显示状态消息
function showStatusMessage(message, type = 'success') {
    // 移除现有的状态消息
    const existingMessage = document.querySelector('.status-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `status-message status-${type}`;
    messageDiv.textContent = message;
    
    // 在按钮后面插入消息
    const buttonSection = document.querySelector('.button-section');
    buttonSection.parentNode.insertBefore(messageDiv, buttonSection.nextSibling);
    
    // 3秒后自动移除消息
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 3000);
}

// 打开URLs
function openUrls() {
    const text = urlInput.value.trim();
    if (!text) {
        showStatusMessage('Please enter some URLs', 'error');
        return;
    }
    
    const { validUrls, invalidUrls } = parseUrls(text);
    
    if (validUrls.length === 0) {
        showStatusMessage('No valid URLs found', 'error');
        return;
    }
    
    if (invalidUrls.length > 0) {
        showStatusMessage(`${invalidUrls.length} invalid URLs skipped`, 'error');
    }
    
    const openMode = document.querySelector('input[name="openMode"]:checked').value;
    
    switch (openMode) {
        case 'newTab':
            openInNewTabs(validUrls);
            break;
        case 'separateWindow':
            openInSeparateWindows(validUrls);
            break;
        case 'groupByDomain':
            openGroupedByDomain(validUrls);
            break;
    }
    
    showStatusMessage(`Opened ${validUrls.length} URLs`);
}

// 在新标签页中打开
function openInNewTabs(urls) {
    urls.forEach((url, index) => {
        setTimeout(() => {
            chrome.tabs.create({
                url: normalizeUrl(url),
                active: index === 0 // 只有第一个标签页激活
            });
        }, index * 100); // 稍微延迟以避免浏览器限制
    });
}

// 在单独窗口中打开
function openInSeparateWindows(urls) {
    urls.forEach((url, index) => {
        setTimeout(() => {
            chrome.windows.create({
                url: normalizeUrl(url),
                type: 'normal'
            });
        }, index * 200); // 更长的延迟
    });
}

// 按域名分组打开
function openGroupedByDomain(urls) {
    const groups = groupUrlsByDomain(urls);
    let windowIndex = 0;
    
    Object.keys(groups).forEach(domain => {
        setTimeout(() => {
            const domainUrls = groups[domain].map(url => normalizeUrl(url));
            
            // 为每个域名创建一个新窗口
            chrome.windows.create({
                url: domainUrls[0],
                type: 'normal'
            }, (window) => {
                // 在同一窗口中打开该域名的其他URL
                for (let i = 1; i < domainUrls.length; i++) {
                    setTimeout(() => {
                        chrome.tabs.create({
                            url: domainUrls[i],
                            windowId: window.id
                        });
                    }, i * 100);
                }
            });
        }, windowIndex * 300);
        windowIndex++;
    });
}

// 清空URLs
function clearUrls() {
    urlInput.value = '';
    
    // 如果启用了记住列表，也要清除存储的数据
    if (rememberCheckbox.checked) {
        chrome.storage.sync.remove(['urls']);
    }
    
    // 移除状态消息
    const statusMessage = document.querySelector('.status-message');
    if (statusMessage) {
        statusMessage.remove();
    }
    
    showStatusMessage('URLs cleared');
} 