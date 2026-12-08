const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_DIR = path.join(__dirname, 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');

const DEFAULT_INDIAN_SIZE_CHART = {
  S:  { label: 'S (IN 36)',  chest: '36 in', waist: '30 in', length: '27.0 in' },
  M:  { label: 'M (IN 38)',  chest: '38 in', waist: '32 in', length: '28.0 in' },
  L:  { label: 'L (IN 40)',  chest: '40 in', waist: '34 in', length: '29.0 in' },
  XL: { label: 'XL (IN 42)', chest: '42 in', waist: '36 in', length: '30.0 in' }
};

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

function sanitizeSizeStock(input = {}) {
  return {
    S: Math.max(0, Number(input.S ?? input.s ?? 0) || 0),
    M: Math.max(0, Number(input.M ?? input.m ?? 0) || 0),
    L: Math.max(0, Number(input.L ?? input.l ?? 0) || 0),
    XL: Math.max(0, Number(input.XL ?? input.xl ?? 0) || 0)
  };
}

function sanitizeSizeChart(input = {}) {
  const chart = {};
  for (const sz of ['S', 'M', 'L', 'XL']) {
    const base = DEFAULT_INDIAN_SIZE_CHART[sz];
    const src = input[sz] || {};
    chart[sz] = {
      label: String(src.label || base.label),
      chest: String(src.chest || base.chest),
      waist: String(src.waist || base.waist),
      length: String(src.length || base.length)
    };
  }
  return chart;
}

function buildProductRecord(body, existing = null) {
  const base = existing || {};
  const stockBySize = body.stockBySize
    ? sanitizeSizeStock(body.stockBySize)
    : base.stockBySize || { S: 5, M: 5, L: 5, XL: 4 };

  const sumSizes = stockBySize.S + stockBySize.M + stockBySize.L + stockBySize.XL;
  const stockLeft =
    body.stockLeft !== undefined ? Math.max(0, Number(body.stockLeft) || 0) : sumSizes;

  const rawPrice = body.price !== undefined ? Number(body.price) || 0 : Number(base.price) || 0;
  const rawMrp = body.mrp !== undefined ? Number(body.mrp) || 0 : Number(base.mrp) || 0;
  const rawDiscount =
    body.discountPercent !== undefined
      ? Math.max(0, Math.min(95, Number(body.discountPercent) || 0))
      : base.discountPercent || 0;

  let finalPrice = rawPrice;
  let finalMrp = rawMrp;
  let discountPercent = rawDiscount;

  if (rawDiscount > 0 && rawMrp > 0) {
    finalPrice = Math.round(rawMrp * (1 - rawDiscount / 100));
    finalMrp = rawMrp;
  } else if (rawDiscount > 0 && rawPrice > 0 && !rawMrp) {
    finalMrp = Math.round(rawPrice / (1 - rawDiscount / 100));
    finalPrice = rawPrice;
  } else if (finalMrp > finalPrice && finalMrp > 0) {
    discountPercent = Math.round(((finalMrp - finalPrice) / finalMrp) * 100);
  } else if (finalPrice > 0 && !finalMrp) {
    finalMrp = finalPrice;
  }

  const indianSizeChart = body.indianSizeChart
    ? sanitizeSizeChart(body.indianSizeChart)
    : base.indianSizeChart || sanitizeSizeChart({});

  return {
    ...base,
    id: body.id || base.id || 'prod_' + Date.now(),
    title: body.title || body.name || base.title || 'Untitled Item',
    name: body.name || body.title || base.name || 'Untitled Item',
    category: body.category || base.category || 'Tops',
    price: finalPrice,
    mrp: finalMrp,
    discountPercent,
    stockLeft,
    stockBySize,
    sizes: ['S', 'M', 'L', 'XL'],
    indianSizeChart,
    image: body.image !== undefined ? String(body.image).trim() : (base.image || ''),
    video: body.video !== undefined ? String(body.video).trim() : (base.video || ''),
    fabricNotes: body.fabricNotes || body.description || base.fabricNotes || 'Indian standard size fit (S, M, L, XL).',
    inStock: body.inStock !== undefined ? Boolean(body.inStock) : stockLeft > 0,
    createdAt: base.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
}

function renderDashboardHtml(orders, products) {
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
                      <strong>${escapeHtml(item.name || item.title || item.productId || 'Item')}</strong>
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

  const productRows = products.length
    ? products
        .map((p) => {
          const sb = p.stockBySize || { S: 0, M: 0, L: 0, XL: 0 };
          return `
            <div class="prod-row">
              <div>
                <strong>${escapeHtml(p.title || p.name)}</strong>
                <span class="tag">${escapeHtml(p.category || 'General')}</span>
                <span class="tag">₹${Number(p.price || 0).toLocaleString('en-IN')}</span>
                ${p.discountPercent ? `<span class="tag disc">${Number(p.discountPercent)}% OFF</span>` : ''}
                <div class="muted small">
                  Left: <strong>${Number(p.stockLeft ?? 0)}</strong> (S:${sb.S}, M:${sb.M}, L:${sb.L}, XL:${sb.XL})
                  ${p.image ? ' • Photo ✓' : ''} ${p.video ? ' • Video ✓' : ''}
                </div>
              </div>
              <button class="del-btn" onclick="deleteProduct('${escapeHtml(p.id)}')">Delete</button>
            </div>
          `;
        })
        .join('')
    : `<p class="muted small">No custom API products added yet.</p>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>STYLE now — Backend, Catalog & Orders</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f6f4ef; color: #151413; padding: 24px 16px 56px; }
    .container { max-width: 960px; margin: 0 auto; }
    .hero { background: #151413; color: #faf9f6; border-radius: 20px; padding: 24px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
    .eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: #e88b68; margin-bottom: 6px; }
    h1 { margin: 0; font-size: 28px; line-height: 1.15; }
    .subtitle { margin: 6px 0 0; font-size: 13px; color: #c8c3b9; }
    .actions { display: flex; flex-wrap: wrap; gap: 10px; }
    .btn { text-decoration: none; cursor: pointer; font-size: 13px; font-weight: 700; padding: 10px 16px; border-radius: 12px; background: #c85a32; color: #fff; border: 1px solid #c85a32; }
    .btn.secondary { background: transparent; color: #faf9f6; border-color: rgba(255,255,255,0.22); }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px; margin-top: 18px; }
    .stat-card, .panel { background: #fff; border: 1px solid #e6e2d8; border-radius: 18px; padding: 18px; }
    .stat-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.12em; color: #746f66; }
    .stat-value { font-size: 24px; font-weight: 800; margin-top: 6px; }
    .section-head { margin: 26px 0 12px; display: flex; align-items: center; justify-content: space-between; }
    .section-head h2 { margin: 0; font-size: 20px; }
    .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
    .form-grid .full { grid-column: 1 / -1; }
    label { display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; color: #5c574f; margin-bottom: 4px; }
    input, select, textarea { width: 100%; padding: 9px 11px; border: 1px solid #dcd6c8; border-radius: 10px; font-size: 13px; background: #faf9f6; color: #151413; }
    .size-box-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-top: 8px; }
    .size-card-input { background: #faf9f6; border: 1px solid #e6e2d8; border-radius: 12px; padding: 10px; }
    .size-card-input strong { display: block; font-size: 13px; margin-bottom: 6px; }
    .prod-list { display: grid; gap: 10px; margin-top: 14px; }
    .prod-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 12px; border: 1px solid #ece8de; border-radius: 12px; background: #faf9f6; }
    .del-btn { background: #fff; color: #b91c1c; border: 1px solid #fecaca; border-radius: 8px; padding: 6px 10px; font-size: 12px; font-weight: 700; cursor: pointer; }
    .orders-grid { display: grid; gap: 14px; }
    .order-card { background: #fff; border: 1px solid #e6e2d8; border-radius: 18px; padding: 18px; }
    .order-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; padding-bottom: 12px; border-bottom: 1px solid #f0ece3; }
    .order-id { font-size: 16px; font-weight: 800; }
    .order-date { font-size: 12px; color: #746f66; margin-top: 3px; }
    .order-right { text-align: right; }
    .badge { display: inline-block; background: #eef8f1; color: #166534; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 999px; }
    .order-total { font-size: 18px; font-weight: 800; margin-top: 6px; }
    .customer-box { margin-top: 12px; font-size: 13px; line-height: 1.55; color: #3a3732; background: #faf9f6; padding: 10px 12px; border-radius: 12px; }
    .items-list { list-style: none; margin: 12px 0 0; padding: 0; display: grid; gap: 8px; }
    .item-row { display: flex; justify-content: space-between; align-items: center; font-size: 13px; padding: 8px 10px; border: 1px solid #f0ece3; border-radius: 10px; gap: 10px; }
    .tag { display: inline-block; margin-left: 6px; padding: 2px 7px; font-size: 11px; border-radius: 6px; background: #f3f0e8; color: #4d4840; }
    .tag.disc { background: #fff0ea; color: #c85a32; font-weight: 700; }
    .empty-state, .muted { color: #746f66; }
    .small { font-size: 12px; margin-top: 4px; }
    .empty-state { background: #fff; border: 1px solid #e6e2d8; border-radius: 18px; padding: 36px 20px; text-align: center; }
    #form-status { margin-top: 10px; font-size: 13px; font-weight: 700; }
  </style>
</head>
<body>
  <div class="container">
    <section class="hero">
      <div>
        <div class="eyebrow">STYLE now • Backend Console</div>
        <h1>Catalog, Sizes, Stock &amp; Orders</h1>
        <p class="subtitle">Connected storefront: https://crimson-credit-eda4.pranam23bh.workers.dev</p>
      </div>
      <div class="actions">
        <a class="btn" href="/">Refresh</a>
        <a class="btn secondary" href="/api/products">JSON Products</a>
        <a class="btn secondary" href="/api/orders">JSON Orders</a>
        <a class="btn secondary" href="/api/health">Health</a>
      </div>
    </section>

    <section class="stats">
      <div class="stat-card"><div class="stat-label">Service Status</div><div class="stat-value">Online</div></div>
      <div class="stat-card"><div class="stat-label">Total Orders</div><div class="stat-value">${orders.length}</div></div>
      <div class="stat-card"><div class="stat-label">Order Volume</div><div class="stat-value">₹${totalRevenue.toLocaleString('en-IN')}</div></div>
      <div class="stat-card"><div class="stat-label">API Products</div><div class="stat-value">${products.length}</div></div>
    </section>

    <div class="section-head"><h2>Add Product (Photo, Video, Discount, Stock &amp; Indian Sizes)</h2></div>

    <section class="panel">
      <form id="add-product-form" class="form-grid">
        <div>
          <label for="p-title">Product Name</label>
          <input id="p-title" required placeholder="e.g. Linen Kurta Shirt" />
        </div>
        <div>
          <label for="p-category">Category</label>
          <select id="p-category">
            <option value="Tops">Tops</option>
            <option value="Outerwear">Outerwear</option>
            <option value="Bottoms">Bottoms</option>
            <option value="Accessories">Accessories</option>
            <option value="Footwear">Footwear</option>
          </select>
        </div>
        <div>
          <label for="p-mrp">MRP / Base Price (₹)</label>
          <input id="p-mrp" type="number" min="0" required placeholder="1999" />
        </div>
        <div>
          <label for="p-discount">Discount (%)</label>
          <input id="p-discount" type="number" min="0" max="95" value="0" placeholder="20" />
        </div>
        <div>
          <label for="p-image">Photo URL</label>
          <input id="p-image" type="url" placeholder="https://.../photo.jpg" />
        </div>
        <div>
          <label for="p-video">Product Video URL (.mp4)</label>
          <input id="p-video" type="url" placeholder="https://.../showcase.mp4" />
        </div>
        <div class="full">
          <label>Stock Left Per Indian Size (S, M, L, XL)</label>
          <div class="size-box-grid">
            <div class="size-card-input">
              <strong>S (IN 36)</strong>
              <input id="stock-s" type="number" min="0" value="4" />
              <input id="chest-s" style="margin-top:6px" value="36 in" />
            </div>
            <div class="size-card-input">
              <strong>M (IN 38)</strong>
              <input id="stock-m" type="number" min="0" value="6" />
              <input id="chest-m" style="margin-top:6px" value="38 in" />
            </div>
            <div class="size-card-input">
              <strong>L (IN 40)</strong>
              <input id="stock-l" type="number" min="0" value="5" />
              <input id="chest-l" style="margin-top:6px" value="40 in" />
            </div>
            <div class="size-card-input">
              <strong>XL (IN 42)</strong>
              <input id="stock-xl" type="number" min="0" value="3" />
              <input id="chest-xl" style="margin-top:6px" value="42 in" />
            </div>
          </div>
        </div>
        <div class="full">
          <label for="p-notes">Fabric &amp; Indian Fit Notes</label>
          <textarea id="p-notes" rows="2" placeholder="Breathable weave, standard Indian sizing (S, M, L, XL)..."></textarea>
        </div>
        <div class="full">
          <button type="submit" class="btn">Publish Product to API</button>
          <span id="form-status"></span>
        </div>
      </form>
      <div class="prod-list">${productRows}</div>
    </section>

    <div class="section-head"><h2>Recent Orders</h2></div>
    <section class="orders-grid">${orderCards}</section>
  </div>

  <script>
    document.getElementById('add-product-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const statusEl = document.getElementById('form-status');
      statusEl.textContent = 'Saving...';
      const payload = {
        title: document.getElementById('p-title').value.trim(),
        category: document.getElementById('p-category').value,
        mrp: Number(document.getElementById('p-mrp').value) || 0,
        discountPercent: Number(document.getElementById('p-discount').value) || 0,
        image: document.getElementById('p-image').value.trim(),
        video: document.getElementById('p-video').value.trim(),
        fabricNotes: document.getElementById('p-notes').value.trim(),
        stockBySize: {
          S: Number(document.getElementById('stock-s').value) || 0,
          M: Number(document.getElementById('stock-m').value) || 0,
          L: Number(document.getElementById('stock-l').value) || 0,
          XL: Number(document.getElementById('stock-xl').value) || 0
        },
        indianSizeChart: {
          S:  { label: 'S (IN 36)',  chest: document.getElementById('chest-s').value.trim() || '36 in', waist: '30 in', length: '27.0 in' },
          M:  { label: 'M (IN 38)',  chest: document.getElementById('chest-m').value.trim() || '38 in', waist: '32 in', length: '28.0 in' },
          L:  { label: 'L (IN 40)',  chest: document.getElementById('chest-l').value.trim() || '40 in', waist: '34 in', length: '29.0 in' },
          XL: { label: 'XL (IN 42)', chest: document.getElementById('chest-xl').value.trim() || '42 in', waist: '36 in', length: '30.0 in' }
        }
      };
      try {
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error('Failed to save product');
        statusEl.textContent = 'Saved! Reloading...';
        window.location.reload();
      } catch (err) {
        statusEl.textContent = err.message;
      }
    });

    async function deleteProduct(id) {
      await fetch('/api/products/' + encodeURIComponent(id), { method: 'DELETE' });
      window.location.reload();
    }
  </script>
</body>
</html>`;
}

app.get('/', (req, res) => {
  const orders = readJson(ORDERS_FILE);
  const products = readJson(PRODUCTS_FILE);
  if (req.accepts('html')) {
    return res.send(renderDashboardHtml(orders, products));
  }
  res.json({
    ok: true,
    service: 'STYLE now API',
    endpoints: ['/api/health', '/api/products', '/api/products/:id', '/api/orders'],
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
  const item = buildProductRecord(req.body, null);
  products.unshift(item);
  writeJson(PRODUCTS_FILE, products);
  res.status(201).json({ product: item });
});

app.patch('/api/products/:id', (req, res) => {
  const products = readJson(PRODUCTS_FILE);
  const idx = products.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  products[idx] = buildProductRecord(req.body, products[idx]);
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