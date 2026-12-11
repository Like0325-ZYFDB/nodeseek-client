# 参与完善

欢迎提 Issue、提 PR，或者只是说说哪里不好用。

## 反馈问题

请写明：系统和版本、软件版本、操作步骤、看到的提示，最好附截图。**截图前请遮住私信、邮箱等个人信息，不要贴 Cookie 或图床 API Key。**

## 代码结构

| 目录 | 内容 |
|---|---|
| `core/app.js`、`core/app.css` | 四端共用的全部界面和逻辑，大多数改动只需要改这里 |
| `desktop/` | Mac 和 Windows 外壳（Electron） |
| `ios/` | iPhone 外壳（Swift + WKWebView） |
| `android/` | 安卓外壳（Java + WebView，不用 Gradle） |
| `scripts/` | 打包与 iPhone 自签脚本 |

改完 `core/` 后运行 `python3 scripts/bundle.py`，再到 `desktop/` 运行 `npm start` 就能看到效果。

## 最需要帮忙的

- Windows 实机测试
- 各品牌安卓手机、平板测试
- iPhone 与安卓上的图片上传测试
- 投票、抽奖等目前跳转官网的功能

## 不接受的改动

自动签到、自动回帖、刷鸡腿、绕过人机验证等违反论坛规则的功能。
