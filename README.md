# Bulk URL Manager - Chrome Extension

一个简单易用的Chrome浏览器扩展，允许您同时打开多个URL链接。

## 功能特性

### 🎯 核心功能
- **批量打开URL**: 在文本框中输入多个URL，一键打开所有链接
- **智能URL验证**: 自动验证URL格式，支持自动添加http://协议
- **记住列表**: 可选择记住输入的URL列表，下次打开时自动加载
- **一键清空**: 快速清空所有输入的URL

### 📋 打开模式
1. **新标签页打开（默认）**: 所有URL在新标签页中打开
2. **单独窗口打开**: 每个URL在单独的浏览器窗口中打开
3. **按域名分组**: 相同域名的URL在同一窗口中打开，不同域名开启新窗口

### 💾 数据存储
- 使用Chrome同步存储，设置会在不同设备间同步
- 支持记住URL列表和用户偏好设置
- 隐私安全，所有数据仅存储在用户的Chrome账户中

## 安装方法

### 开发者模式安装
1. 打开Chrome浏览器
2. 访问 `chrome://extensions/`
3. 开启右上角的"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择包含此代码的文件夹
6. 插件将会出现在扩展程序列表中

### 图标生成（可选）
如果需要自定义图标：
1. 在浏览器中打开 `generate_icons.html`
2. 点击"Generate Icons"按钮
3. 下载生成的PNG文件到 `icons/` 文件夹
4. 重新加载扩展程序

### 使用方法
1. 点击浏览器工具栏中的插件图标
2. 在文本框中输入URL，每行一个
3. 选择需要的打开模式
4. 可选择"Remember the list"来保存输入的URL
5. 点击"OPEN URLS"按钮批量打开
6. 使用"CLEAR"按钮清空输入

## 文件结构

```
urlsMangler/
├── manifest.json          # 扩展配置文件
├── popup.html            # 弹出窗口HTML
├── popup.css             # 样式文件
├── popup.js              # 主要逻辑代码
├── icons/                # 图标文件夹
│   ├── icon16.png        # 16x16图标
│   ├── icon48.png        # 48x48图标
│   └── icon128.png       # 128x128图标
└── README.md            # 说明文档
```

## 技术特性

- **Manifest V3**: 使用最新的Chrome扩展API
- **现代JavaScript**: ES6+语法，模块化设计
- **响应式设计**: 适配不同屏幕尺寸
- **用户体验**: 优雅的状态提示和错误处理
- **性能优化**: 防止浏览器阻塞的延迟机制

## 权限说明

此扩展需要以下权限：
- **tabs**: 用于创建和管理标签页
- **storage**: 用于保存用户设置和URL列表

## 使用示例

### 输入格式
```
https://www.google.com
github.com
stackoverflow.com
https://developer.mozilla.org
```

### 支持的URL格式
- 完整URL: `https://www.example.com`
- 简化URL: `example.com` (自动添加http://)
- 带路径: `example.com/path/to/page`
- 带参数: `example.com?param=value`

## 开发说明

### 本地开发
1. 克隆或下载此项目
2. 使用VS Code等编辑器打开项目
3. 修改代码后重新加载扩展即可测试

### 代码结构
- `popup.js`: 包含所有主要功能逻辑
- `popup.html`: 定义用户界面结构
- `popup.css`: 控制界面样式和布局
- `manifest.json`: 配置扩展权限和元数据

## 版本历史

### v1.0 (当前版本)
- 初始版本发布
- 基本的URL批量打开功能
- 三种打开模式
- 数据持久化存储
- 用户友好的界面设计

## 许可证

此项目基于MIT许可证开源。

## 作者

By: Rana Code Labs

---

**注意**: 此扩展仅供学习和个人使用。请遵守网站的使用条款和相关法律法规。 