import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import fetch from 'node-fetch';
import * as cheerio from 'cheerio';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'secret-shein-clone';

app.use(express.json());
app.use('/public', express.static(path.join(__dirname, 'public')));

const dbFile = path.join(__dirname, 'db.json');
const adapter = new JSONFile(dbFile);
const db = new Low(adapter);

async function initDB() {
  await db.read();
  if (!db.data) {
    db.data = {
      users: [],
      products: [],
      categories: [],
      pages: []
    };
  }

  // Create default admin if missing
  if (!db.data.users.some(u => u.email === 'admin@fashionhub.com')) {
    const passwordHash = await bcrypt.hash('Admin123!@#', 10);
    db.data.users.push({
      id: uuidv4(),
      name: 'Admin',
      email: 'admin@fashionhub.com',
      password: passwordHash,
      role: 'admin',
      active: true
    });
    await db.write();
  }
}

async function ensureDB() {
  await db.read();
  if (!db.data) {
    db.data = {
      users: [],
      products: [],
      categories: [],
      pages: []
    };
    await db.write();
  }
}

function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return res.status(401).json({ message: 'Unauthorized' });

  const token = header.split(' ')[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token invalid' });
  }
}

function adminMiddleware(req, res, next) {
  if (!req.user || req.user.role !== 'admin') return res.status(403).json({ message: 'Admin required' });
  next();
}

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'name,email,password required' });

  await ensureDB();
  const existing = db.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) return res.status(400).json({ message: 'Email exists' });

  const hash = await bcrypt.hash(password, 10);
  const user = { id: uuidv4(), name, email, password: hash, role: 'customer', active: true };
  db.data.users.push(user);
  await db.write();

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'email/password required' });

  await ensureDB();
  const user = db.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

app.get('/api/auth/me', authMiddleware, async (req, res) => {
  await ensureDB();
  const user = db.data.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ id: user.id, name: user.name, email: user.email, role: user.role, active: user.active });
});

app.get('/api/categories', async (req, res) => {
  await ensureDB();
  res.json(db.data.categories);
});

app.post('/api/categories', authMiddleware, adminMiddleware, async (req, res) => {
  const { name, slug, description } = req.body;
  if (!name) return res.status(400).json({ message: 'Name required' });
  await ensureDB();
  const category = { id: uuidv4(), name, slug: slug || name.toLowerCase().replace(/\s+/g, '-'), description, createdAt: new Date().toISOString() };
  db.data.categories.push(category);
  await db.write();
  res.json(category);
});

app.get('/api/products', async (req, res) => {
  await ensureDB();
  let products = [...db.data.products];
  const { category, q, page = 1, limit = 20 } = req.query;
  if (category) products = products.filter(p => p.category === category);
  if (q) products = products.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || (p.description && p.description.toLowerCase().includes(q.toLowerCase())));

  const total = products.length;
  const start = (page - 1) * limit;
  const items = products.slice(start, start + Number(limit));

  res.json({ total, page: Number(page), limit: Number(limit), items });
});

