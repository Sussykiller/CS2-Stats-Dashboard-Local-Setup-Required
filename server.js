const http = require('http');
const https = require('https');
const fs = require('fs');
const url = require('url');

const PORT = 3000;

const ALLOWED = [
  'https://api.steampowered.com/',
  'https://steamcommunity.com/inventory/',
  'https://steamcommunity.com/market/priceoverview/'
];

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');

  const parsed = url.parse(req.url, true);

  if (parsed.pathname === '/') {
    fs.readFile('./index.html', (err, data) => {
      if (err) { res.writeHead(404); res.end('index.html not found'); return; }
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    });
    return;
  }

  if (parsed.pathname === '/steam') {
    const target = parsed.query.url;
    const allowed = ALLOWED.some(prefix => target && target.startsWith(prefix));
    if (!allowed) {
      res.writeHead(400); res.end('Invalid URL'); return;
    }
    https.get(target, (steamRes) => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      steamRes.pipe(res);
    }).on('error', (e) => {
      res.writeHead(500); res.end('Steam API error: ' + e.message);
    });
    return;
  }

  res.writeHead(404); res.end('Not found');
});

server.listen(PORT, () => {
  console.log(`CS2 Dashboard running at http://localhost:${PORT}`);
});
