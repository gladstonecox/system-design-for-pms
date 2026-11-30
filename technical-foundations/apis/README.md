# APIs

Local copy of Colin Matthews' ecommerce API server, for the APIs module exercises.
Original: https://github.com/colinmatthews/T4P-FinalServer (his hosted Railway version is offline).

## Run it

```
cd apis
npm install
npm start
```

The server runs at **http://localhost:3000**. Leave the terminal open while you use Postman; press Ctrl+C to stop it.

## Using it in Postman

- Base URL: `http://localhost:3000`
- Header on every request to `/customers`, `/orders`, `/order_items`: `Authorization: Bearer 123ABC`
- `GET /` needs no header (it only lists the supported endpoints and methods).
- Without the header, the three resource endpoints return `401 Unauthorized`.

## What differs from Colin's original

His server expects a hosted PostgreSQL database. To run with no setup, this copy uses
[`pg-mem`](https://github.com/oguimbal/pg-mem), an in-memory Postgres-compatible database:

- `db.js` (new): creates the tables and seeds the example data from his README.
- `index.js`: uses `require('./db')` instead of a real Postgres connection. Routes are unchanged.
- `package.json`: added a `start` script and the `pg-mem` dependency.

Data lives in memory only, so **every restart resets it** to the seed data.

## Exercise answers

Add your notes here as you go (status codes and responses for each request).
