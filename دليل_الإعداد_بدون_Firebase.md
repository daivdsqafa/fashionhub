# 🚀 دليل الإعداد - FashionHub (بدون Firebase)

## ✅ تم التحويل بنجاح!

المشروع الآن يعمل مع:
- ✅ **Backend**: Node.js + Express + MongoDB
- ✅ **Frontend**: React + Vite
- ❌ **لا يوجد Firebase** - تم إزالته بالكامل

---

## 📋 المتطلبات

1. **Node.js** 16+ ([تحميل](https://nodejs.org))
2. **MongoDB** ([تحميل](https://www.mongodb.com/try/download/community))
   - أو استخدم MongoDB Atlas (مجاني)

---

## 🔧 الإعداد السريع (10 دقائق)

### 1️⃣ إعداد MongoDB (خياران)

#### الخيار أ: MongoDB محلي (Local)
```bash
# بعد تثبيت MongoDB
# شغّل MongoDB
mongod
```

#### الخيار ب: MongoDB Atlas (سحابي - مجاني)
```
1. اذهب إلى https://www.mongodb.com/cloud/atlas/register
2. أنشئ حساب مجاني
3. أنشئ Cluster مجاني
4. اضغط "Connect" → "Connect your application"
5. انسخ Connection String
```

---

### 2️⃣ إعداد Backend

```bash
# اذهب لمجلد backend
cd backend

# ثبّت المكتبات
npm install

# أنشئ ملف .env
cp .env.example .env
```

**عدّل `backend/.env`:**
```env
# إذا كنت تستخدم MongoDB محلي:
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB=fashion-hub

# أو إذا كنت تستخدم MongoDB Atlas:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
MONGODB_DB=fashion-hub

# مفتاح JWT (غيّره لأي نص عشوائي)
JWT_SECRET=your-super-secret-key-change-me

# المنفذ
PORT=4000
```

**شغّل Backend:**
```bash
npm run dev
```

يجب أن ترى:
```
✅ MongoDB connected → fashion-hub
🚀 FashionHub backend → http://localhost:4000
```

---

### 3️⃣ إعداد Frontend

**في نافذة terminal جديدة:**

```bash
# اذهب لمجلد frontend
cd frontend

# ثبّت المكتبات
npm install

# أنشئ ملف .env
cp .env.example .env
```

**عدّل `frontend/.env`:**
```env
# رابط Backend
VITE_API_URL=http://localhost:4000
```

**شغّل Frontend:**
```bash
npm run dev
```

**افتح المتصفح:**
```
http://localhost:5173
```

---

## 🎉 تم! المتجر يعمل!

### الخطوات التالية:

#### 1. إنشاء حساب مسؤول
```
1. افتح http://localhost:5173
2. اضغط "تسجيل"
3. سجل بالبريد: admin@fashionhub.com
4. أي كلمة سر قوية
5. ستحصل تلقائياً على صلاحيات المسؤول
```

#### 2. إضافة منتجات
```
1. سجل دخول كمسؤول
2. اذهب إلى "لوحة الإدارة"
3. اضغط "إضافة منتج جديد"
4. املأ البيانات وارفع صورة
```

---

## 🌐 النشر على الإنتاج

### Backend (Railway أو Render)

#### Railway:
```
1. اذهب إلى https://railway.app
2. أنشئ حساب
3. New Project → Deploy from GitHub
4. اختر المستودع
5. Root Directory: backend
6. أضف المتغيرات:
   - MONGODB_URI (من MongoDB Atlas)
   - JWT_SECRET (نص عشوائي قوي)
   - PORT=4000
7. Deploy
```

#### Render:
```
1. اذهب إلى https://render.com
2. New → Web Service
3. Connect GitHub
4. Root Directory: backend
5. Build Command: npm install
6. Start Command: npm start
7. أضف Environment Variables
8. Deploy
```

---

### Frontend (Vercel)

```
1. اذهب إلى https://vercel.com
2. Import Project من GitHub
3. Root Directory: frontend
4. أضف Environment Variable:
   - VITE_API_URL = (رابط Backend من Railway/Render)
5. Deploy
```

---

## 📊 مقارنة: قبل وبعد

| الميزة | مع Firebase | بدون Firebase (الآن) |
|--------|-------------|---------------------|
| قاعدة البيانات | Firestore | MongoDB |
| المصادقة | Firebase Auth | JWT + Backend |
| الصور | Firebase Storage | Backend + Multer |
| التكلفة | مجاني حتى حد | مجاني بالكامل |
| التحكم | محدود | كامل |
| الإعداد | معقد (7 متغيرات) | بسيط (متغير واحد) |

---

## 🔧 الأوامر المفيدة

### Backend:
```bash
npm run dev      # تشغيل مع hot reload
npm start        # تشغيل عادي
```

### Frontend:
```bash
npm run dev      # تشغيل مع hot reload
npm run build    # بناء للإنتاج
npm run preview  # معاينة البناء
```

---

## 🆘 حل المشاكل

### المشكلة: "MongoServerError: connect ECONNREFUSED"
**الحل:** تأكد من تشغيل MongoDB
```bash
mongod
```

### المشكلة: "Failed to fetch"
**الحل:** تأكد من تشغيل Backend على المنفذ 4000
```bash
cd backend && npm run dev
```

### المشكلة: "Cannot find module 'express'"
**الحل:** ثبّت المكتبات
```bash
cd backend && npm install
```

---

## 📝 الملفات المهمة

| الملف | الوصف |
|------|-------|
| `backend/.env` | إعدادات Backend (MongoDB, JWT) |
| `frontend/.env` | إعدادات Frontend (API URL) |
| `backend/server.js` | Backend API |
| `frontend/src/App.jsx` | Frontend الرئيسي |

---

## ✅ المميزات

- ✅ لا يحتاج Firebase
- ✅ تحكم كامل في البيانات
- ✅ مجاني بالكامل
- ✅ سهل النشر
- ✅ قاعدة بيانات MongoDB
- ✅ رفع الصور للسيرفر
- ✅ نظام مصادقة JWT

---

## 🎯 الخلاصة

```
1. ثبّت MongoDB ✅
2. شغّل Backend (npm run dev) ✅
3. شغّل Frontend (npm run dev) ✅
4. سجل كمسؤول ✅
5. أضف منتجات ✅
```

**🎊 مبروك! متجرك يعمل بدون Firebase!**

---

**💡 نصيحة:** استخدم MongoDB Atlas للنشر (مجاني ولا يحتاج تثبيت)
