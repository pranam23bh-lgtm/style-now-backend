const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_DIR = path.join(__dirname, 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');

app.use(
  cors({
    origin: [
      'https://crimson-credit-eda4.pranam23bh.workers.dev',
      'http://localhost:3000',
      'http://127.0.0.1:5500'
    ],
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type']
  })
);

app.use(express.json({ limit: '10mb' }));

function ensureFiles() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(PRODUCTS_FILE)) fs.writeFileSync(PRODUCTS_FILE, '[]', 'utf8');
  if (!fs.existsSync(ORDERS_FILE)) fs.writeFileSync(ORDERS_FILE, '[]', 'utf8');
}

function readJson(file) {
  ensureFiles();
  try {
    const raw = fs.readFileSync(file, 'utf8').trim();
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeJson(file, data) {
  ensureFiles();
  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
}

app.get('/', (req, res) => {
  const orders = readJson(ORDERS_FILE);
  res.json({
    ok: true,
    service: 'STYLE now API',
    endpoints: [
      '/api/health',
      '/api/products',
      '/api/products/:id',
      '/api/orders'
    ],
    orderCount: orders.length,
    orders
  });
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'STYLE now API' });
});

app.get('/api/products', (req, res) => {
  res.json({ products: readJson(PRODUCTS_FILE) });
});

app.post('/api/products', (req, res) => {
  const products = readJson(PRODUCTS_FILE);
  const item = {
    id: req.body.id || 'prod_' + Date.now(),
    name: req.body.name || 'Untitled Item',
    category: req.body.category || 'General',
    price: Number(req.body.price) || 0,
    mrp: Number(req.body.mrp) || 0,
    image: req.body.image || '',
    inStock: req.body.inStock !== undefined ? Boolean(req.body.inStock) : true,
    createdAt: new Date().toISOString()
  };
  products.unshift(item);
  writeJson(PRODUCTS_FILE, products);
  res.status(201).json({ product: item });
});

app.patch('/api/products/:id', (req, res) => {
  const products = readJson(PRODUCTS_FILE);
  const idx = products.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  products[idx] = { ...products[idx], ...req.body };
  writeJson(PRODUCTS_FILE, products);
  res.json({ product: products[idx] });
});

app.delete('/api/products/:id', (req, res) => {
  const products = readJson(PRODUCTS_FILE).filter((p) => p.id !== req.params.id);
  writeJson(PRODUCTS_FILE, products);
  res.json({ deleted: true, id: req.params.id });
});

app.get('/api/orders', (req, res) => {
  const orders = readJson(ORDERS_FILE);
  res.json({ count: orders.length, orders });
});

app.post('/api/orders', (req, res) => {
  const orders = readJson(ORDERS_FILE);
  const order = {
    id: 'ORD-' + Date.now().toString().slice(-6),
    customer: req.body.customer || {},
    items: Array.isArray(req.body.items) ? req.body.items : [],
    total: Number(req.body.total) || 0,
    status: 'Placed',
    createdAt: new Date().toISOString()
  };
  orders.unshift(order);
  writeJson(ORDERS_FILE, orders);
  res.status(201).json({ order });
});

app.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});