import Meting from '@meting/core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cookieFile = path.join(__dirname, '.cookie');
const NETEASE_COOKIE = process.env.NETEASE_COOKIE || (fs.existsSync(cookieFile) ? fs.readFileSync(cookieFile, 'utf8').replace(/\s+/g, ' ').trim() : '');

const PORT = Number(process.env.PORT || 5200);
const cache = {};

function getMeting(site) {
    if (!cache[site]) {
        const m = new Meting(site);
        m.format(true);
        if (site === 'netease' && NETEASE_COOKIE) {
            m.cookie(NETEASE_COOKIE);
            console.log('🍪 已注入网易云 cookie');
        }
        cache[site] = m;
    }
    return cache[site];
}

const server = http.createServer(async (req, res) => {
    const u = new URL(req.url, `http://127.0.0.1:${PORT}`);
    if (u.pathname !== '/api.php') {
        res.writeHead(404);
        return res.end('not found');
    }
    const types = u.searchParams.get('types');
    const source = u.searchParams.get('source') || 'netease';
    const name = u.searchParams.get('name') || '';
    const id = u.searchParams.get('id') || '';
    const count = Number(u.searchParams.get('count') || 5);
    const size = u.searchParams.get('size') || 300;

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    try {
        const m = getMeting(source);
        let out;
                if (types === 'search') {
            out = JSON.parse(await m.search(name, { page: 1, limit: count }));
        } else if (types === 'url') {
            out = JSON.parse(await m.url(id, Number(u.searchParams.get('br') || 320)));
        } else if (types === 'lyric') {
            out = JSON.parse(await m.lyric(id));
        } else if (types === 'pic') {
            out = JSON.parse(await m.pic(id, size));
        } else if (types === 'album-search') {
            const r = await fetch(`https://music.163.com/api/search/get?csrf_token=&s=${encodeURIComponent(name)}&type=10&offset=0&total=true&limit=${count}`, {
                headers: { 'User-Agent': 'Mozilla/5.0', 'Referer': 'https://music.163.com', 'Cookie': 'os=pc' }
            });
            const j = await r.json();
            out = (j.result && j.result.albums) || [];
        } else if (types === 'album-songs') {
            out = JSON.parse(await m.album(id));
        } else {
            res.writeHead(400);
            return res.end(JSON.stringify({ error: 'unknown types' }));
        }
        res.end(JSON.stringify(out));
    } catch (e) {
        console.log('Meting 出错:', e.message);
        res.writeHead(500);
        res.end(JSON.stringify({ error: e.message }));
    }
});

server.listen(PORT, '127.0.0.1', () => {
    console.log(`🎵 Meting 服务已启动：http://127.0.0.1:${PORT}`);
});