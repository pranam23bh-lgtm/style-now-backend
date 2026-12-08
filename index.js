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

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderOrdersDashboardHtml(orders, productsCount) {
  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);

  const orderCards = orders.length
    ? orders
        .map((order) => {
          const customer = order.customer || {};
          const items = Array.isArray(order.items) ? order.items : [];
          const itemsMarkup = items.length
            ? items
                .map(
                  (item) => `
                  <li class="item-row">
                    <span>
                      <strong>${escapeHtml(item.name || item.productId || 'Item')}</strong>
                      ${item.size ? `<span class="tag">Size: ${escapeHtml(item.size)}</span>` : ''}
                      ${item.color ? `<span class="tag">${escapeHtml(item.color)}</span>` : ''}
                    </span>
                    <span>×${Number(item.qty) || 1} • ₹${(Number(item.price) || 0).toLocaleString('en-IN')}</span>
                  </li>
                `
                )
                .join('')
            : `<li class="item-row muted"><span>No item details</span><span>—</span></li>`;

          return `
            <article class="order-card">
              <div class="order-top">
                <div>
                  <span class="order-id">${escapeHtml(order.id || 'ORDER')}</span>
                  <div class="order-date">${escapeHtml(order.createdAt || '')}</div>
                </div>
                <div class="order-right">
                  <span class="badge">${escapeHtml(order.status || 'Placed')}</span>
                  <div class="order-total">₹${(Number(order.total) || 0).toLocaleString('en-IN')}</div>
                </div>
              </div>
              <div class="customer-box">
                <div><strong>Customer:</strong> ${escapeHtml(customer.name || 'Guest')}</div>
                ${customer.phone ? `<div><strong>Phone:</strong> ${escapeHtml(customer.phone)}</div>` : ''}
                ${customer.address ? `<div><strong>Address:</strong> ${escapeHtml(customer.address)}</div>` : ''}
                ${customer.paymentMethod ? `<div><strong>Payment:</strong> ${escapeHtml(customer.paymentMethod)}</div>` : ''}
              </div>
              <ul class="items-list">${itemsMarkup}</ul>
            </article>
          `;
        })
        .join('')
    : `
      <div class="empty-state">
        <h3>No orders yet</h3>
        <p>Place a test order from your storefront to see it appear here live.</p>
      </div>
    `;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>STYLE now — Backend & Orders Dashboard</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #f6f4ef;
      color: #151413;
      padding: 24px 16px 48px;
    }
    .container {
      max-width: 920px;
      margin: 0 auto;
    }
    .hero {
      background: #151413;
      color: #faf9f6;
      border-radius: 20px;
      padding: 24px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .eyebrow {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: #e88b68;
      margin-bottom: 6px;
    }
    h1 {
      margin: 0;
      font-size: 28px;
      line-height: 1.15;
    }
    .subtitle {
      margin: 6px 0 0;
      font-size: 13px;
      color: #c8c3b9;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .btn {
      text-decoration: none;
      font-size: 13px;
      font-weight: 700;
      padding: 10px 16px;
      border-radius: 12px;
      background: #c85a32;
      color: #fff;
      border: 1px solid #c85a32;
    }
    .btn.secondary {
      background: transparent;
      color: #faf9f6;
      border-color: rgba(255,255,255,0.22);
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
      gap: 14px;
      margin-top: 18px;
    }
    .stat-card {
      background: #fff;
      border: 1px solid #e6e2d8;
      border-radius: 16px;
      padding: 16px 18px;
    }
    .stat-label {
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      color: #746f66;
    }
    .stat-value {
      font-size: 24px;
      font-weight: 800;
      margin-top: 6px;
    }
    .section-head {
      margin: 26px 0 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .section-head h2 {
      margin: 0;
      font-size: 20px;
    }
    .orders-grid {
      display: grid;
      gap: 14px;
    }
    .order-card {
      background: #fff;
      border: 1px solid #e6e2d8;
      border-radius: 18px;
      padding: 18px;
    }
    .order-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      padding-bottom: 12px;
      border-bottom: 1px solid #f0ece3;
    }
    .order-id {
      font-size: 16px;
      font-weight: 800;
    }
    .order-date {
      font-size: 12px;
      color: #746f66;
      margin-top: 3px;
    }
    .order-right {
      text-align: right;
    }
    .badge {
      display: inline-block;
      background: #eef8f1;
      color: #166534;
      font-size: 11px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 999px;
    }
    .order-total {
      font-size: 18px;
      font-weight: 800;
      margin-top: 6px;
    }
    .customer-box {
      margin-top: 12px;
      font-size: 13px;
      line-height: 1.55;
      color: #3a3732;
      background: #faf9f6;
      padding: 10px 12px;
      border-radius: 12px;
    }
    .items-list {
      list-style: none;
      margin: 12px 0 0;
      padding: 0;
      display: grid;
      gap: 8px;
    }
    .item-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
      padding: 8px 10px;
      border: 1px solid #f0ece3;
      border-radius: 10px;
      gap: 10px;
    }
    .tag {
      display: inline-block;
      margin-left: 6px;
      padding: 2px 7px;
      font-size: 11px;
      border-radius: 6px;
      background: #f3f0e8;
      color: #4d4840;
    }
    .empty-state, .muted {
      color: #746f66;
    }
    .empty-state {
      background: #fff;
      border: 1px solid #e6e2d8;
      border-radius: 18px;
      padding: 36px 20px;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="container">
    <section class="hero">
      <div>
        <div class="eyebrow">STYLE now • Backend Console</div>
        <h1>Orders &amp; API Status</h1>
        <p class="subtitle">Connected storefront: https://crimson-credit-eda4.pranam23bh.workers.dev</p>
      </div>
      <div class="actions">
        <a class="btn" href="/">Refresh Orders</a>
        <a class="btn secondary" href="/api/orders">JSON /api/orders</a>
        <a class="btn secondary" href="/api/products">JSON /api/products</a>
        <a class="btn secondary" href="/api/health">Health</a>
      </div>
    </section>

    <section class="stats">
      <div class="stat-card">
        <div class="stat-label">Service Status</div>
        <div class="stat-value">Online</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Total Orders</div>
        <div class="stat-value">${orders.length}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Order Volume</div>
        <div class="stat-value">₹${totalRevenue.toLocaleString('en-IN')}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Stored Products</div>
        <div class="stat-value">${productsCount}</div>
      </div>
    </section>

    <div class="section-head">
      <h2>Recent Orders</h2>
    </div>

    <section class="orders-grid">
      ${orderCards}
    </section>
  </div>
</body>
</html>`;
}

app.get('/', (req, res) => {
  const orders = readJson(ORDERS_FILE);
  const products = readJson(PRODUCTS_FILE);
  if (req.accepts('html')) {
    return res.send(renderOrdersDashboardHtml(orders, products.length));
  }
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