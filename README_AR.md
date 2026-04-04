# 🛍️ FashionHub - متجر إلكتروني متكامل

[![Status](https://img.shields.io/badge/Status-جاهز%20للإنتاج-success)]()
[![Firebase](https://img.shields.io/badge/Firebase-10.14.1-orange)]()
[![React](https://img.shields.io/badge/React-18.3.1-blue)]()
[![License](https://img.shields.io/badge/License-MIT-green)]()

متجر إلكتروني كامل مبني على React + Firebase + Node.js

---

## ✨ المميزات

- 🔐 نظام تسجيل دخول وإنشاء حسابات
- 👤 لوحة تحكم للمسؤول
- 🛒 سلة تسوق تفاعلية
- 📦 إدارة المنتجات والفئات
- 📸 رفع الصور عبر Firebase Storage
- 📱 تصميم متجاوب لجميع الأجهزة
- 🔥 بدون باك إند معقد - Firebase يتولى كل شيء

---

## 🚀 البدء السريع

### المتطلبات
- Node.js 16+
- حساب Firebase

### التثبيت

```bash
# 1. استنساخ المشروع
git clone https://github.com/YOUR_USERNAME/fashion-hub.git
cd fashion-hub

# 2. إعداد Frontend
cd frontend
npm install
cp .env.example .env
# عدّل .env وأضف مفاتيح Firebase

# 3. التشغيل
npm run dev
```

---

## 📁 هيكل المشروع

```
fashion-hub/
├── frontend/          # تطبيق React
│   ├── src/
│   │   ├── App.jsx           # المكون الرئيسي
│   │   ├── firebaseConfig.js # إعدادات Firebase
│   │   ├── utils.js          # دوال مساعدة
│   │   └── index.css         # التصميم
│   └── package.json
├── backend/           # API (اختياري)
│   ├── server.js
│   └── package.json
└── docs/             # التوثيق
```

---

## 🔧 الإعداد

### 1. إنشاء مشروع Firebase

1. اذهب إلى [Firebase Console](https://console.firebase.google.com)
2. أنشئ مشروع جديد
3. فعّل:
   - Authentication (Email/Password)
   - Firestore Database
   - Storage

### 2. إعداد متغيرات البيئة

```bash
# frontend/.env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
VITE_ADMIN_EMAIL=admin@fashionhub.com
```

---

## 🌐 النشر

### Vercel (Frontend)

```bash
# 1. ارفع على GitHub
git push origin main

# 2. استورد في Vercel
# - اذهب إلى vercel.com
# - Import Project من GitHub
# - أضف متغيرات البيئة
# - Deploy
```

### Railway/Render (Backend - اختياري)

```bash
# 1. ارفع backend على GitHub
# 2. اربطه بـ Railway أو Render
# 3. أضف متغيرات البيئة
```

---

## 📚 التوثيق

- [دليل البدء السريع](QUICK_START.md)
- [دليل النشر](DEPLOYMENT.md)
- [إرشادات الأمان](SECURITY.md)
- [دليل المساهمة](CONTRIBUTING.md)
- [تفاصيل الإصلاحات](FIXED_COMPLETE.md)

---

## 🔒 الأمان

⚠️ **مهم جداً:**
- لا ترفع ملفات `.env` إلى GitHub
- استخدم قيم وهمية في `.env.example`
- راجع [SECURITY.md](SECURITY.md) للتفاصيل

---

## 🤝 المساهمة

المساهمات مرحب بها! راجع [CONTRIBUTING.md](CONTRIBUTING.md)

---

## 📄 الترخيص

MIT License - راجع [LICENSE](LICENSE) للتفاصيل

---

## 👨‍💻 المطور

تم تطويره بواسطة [اسمك]

---

## 📞 الدعم

- 📧 البريد: support@fashionhub.com
- 🐛 المشاكل: [GitHub Issues](https://github.com/YOUR_USERNAME/fashion-hub/issues)

---

## 🎉 الحالة

✅ **المشروع جاهز 100% للإنتاج!**

- ✅ كامل الوظائف
- ✅ آمن ونظيف
- ✅ موثق بالكامل
- ✅ جاهز للنشر

---

**ابدأ الآن من [START_HERE.md](START_HERE.md)!** 🚀
