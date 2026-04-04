# 🚀 دليل البدء السريع

## المتطلبات الأساسية

- Node.js (v16 أو أحدث)
- MongoDB (محلي أو حساب MongoDB Atlas)
- Git

## 1. إعداد قاعدة البيانات MongoDB

### الخيار أ: MongoDB محلي
```bash
# تثبيت MongoDB على جهازك
# Windows: قم بتحميل MongoDB من الموقع الرسمي
# macOS: brew install mongodb-community
# Linux: sudo apt-get install mongodb

# تشغيل MongoDB
mongod
```

### الخيار ب: MongoDB Atlas (سحابي - مجاني)
1. اذهب إلى [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. أنشئ حساب مجاني
3. أنشئ Cluster جديد (اختر Free Tier)
4. انتظر حتى يتم إنشاء الـ Cluster (2-3 دقائق)
5. اضغط "Connect" → "Connect your application"
6. انسخ Connection String (مثل: `mongodb+srv://username:password@cluster.mongodb.net/`)

## 2. إعداد Backend API

### 1. انتقل إلى مجلد Backend
```bash
cd backend
```

### 2. ثبّت التبعيات
```bash
npm install
```

### 3. أنشئ ملف `.env`
```bash
cp .env.example .env
```

### 4. حدّث المتغيرات البيئية في `backend/.env`
```env
# إذا كنت تستخدم MongoDB محلي:
MONGODB_URI=mongodb://localhost:27017

# إذا كنت تستخدم MongoDB Atlas:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/

# اسم قاعدة البيانات
MONGODB_DB=fashion-hub

# مفتاح JWT (استخدم مفتاح قوي وعشوائي)
JWT_SECRET=your-super-secret-key-change-this-to-random-string

# المنفذ (اختياري)
PORT=4000
```

### 5. شغّل Backend
```bash
npm start
```

يجب أن ترى:
```
✅ MongoDB connected → fashion-hub
🚀 FashionHub backend → http://localhost:4000
```

## 3. إعداد Frontend

### 1. افتح نافذة Terminal جديدة وانتقل إلى مجلد Frontend
```bash
cd frontend
```

### 2. ثبّت التبعيات
```bash
npm install
```

### 3. أنشئ ملف `.env`
```bash
cp .env.example .env
```

### 4. حدّث المتغيرات البيئية في `frontend/.env`
```env
# عنوان Backend API
VITE_API_URL=http://localhost:4000
```

### 5. شغّل Frontend
```bash
npm run dev
```

يجب أن ترى:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

## 4. اختبر المشروع

1. افتح المتصفح على `http://localhost:5173`
2. سجّل حساب جديد أو استخدم حساب الأدمن:
   - البريد: `admin@fashionhub.com`
   - كلمة المرور: `Admin123!@#`

## ✅ تم! المشروع يعمل الآن

---

## خطوات رفع المشروع على GitHub

### 1. تأكد من نظافة المشروع
```bash
git status
```

### 2. Commit التغييرات
```bash
git add .
git commit -m "تنظيف المشروع وإزالة البيانات الحساسة"
```

### 3. أنشئ مستودع على GitHub
1. اذهب إلى [github.com](https://github.com)
2. اضغط "New Repository"
3. اسم المستودع: `fashion-hub`
4. اجعله Public أو Private
5. لا تضف README (موجود بالفعل)

### 4. اربط المستودع المحلي بـ GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/fashion-hub.git
# أو إذا كان موجود:
git remote set-url origin https://github.com/YOUR_USERNAME/fashion-hub.git
```

### 5. ارفع الكود
```bash
git branch -M main
git push -u origin main
```

## ✅ تم! المشروع الآن على GitHub

---

## الخطوة التالية: النشر

راجع ملف [DEPLOYMENT.md](DEPLOYMENT.md) لنشر المشروع على Vercel (Frontend) و Render/Railway (Backend)
