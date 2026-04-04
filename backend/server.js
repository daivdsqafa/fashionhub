import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import fetch from 'node-fetch';
import * as cheerio from 'cheerio';
import { MongoClient, ObjectId } from 'mongodb';
import { v4 as uuidv4 } from 'uuid';
import cors from 'cors';
import multer from 'multer';
import rateLimit from 'express-rate-limit';
import 'express-async-errors';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env from backend folder for local/dev configuration
dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || (process.env.NODE_ENV === 'production' ? null : 'dev_jwt_secret_change_me');
if (!JWT_SECRET) {
  console.error('❌ JWT_SECRET is not set. Backend will exit for security.');
  process.exit(1);
}

// ── CORS ────────────────────────────────────────────────────
const ALLOWED_ORIGINS = [
  'http://localhost:5173',
  'http://localhost:3000',
  'http://localhost:80',
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || ALLOWED_ORIGINS.includes(origin)) return callback(null, true);
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));

// ── Middleware ───────────────────────────────────────────────
app.use(express.json());
app.use('/public', express.static(path.join(__dirname, 'public')));

// ── Multer (image upload) ───────────────────────────────────
const uploadDir = path.join(__dirname, 'public', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename:    (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only images allowed'));
  }
});

// ── MongoDB ─────────────────────────────────────────────────
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const MONGODB_DB  = process.env.MONGODB_DB  || 'fashion-hub';

let db;
let usersCollection;
let productsCollection;
let categoriesCollection;
let ordersCollection;

async function initDB() {
  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  db = client.db(MONGODB_DB);
  usersCollection     = db.collection('users');
  productsCollection  = db.collection('products');
  categoriesCollection = db.collection('categories');
  ordersCollection    = db.collection('orders');

  await usersCollection.createIndex({ email: 1 }, { unique: true });

  // Seed admin
  const adminExists = await usersCollection.findOne({ email: 'admin@fashionhub.com' });
  if (!adminExists) {
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin123!@#';
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await usersCollection.insertOne({
      name: 'Admin',
      email: 'admin@fashionhub.com',
      password: passwordHash,
      role: 'admin',
      active: true,
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }

  // Seed default categories
  const catCount = await categoriesCollection.countDocuments();
  if (catCount === 0) {
    await categoriesCollection.insertMany([
      { name: 'نساء',   slug: 'women',       description: 'ملابس نسائية',  createdAt: new Date(), updatedAt: new Date() },
      { name: 'رجال',   slug: 'men',         description: 'ملابس رجالية',  createdAt: new Date(), updatedAt: new Date() },
      { name: 'أطفال',  slug: 'kids',        description: 'ملابس أطفال',   createdAt: new Date(), updatedAt: new Date() },
      { name: 'إكسسوار', slug: 'accessories', description: 'إكسسوارات',     createdAt: new Date(), updatedAt: new Date() },
    ]);
  }

  console.log(`✅ MongoDB connected → ${MONGODB_DB}`);
}

// ── Helpers ─────────────────────────────────────────────────
function mapProduct(p) {
  return {
    id: p._id.toString(),
    name: p.name,
    price: p.price,
    description: p.description,
    images: p.images,
    category: p.category,
    stock: p.stock,
    attributes: p.attributes,
    createdAt: p.createdAt,
    updatedAt: p.updatedAt,
    sourceUrl: p.sourceUrl
  };
}

function mapUser(u) {
  return { id: u._id.toString(), name: u.name, email: u.email, role: u.role, active: u.active };
}

function mapOrder(o) {
  return {
    id: o._id.toString(),
    userId: o.userId,
    items: o.items,
    total: o.total,
    status: o.status,
    address: o.address,
    createdAt: o.createdAt,
    updatedAt: o.updatedAt
  };
}

// ── Auth Middleware ─────────────────────────────────────────
function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer '))
    return res.status(401).json({ message: 'Unauthorized' });
  try {
    req.user = jwt.verify(header.split(' ')[1], JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Token invalid' });
  }
}

function adminMiddleware(req, res, next) {
  if (!req.user || req.user.role !== 'admin')
    return res.status(403).json({ message: 'Admin required' });
  next();
}

// ════════════════════════════════════════════════════════════
// AUTH ROUTES
// ════════════════════════════════════════════════════════════
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: 'name, email, password مطلوبة' });

  const existing = await usersCollection.findOne({ email: email.toLowerCase() });
  if (existing) return res.status(400).json({ message: 'البريد مسجّل مسبقاً' });

  const hash   = await bcrypt.hash(password, 10);
  const result = await usersCollection.insertOne({
    name,
    email: email.toLowerCase(),
    password: hash,
    role: 'customer',
    active: true,
    createdAt: new Date(),
    updatedAt: new Date()
  });

  const user  = { id: result.insertedId.toString(), name, email: email.toLowerCase(), role: 'customer' };
  const token = jwt.sign(user, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user });
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { message: 'محاولات كثيرة، انتظر 15 دقيقة' },
  standardHeaders: true,
  legacyHeaders: false,
});

