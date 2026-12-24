# acme-landing

The marketing site for Acme Widgets: a home page, a pricing page and a newsletter sign-up.
Plain Node.js, no dependencies.

## Run

```bash
npm start            # http://localhost:3000
PORT=8080 npm start
```

## Test

```bash
npm test
```

## Layout

| Path | What it is |
|---|---|
| `public/` | Static pages and styles |
| `src/server.js` | HTTP server: static files + `POST /api/subscribe` |
| `src/pricing.js` | Plan prices, annual discount, price formatting |
| `src/newsletter.js` | Email validation and the in-memory subscriber list |

## Endpoints

| Method | Path | Answer |
|---|---|---|
| `POST` | `/api/subscribe` | `{ ok }` or `{ ok: false, error }` |
| `GET` | `/api/prices` | Plans with monthly and yearly prices |
