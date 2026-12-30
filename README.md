# NodeSeek 第三方客户端

Mac、Windows、iPhone（含 iPhone Duo）、安卓四端统一风格的 NodeSeek 客户端。**非官方项目，与 NodeSeek 官方无关。**

## 功能

- 版块、新评论/新帖排序、无限下拉、置顶收纳、新回复数提示
- 楼层跳转、只看楼主、引用回复、续读位置、看图缩放与左右切换、Callout 提示框
- 楼层里显示用户等级（Lv0–Lv6），鼠标悬停或点一下可看注册天数、主题、评论和鸡腿数，可在设置里关闭
- 站内搜索可按新评论 / 新帖子排序
- 发帖与回复：Markdown、表情、预览、自动存草稿
- 图片上传：选图、粘贴、拖拽，自动压缩并去除位置信息，上传到 NodeImage
- 论坛邮箱：内置官方 NS 邮箱（seek.li）
- 消息（回复、@、私信）、收藏、手动签到、鸡腿记录、用户主页
- 关键词提醒、高亮与屏蔽、用户备注、浏览历史、设置备份
- Mac 与 Windows 可选「加密直连（实验）」：加密 DNS + ECH，默认关闭，DoH 地址由用户填写，不保证可用
- 深色模式；标准 / 紧凑两种排版；宽屏三栏；iPhone Duo 分栏对齐折痕、外屏侧边导航

## 安装

| 平台 | 文件 | 说明 |
|---|---|---|
| Mac（Apple 芯片） | `NodeSeek-mac-arm64.dmg` | 没有 Apple 公证。提示无法打开时，在终端运行 `xattr -dr com.apple.quarantine /Applications/NodeSeek.app` |
| Mac（Intel） | `NodeSeek-mac-x64.dmg` | 同上 |
| Windows 10/11 x64 | `NodeSeek-Windows-Setup.exe` | 没有代码签名，SmartScreen 提示时点「更多信息 → 仍要运行」 |
| 安卓 8.0+ | `NodeSeek-Android.apk` | 允许安装未知来源应用 |
| iOS 17+ | `NodeSeek-unsigned.ipa` | 未签名，用 AltStore、SideStore、Sideloadly 等自签；或按下面的方法用 Mac 自动自签 |

`SHA256SUMS.txt` 可以校验文件。

### iPhone 自动自签（需要 Mac 和 Xcode 27.1+）

免费 Apple ID 的签名 7 天过期，续签不会丢数据。先在 Xcode → Settings → Accounts 登录 Apple ID，手机打开开发者模式并与 Mac 配对，然后：

```bash
python3 scripts/iphone-sign.py
```

`--enable` 开启自动更新和自动续签：每 4 小时检查一次，GitHub 发布了新版本就自动下载源码、编译并装到手机上，签名剩余不足 3 天时自动续签。手机不在身边时会等下次再试，只有签名快过期时才弹通知提醒。`--status` 查看剩余时间和已安装版本，`--disable` 关闭。Mac 需要开机且没有睡眠，手机和 Mac 连在同一 Wi-Fi 或用数据线连接。

## 隐私与安全

- 软件直接打开 nodeseek.com，登录在官方页面完成，没有中间服务器，也不收集任何数据
- 图床密钥只存在本机原生端，网页脚本拿不到，只会发给 api.nodeimage.com
- 不含自动签到、自动回帖等刷鸡腿功能，请遵守论坛规则

## 从源码构建

- 改界面：编辑 `core/`，运行 `python3 scripts/bundle.py`
- 桌面端：在 `desktop/` 运行 `npm install`，再运行 `npm run dist`
- 安卓：`bash scripts/build-android.sh`（需要 JDK 17、Android SDK 35；签名密钥首次自动生成，请自行备份 `android/signing`，不要公开）

## 一起完善

欢迎提 Issue 和 PR，参见 [CONTRIBUTING.md](CONTRIBUTING.md)。觉得好用的话，点个 Star 就是最大的支持。

## 许可

MIT。接口行为参考了 [chentyke/iNod](https://github.com/chentyke/iNod)（MIT）；用户等级的查询方式参考了 [NodeSeek X](https://github.com/NodeSeekX/userscript) 的思路，代码是重新写的。
