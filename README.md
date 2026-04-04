# 🛍️ FashionHub — Firebase Edition

متجر إلكتروني كامل مبني على **Firebase** (Auth + Firestore + Storage) و **React + Vite**.

---

## ✨ المميزات

- 🔐 نظام تسجيل دخول وإنشاء حسابات
- 👤 لوحة تحكم للمسؤول (Admin Dashboard)
- 🛒 سلة تسوق تفاعلية
- 📦 إدارة المنتجات والفئات
- 📸 رفع الصور عبر Firebase Storage
- 📱 تصميم متجاوب لجميع الأجهزة
- 🔥 بدون باك إند - Firebase يتولى كل شيء

---

## 🏗️ البنية التقنية

```
Frontend (React + Vite)
       │
       ▼
  Firebase SDK
  ┌──────────────┬──────────────┬─────────────────┐
  │ Firebase Auth│  Firestore   │ Firebase Storage │
  │  (المصادقة)  │ (قاعدة البيانات)│   (الصور)       │
  └──────────────┴──────────────┴─────────────────┘
```

---

## 🚀 البدء السريع

### 1. المتطلبات
- Node.js 16+
- حساب Firebase

### 2. التثبيت
```bash
# استنساخ المشروع
git clone https://github.com/YOUR_USERNAME/fashion-hub.git
cd fashion-hub

# تثبيت Frontend
cd frontend
npm install

# تثبيت Backend (اختياري)
cd ../backend
npm install
```

### 3. إعداد Firebase
1. أنشئ مشروع في [Firebase Console](https://console.firebase.com)
2. فعّل Authentication (Email/Password)
3. أنشئ Firestore Database
4. فعّل Storage
5. احصل على إعدادات Firebase من Project Settings

### 4. إعداد متغيرات البيئة
```bash
# انسخ ملف المثال
cp frontend/.env.example frontend/.env

# عدّل frontend/.env وأضف قيم Firebase الخاصة بك
```

### 5. التشغيل
```bash
# Frontend
cd frontend
npm run dev

# Backend (اختياري)
cd backend
npm run dev
```

---

## 📁 هيكل المشروع

```
fashion-hub/
├── frontend/           # تطبيق React
│   ├── src/
│   │   ├── App.jsx    # المكون الرئيسي
│   │   ├── firebaseConfig.js
│   │   └── components/
│   ├── .env.example
│   └── package.json
├── backend/           # API (اختياري)
│   ├── server.js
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
- Railway/Render (Backend)
- Firebase Hosting

---

## 📚 التوثيق

- [دليل النشر](DEPLOYMENT.md)
- [إرشادات الأمان](SECURITY.md)
- [معمارية المشروع](docs/architecture.md)
- [API Documentation](docs/api-spec.md)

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

