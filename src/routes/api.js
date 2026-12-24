'use strict';

const newsletter = require('../newsletter');
const { priceTable } = require('../pricing');
const { sendJson, readBody } = require('../http');

// Answers an API request, or returns false when the path is not an API route.
async function handleApi(req, res, url) {
  if (req.method === 'POST' && url.pathname === '/api/subscribe') {
    let body;
    try {
      body = JSON.parse(await readBody(req));
    } catch {
      sendJson(res, 400, { ok: false, error: 'Invalid JSON' });
      return true;
    }
    const result = newsletter.subscribe(body.email);
    sendJson(res, result.ok ? 200 : 400, result);
    return true;
  }

  if (req.method === 'GET' && url.pathname === '/api/prices') {
    sendJson(res, 200, priceTable());
    return true;
  }

  return false;
}

module.exports = { handleApi };
