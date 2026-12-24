'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const newsletter = require('./newsletter');
const { priceTable, planPrice } = require('./pricing');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
};

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

function serveFile(res, filePath) {
  const type = MIME[path.extname(filePath)] || 'text/html; charset=utf-8';
  res.writeHead(200, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff' });
  fs.createReadStream(filePath).pipe(res);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => { data += chunk; });
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

async function handler(req, res) {
  const url = new URL(req.url, 'http://localhost');

  if (req.method === 'POST' && url.pathname === '/api/subscribe') {
    let body;
    try {
      body = JSON.parse(await readBody(req));
    } catch {
      return sendJson(res, 400, { ok: false, error: 'Invalid JSON' });
    }
    const result = newsletter.subscribe(body.email);
    return sendJson(res, result.ok ? 200 : 400, result);
  }

  if (req.method === 'GET' && url.pathname === '/api/prices') {
    return sendJson(res, 200, priceTable());
  }

  if (req.method === 'GET' && url.pathname.startsWith('/api/prices/')) {
    const plan = url.pathname.slice('/api/prices/'.length);
    return sendJson(res, 200, planPrice(plan));
  }

  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  const requested = url.pathname === '/' ? '/index.html' : url.pathname;
  const filePath = path.normalize(path.join(PUBLIC_DIR, requested));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    return sendJson(res, 403, { error: 'Forbidden' });
  }
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    return serveFile(res, filePath);
  }
  // Anything else falls back to the home page.
  return serveFile(res, path.join(PUBLIC_DIR, 'index.html'));
}

function createServer() {
  return http.createServer((req, res) => {
    handler(req, res).catch((err) => {
      console.error(err);
      sendJson(res, 500, { error: 'Internal error' });
    });
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  createServer().listen(port, () => console.log(`acme-landing on http://localhost:${port}`));
}

module.exports = { createServer };
