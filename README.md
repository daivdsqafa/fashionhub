# 🛍️ FashionHub - متجر إلكتروني

متجر إلكتروني كامل مبني على **Node.js + Express + MongoDB** (باك إند) و **React + Vite** (فرونت إند).

---

## ✨ المميزات

- 🔐 نظام تسجيل دخول وإنشاء حسابات (JWT Authentication)
- 👤 لوحة تحكم للمسؤول (Admin Dashboard)
- 🛒 سلة تسوق تفاعلية
- 📦 إدارة المنتجات والفئات
- 📸 رفع الصور عبر Backend (Multer)
- 📱 تصميم متجاوب لجميع الأجهزة

---

## 🏗️ البنية التقنية

```
Frontend (React + Vite)
       │
       ▼
Backend API (Express + Node.js)
       │
       ▼
    MongoDB
```

---

## 🚀 البدء السريع

### 1. المتطلبات
- Node.js 16+
- MongoDB (محلي أو Atlas)

### 2. التثبيت
```bash
# استنساخ المشروع
git clone https://github.com/YOUR_USERNAME/fashion-hub.git
cd fashion-hub

# تثبيت Backend
cd backend
npm install

# تثبيت Frontend
cd ../frontend
npm install
```

### 3. إعداد MongoDB
#### الخيار أ: MongoDB محلي
```bash
mongod
```
#### الخيار ب: MongoDB Atlas (مجاني)
1. اذهب إلى [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas/register)
2. أنشئ Cluster مجاني
3. احصل على Connection String

### 4. إعداد متغيرات البيئة
```bash
# Backend
cp backend/.env.example backend/.env
# عدّل backend/.env وأضف MONGODB_URI و JWT_SECRET

# Frontend
cp frontend/.env.example frontend/.env
# عدّل frontend/.env وأضف VITE_API_URL=http://localhost:4000
```

### 5. التشغيل
```bash
# Backend (في نافذة terminal)
cd backend
npm run dev

# Frontend (في نافذة terminal أخرى)
cd frontend
npm run dev
```

---

## 📁 هيكل المشروع

```
fashion-hub/
├── frontend/           # تطبيق React
│   ├── src/
│   │   ├── App.jsx    # المكون الرئيسي
│   │   └── components/
│   ├── .env.example
│   └── package.json
├── backend/           # API Server
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── docs/             # التوثيق
└── README.md
```

---

## 🔐 الأمان

⚠️ **مهم جداً:**
- لا ترفع ملفات `.env` إلى GitHub
- استخدم قيم وهمية في `.env.example`
- راجع ملف [SECURITY.md](SECURITY.md) للتفاصيل

---

## 🌐 النشر

راجع ملف [DEPLOYMENT.md](DEPLOYMENT.md) لتعليمات النشر على:
- Vercel (Frontend)
- Render/Railway (Backend)

---

## 📚 التوثيق

- [دليل النشر](DEPLOYMENT.md)
- [إرشادات الأمان](SECURITY.md)
- [معمارية المشروع](docs/architecture.md)
- [API Documentation](docs/api-spec.md)
- [دليل الإعداد](دليل_الإعداد.md)

---

## 🐳 Docker

```bash
# تشغيل المشروع بالكامل
docker-compose up -d

# إيقاف
docker-compose down
```

---

## 🤝 المساهمة

المساهمات مرحب بها! يرجى:
1. Fork المشروع
2. إنشاء branch جديد
3. Commit التغييرات
4. Push إلى Branch
5. فتح Pull Request

---

## 📄 الترخيص

هذا المشروع مرخص تحت MIT License

---

## 👨‍💻 المطور

تم تطويره بواسطة [اسمك]

---

## 📞 الدعم

- 📧 البريد الإلكتروني: support@fashionhub.com
- 🐛 الإبلاغ عن مشاكل: [GitHub Issues](https://github.com/YOUR_USERNAME/fashion-hub/issues)

