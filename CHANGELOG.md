# 更新日志

每个版本的说明也会显示在应用的更新窗口中。

## 0.1.4

- **New look**: warm, low-contrast surfaces, a clay accent, pill-shaped switches and toggles, and gentle spring motion, in light and dark mode.
  **全新界面**：暖色低对比的层次、陶土色强调色、胶囊形分段控件与开关、柔和的弹簧动效，浅色和深色模式均已适配。
- **Sortable tables**: on Apps and Hosts, click a column header to sort by it, again to reverse; the order is remembered. Ascending shows the smallest of all, not only of the first 500.
  **表格排序**：「应用」和「访问地址」页点击表头即可按该列排序，再点一次反向，排序方式会被记住；升序显示的是全部数据中最小的，而不只是前 500 条中的。
- Updates now come from this fork's releases (RedwindA/clash-traffic-desktop), signed with its own key: install this version by hand once; later versions update themselves.
  更新改为来自本仓库（RedwindA/clash-traffic-desktop）的 Release，并使用新的签名密钥：请手动安装一次本版本，之后的版本即可自动更新。

## 0.1.3

- **Languages**: English, 简体中文, 繁體中文, 日本語, 한국어 and Русский. The app follows the system; choose another in Settings → This computer → Language. The menus, the tray and the messages follow too.
  **多语言**：支持简体中文、繁體中文、English、日本語、한국어、Русский，默认跟随系统，可在「设置 → 本机 → 语言」中切换；菜单、菜单栏和提示信息同步切换。
- Names the app gives unknown traffic, such as "Unidentified process", show in your language and can be searched in it.
  “未识别进程”等名称按所选语言显示，也能用该语言搜索。
- Card headers wrap their tools under the title when space runs short; the macOS menu bar menus are translated.
  卡片标题栏空间不够时工具按钮自动换行；macOS 菜单栏菜单已翻译。

## 0.1.2

- **自动更新**：每天检查一次新版本，显示更新说明，一键下载安装并重启；也可以在「设置 → 软件更新」中改为自动安装，或从菜单栏图标、应用菜单「检查更新…」手动检查。更新包经过签名校验，通常只需下载有变化的部分。
- 开启 Clash Verge 系统代理时，检查和下载更新会经由 Clash 的代理端口访问 GitHub。
- 菜单栏图标重新绘制：更宽的猫脸、更粗的箭头，小尺寸下更清晰。
- macOS 窗口左上角：红绿灯按钮下移，与 Logo、页面标题之间的间距更协调；全屏时 Logo 和标题不再贴着顶部。

## 0.1.1

- 新图标：呼应 Clash Verge 的猫，眼睛是上传、下载两个箭头。
- 修复实时页“最近 5 分钟”速度曲线只显示填充、不显示线条。

## 0.1.0

- 首个版本：按应用、访问地址、节点、代理/直连、订阅、设备统计 Clash Verge 的流量；访问记录与实时连接；通过 Tailscale 自动合并多台电脑的统计，也可用共享文件夹或 WebDAV 同步。