app.post('/api/auth/login', loginLimiter, async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: 'email/password مطلوبان' });

  const user = await usersCollection.findOne({ email: email.toLowerCase() });
  if (!user) return res.status(401).json({ message: 'بيانات خاطئة' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: 'بيانات خاطئة' });

  const payload = { id: user._id.toString(), email: user.email, role: user.role, name: user.name };
  const token   = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: mapUser(user) });
});

app.get('/api/auth/me', authMiddleware, async (req, res) => {
  const user = await usersCollection.findOne({ _id: new ObjectId(req.user.id) });
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(mapUser(user));
});

// ════════════════════════════════════════════════════════════
// CATEGORIES
// ════════════════════════════════════════════════════════════
app.get('/api/categories', async (req, res) => {
  const cats = await categoriesCollection.find().toArray();
  res.json(cats.map(c => ({ id: c._id.toString(), name: c.name, slug: c.slug, description: c.description })));
});

app.post('/api/categories', authMiddleware, adminMiddleware, async (req, res) => {
  const { name, slug, description } = req.body;
  if (!name) return res.status(400).json({ message: 'الاسم مطلوب' });
  const data = {
    name,
    slug: slug || name.toLowerCase().replace(/\s+/g, '-'),
    description,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  const r = await categoriesCollection.insertOne(data);
  res.json({ id: r.insertedId.toString(), ...data });
});

// ════════════════════════════════════════════════════════════
// PRODUCTS
// ════════════════════════════════════════════════════════════
app.get('/api/products', async (req, res) => {
  const { category, q, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (q) filter.$or = [
    { name:        { $regex: q, $options: 'i' } },
    { description: { $regex: q, $options: 'i' } }
  ];

  const total    = await productsCollection.countDocuments(filter);
  const itemsRaw = await productsCollection.find(filter)
    .sort({ createdAt: -1 })
    .skip((Number(page) - 1) * Number(limit))
    .limit(Number(limit))
    .toArray();

  res.json({ total, page: Number(page), limit: Number(limit), items: itemsRaw.map(mapProduct) });
});

app.get('/api/products/:id', async (req, res) => {
  let id;
  try { id = new ObjectId(req.params.id); } catch { return res.status(400).json({ message: 'Invalid id' }); }
  const product = await productsCollection.findOne({ _id: id });
  if (!product) return res.status(404).json({ message: 'المنتج غير موجود' });
  res.json(mapProduct(product));
});

app.post('/api/products', authMiddleware, adminMiddleware, async (req, res) => {
  const { name, price, description, images, category, stock, attributes } = req.body;
  if (!name || !price) return res.status(400).json({ message: 'الاسم والسعر مطلوبان' });
  const product = {
    name,
    price: Number(price),
    description: description || '',
    images: images || [],
    category: category || 'general',
    stock: Number(stock || 0),
    attributes: attributes || {},
    createdAt: new Date(),
    updatedAt: new Date()
  };
  const result = await productsCollection.insertOne(product);
  res.json({ id: result.insertedId.toString(), ...product });
});

app.put('/api/products/:id', authMiddleware, adminMiddleware, async (req, res) => {
  let id;
  try { id = new ObjectId(req.params.id); } catch { return res.status(400).json({ message: 'Invalid id' }); }
  const update = { ...req.body, updatedAt: new Date() };
  delete update._id;

  const result = await productsCollection.findOneAndUpdate(
    { _id: id },
    { $set: update },
    { returnDocument: 'after' }
  );

  if (!result) return res.status(404).json({ message: 'المنتج غير موجود' });
  res.json(mapProduct(result));
});

app.delete('/api/products/:id', authMiddleware, adminMiddleware, async (req, res) => {
  let id;
  try { id = new ObjectId(req.params.id); } catch { return res.status(400).json({ message: 'Invalid id' }); }
  const result = await productsCollection.deleteOne({ _id: id });
  if (result.deletedCount === 0) return res.status(404).json({ message: 'المنتج غير موجود' });
  res.json({ message: 'تم الحذف' });
});

// ════════════════════════════════════════════════════════════
// IMAGE UPLOAD
// ════════════════════════════════════════════════════════════
app.post('/api/upload', authMiddleware, adminMiddleware, upload.array('images', 10), (req, res) => {
  if (!req.files || req.files.length === 0)
    return res.status(400).json({ message: 'لا توجد صور' });
  const urls = req.files.map(f => `/public/uploads/${f.filename}`);
  res.json({ urls });
});

// ════════════════════════════════════════════════════════════
// USERS
// ════════════════════════════════════════════════════════════
app.get('/api/users', authMiddleware, adminMiddleware, async (req, res) => {
  const users = await usersCollection.find().toArray();
  res.json(users.map(mapUser));
});

app.put('/api/users/:id', authMiddleware, adminMiddleware, async (req, res) => {
  let id;
  try { id = new ObjectId(req.params.id); } catch { return res.status(400).json({ message: 'Invalid id' }); }
  const { name, email, role, active, password } = req.body;
  const update = { updatedAt: new Date() };
  if (name)              update.name     = name;
  if (email)             update.email    = email.toLowerCase();
  if (role)              update.role     = role;
  if (active !== undefined) update.active = active;
  if (password)          update.password = await bcrypt.hash(password, 10);

  const result = await usersCollection.findOneAndUpdate(
    { _id: id },
    { $set: update },
    { returnDocument: 'after' }
  );
  if (!result) return res.status(404).json({ message: 'المستخدم غير موجود' });
  res.json(mapUser(result));
});

// ════════════════════════════════════════════════════════════
// ORDERS
// ════════════════════════════════════════════════════════════
app.post('/api/orders', authMiddleware, async (req, res) => {
  const { items, address } = req.body;
  if (!items || items.length === 0)
    return res.status(400).json({ message: 'السلة فارغة' });

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const order = {
    userId: req.user.id,
    items,
    total,
    address: address || {},
    status: 'pending',
    createdAt: new Date(),
    updatedAt: new Date()
  };
  const result = await ordersCollection.insertOne(order);
  res.json({ id: result.insertedId.toString(), ...order });
});

app.get('/api/orders/my', authMiddleware, async (req, res) => {
  const orders = await ordersCollection.find({ userId: req.user.id }).sort({ createdAt: -1 }).toArray();
  res.json(orders.map(mapOrder));
});

app.get('/api/orders', authMiddleware, adminMiddleware, async (req, res) => {
  const orders = await ordersCollection.find().sort({ createdAt: -1 }).toArray();
  res.json(orders.map(mapOrder));
});

app.put('/api/orders/:id/status', authMiddleware, adminMiddleware, async (req, res) => {
  let id;
  try { id = new ObjectId(req.params.id); } catch { return res.status(400).json({ message: 'Invalid id' }); }
  const { status } = req.body;
  const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
  if (!validStatuses.includes(status))
    return res.status(400).json({ message: 'حالة غير صالحة' });
  const result = await ordersCollection.findOneAndUpdate(
    { _id: id },
    { $set: { status, updatedAt: new Date() } },
    { returnDocument: 'after' }
  );
  if (!result) return res.status(404).json({ message: 'الطلب غير موجود' });
  res.json(mapOrder(result));
});

// ════════════════════════════════════════════════════════════
// ADMIN IMPORT (scraping)
// ════════════════════════════════════════════════════════════
app.post('/api/admin/import', authMiddleware, adminMiddleware, async (req, res) => {
  const { url, category } = req.body;
  if (!url) return res.status(400).json({ message: 'url مطلوب' });

  try {
    const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!response.ok) return res.status(400).json({ message: 'فشل جلب الصفحة' });
    const html = await response.text();
    const $    = cheerio.load(html);

    const name        = $('title').first().text().trim() || 'منتج مستورد';
    const description = $('meta[name="description"]').attr('content') || $('.product-description').text().slice(0, 300) || 'تم الاستيراد';
    let price         = $('meta[property="og:price:amount"]').attr('content') || $('meta[itemprop="price"]').attr('content') || '10';

    const imageUrls = [];
    $('img').each((i, el) => {
      const src = $(el).attr('src');
      if (src && src.match(/\.(jpg|jpeg|png|webp)/i) && imageUrls.length < 6) {
        imageUrls.push(src.startsWith('http') ? src : new URL(src, url).href);
      }
    });

    const savedImages = [];
    for (const imgUrl of imageUrls) {
      try {
        const imgResp = await fetch(imgUrl);
        if (!imgResp.ok) continue;
        const contentType = imgResp.headers.get('content-type') || '';
        const ext      = contentType.startsWith('image/') ? contentType.split('/')[1].split(';')[0] : 'jpg';
        const filename = `${uuidv4()}.${ext}`;
        fs.writeFileSync(path.join(uploadDir, filename), Buffer.from(await imgResp.arrayBuffer()));
        savedImages.push(`/public/uploads/${filename}`);
      } catch (e) { console.warn('image download failed', e.message); }
    }

    const catName = category || 'imported';
    const product = {
      name, description,
      price: Number(price) || 10,
      images: savedImages.length ? savedImages : [],
      category: catName,
      stock: 100,
      attributes: {},
      createdAt: new Date(),
      updatedAt: new Date(),
      sourceUrl: url
    };
    const insertResult = await productsCollection.insertOne(product);

    const existingCat = await categoriesCollection.findOne({ slug: catName.toLowerCase().replace(/\s+/g, '-') });
    if (!existingCat) {
      await categoriesCollection.insertOne({
        name: catName,
        slug: catName.toLowerCase().replace(/\s+/g, '-'),
        description: 'فئة مستوردة',
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }

    res.json({ message: 'تم الاستيراد', product: { id: insertResult.insertedId.toString(), ...product } });
  } catch (err) {
    console.error('import error', err);
    res.status(500).json({ message: 'خطأ في الاستيراد', error: err.message });
  }
});

// ── Global Error Handler ────────────────────────────────────
app.use((err, req, res, _next) => {
  console.error('Server error:', err.message);
  res.status(500).json({ message: 'خطأ في الخادم', error: err.message });
});

// ════════════════════════════════════════════════════════════
// START — DB first, then listen
// ════════════════════════════════════════════════════════════
initDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 FashionHub backend → http://localhost:${PORT}`);
    });
  })
  .catch(err => {
    console.error('❌ Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });
