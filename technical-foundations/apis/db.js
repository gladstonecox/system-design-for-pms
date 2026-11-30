// In-memory, Postgres-compatible database so the server runs locally with no install.
// Data resets every time the server restarts. Seed data matches the examples in README.md.
const { newDb } = require('pg-mem');

const db = newDb();

db.public.none(`
  CREATE TABLE customers (
    id SERIAL PRIMARY KEY,
    name TEXT,
    email TEXT,
    address TEXT
  );
  CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    customer_id INTEGER,
    order_date TEXT,
    total NUMERIC
  );
  CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER,
    product_name TEXT,
    price NUMERIC,
    quantity INTEGER
  );

  INSERT INTO customers (name, email, address) VALUES
    ('John', 'john@example.com', '123 Main St'),
    ('Jane', 'jane@example.com', '456 Oak Ave');
  INSERT INTO orders (customer_id, order_date, total) VALUES
    (2, '2023-07-01', 200),
    (1, '2023-06-29', 150);
  INSERT INTO order_items (order_id, product_name, price, quantity) VALUES
    (1, 'T-shirt', 20, 2),
    (2, 'Shoes', 50, 1);
`);

const { Client } = db.adapters.createPg();

module.exports = new Client();
