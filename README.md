# 🎵 CiveBot-Meting

小c 的本地点歌服务：Meting 框架 + 网易云 VIP cookie，320k 完整版。

## 部署
1. `npm install @meting/core`
2. 把网易云 cookie 写入 `.cookie`（本身不提交，参考 .cookie.example）
3. `nohup node server.mjs > meting.log 2>&1 &`（端口 5200）
4. CiveBot 的 services/music.js 指向 `http://127.0.0.1:5200`

## 注意
- `.cookie` 是 VIP 登录凭证，绝不提交
- cookie 过期后重新抓取覆盖