app.get('/api/products/:id', async (req, res) => {
  await ensureDB();
  const product = db.data.products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

app.post('/api/products', authMiddleware, adminMiddleware, async (req, res) => {
  const { name, price, description, images, category, stock, attributes } = req.body;
  if (!name || !price) return res.status(400).json({ message: 'name and price required' });
  await ensureDB();
  const prod = {
    id: uuidv4(), name, price: Number(price), description: description || '', images: images || [], category: category || 'general', stock: Number(stock || 0), attributes: attributes || {}, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
  };
  db.data.products.push(prod);
  await db.write();
  res.json(prod);
});

app.put('/api/products/:id', authMiddleware, adminMiddleware, async (req, res) => {
  await ensureDB();
  const product = db.data.products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  Object.assign(product, { ...req.body, updatedAt: new Date().toISOString() });
  await db.write();
  res.json(product);
});

app.delete('/api/products/:id', authMiddleware, adminMiddleware, async (req, res) => {
  await ensureDB();
  db.data.products = db.data.products.filter(p => p.id !== req.params.id);
  await db.write();
  res.json({ message: 'deleted' });
});

app.get('/api/users', authMiddleware, adminMiddleware, async (req, res) => {
  await ensureDB();
  const users = db.data.users.map(u => ({ id: u.id, name: u.name, email: u.email, role: u.role, active: u.active }));
  res.json(users);
});

app.put('/api/users/:id', authMiddleware, adminMiddleware, async (req, res) => {
  await ensureDB();
  const user = db.data.users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  const { name, email, role, active, password } = req.body;
  if (name) user.name = name;
  if (email) user.email = email;
  if (role) user.role = role;
  if (active !== undefined) user.active = active;
  if (password) user.password = await bcrypt.hash(password, 10);
  await db.write();
  res.json({ id: user.id, name: user.name, email: user.email, role: user.role, active: user.active });
});

app.post('/api/admin/import', authMiddleware, adminMiddleware, async (req, res) => {
  const { url, category } = req.body;
  if (!url) return res.status(400).json({ message: 'url required' });

  try {
    const response = await fetch(url);
    if (!response.ok) return res.status(400).json({ message: 'Failed to fetch URL' });
    const html = await response.text();
    const $ = cheerio.load(html);

    const name = $('title').first().text().trim() || 'Imported Product';
    const description = $('meta[name="description"]').attr('content') || $('.product-description').text().slice(0, 300) || 'Imported by admin';
    let price = $('meta[property="og:price:amount"]').attr('content') || $('meta[itemprop="price"]').attr('content') || '10';
    if (!price) price = '10';

    const imageUrls = [];
    $('img').each((i, el) => {
      const src = $(el).attr('src');
      if (src && src.match(/\.(jpg|jpeg|png|webp)/i) && imageUrls.length < 6) {
        const absolute = src.startsWith('http') ? src : new URL(src, url).href;
        imageUrls.push(absolute);
      }
    });
    const savedImages = [];
    const uploadDir = path.join(__dirname, 'public', 'uploads');
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    for (let i = 0; i < imageUrls.length; i++) {
      try {
        const imgUrl = imageUrls[i];
        const imgResp = await fetch(imgUrl);
        if (!imgResp.ok) continue;
        const contentType = imgResp.headers.get('content-type') || '';
        const ext = contentType.startsWith('image/') ? contentType.split('/')[1].split(';')[0] : 'jpg';
        const filename = `${uuidv4()}.${ext}`;
        const destPath = path.join(uploadDir, filename);
        const buffer = Buffer.from(await imgResp.arrayBuffer());
        fs.writeFileSync(destPath, buffer);
        savedImages.push(`/public/uploads/${filename}`);
      } catch (e) {
        console.warn('image download failed', e.message);
      }
    }

    await ensureDB();
    const product = {
      id: uuidv4(),
      name,
      description,
      price: Number(price) || 10,
      images: savedImages.length ? savedImages : ['/public/placeholders/product.jpg'],
      category: category || 'imported',
      stock: 100,
      attributes: {},
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      sourceUrl: url
    };
    db.data.products.push(product);
    if (!db.data.categories.some(c => c.name.toLowerCase() === (category || 'imported').toLowerCase())) {
      db.data.categories.push({ id: uuidv4(), name: category || 'imported', slug: (category || 'imported').toLowerCase().replace(/\s+/g, '-'), description: 'Imported category' });
    }
    await db.write();
    res.json({ message: 'imported', product });
  } catch (err) {
    console.error('import error', err);
    res.status(500).json({ message: 'Import error', error: err.message });
  }
});

app.listen(PORT, async () => {
  await initDB();
  console.log(`FashionHub server running on http://localhost:${PORT}`);
});
