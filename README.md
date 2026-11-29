# 🎵 CiveBot-Meting

小c 的本地点歌服务——基于 [Meting](https://github.com/metowolf/Meting) Node.js 框架 + 网易云 VIP cookie，为 [CiveBot](https://github.com/CiveStudio/CiveBot) 提供搜索、320k 完整版直链、歌词与封面。

## ✨ 功能

| 接口 | 说明 |
| --- | --- |
| `types=search` | 搜索歌曲（多平台源，默认网易云） |
| `types=url` | 播放直链（VIP cookie 下 320k 完整版），支持 `br` 参数（128/192/320） |
| `types=lyric` | LRC 歌词 |
| `types=pic` | 专辑封面 |
| `types=album-search` | 搜索专辑 |
| `types=album-songs` | 专辑曲目列表 |

接口风格与 GD 音乐台一致，CiveBot 的 `services/music.js` 直接兼容。

## 📦 部署

1. `git clone https://github.com/CiveStudio/CiveBot-Meting.git ~/Meting`
2. `cd ~/Meting && npm install @meting/core`
3. 配置网易云 cookie（见下方「Cookie」）
4. `nohup node server.mjs > meting.log 2>&1 &`
5. 验证：`curl -s "http://127.0.0.1:5200/api.php?types=search&name=test&count=2"`

## 🍪 Cookie（VIP 完整版的关键）

`.cookie` 是网易云登录凭证（`MUSIC_U` / `__csrf` 等），**不入库**（`.gitignore` 已忽略）。

**获取方式**：手机浏览器（Via 等）切电脑模式登录 music.163.com，复制请求 Cookie，写入 `~/Meting/.cookie`（一行）。

**过期处理**：点歌变 30 秒试听时，重新登录抓一次 cookie 覆盖 `.cookie`，重启服务即可。

## 📁 目录

| 文件 | 说明 |
| --- | --- |
| `server.mjs` | HTTP 服务（端口 5200，复刻 GD 接口格式，自动读 `.cookie`） |
| `package.json` | 依赖 `@meting/core` |
| `.cookie` | 网易云 cookie（本地，不入库） |
| `.cookie.example` | cookie 模板 |
| `netease-login.py` | 扫码登录脚本（风控时备用） |

## ⚠️ 注意

- 点歌时**别开梯子**（网易云限制海外 IP，直链会失败）
- 端口默认 5200，可用 `PORT=xxxx` 覆盖
- 仅供个人使用，勿公开部署

## 🔗 相关仓库

- [CiveBot](https://github.com/CiveStudio/CiveBot) —— 本体
- [CiveBot-Extensions](https://github.com/CiveStudio/CiveBot-Extensions) —— 插件扩展
- [Meting](https://github.com/metowolf/Meting) —— 上游框架