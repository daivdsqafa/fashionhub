# 🚀 دليل النشر - FashionHub

## 📋 المتطلبات الأساسية

1. حساب MongoDB Atlas (مجاني)
2. حساب Vercel (للفرونت إند)
3. حساب Render أو Railway (للباك إند)

---

## 🍃 إعداد MongoDB Atlas

### 1. إنشاء Cluster مجاني
1. اذهب إلى [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas/register)
2. أنشئ حساب مجاني
3. أنشئ Cluster مجاني (M0)
4. في Network Access: أضف `0.0.0.0/0` للسماح بكل الاتصالات

### 2. احصل على Connection String
1. اضغط "Connect" على الـ Cluster
2. اختر "Connect your application"
3. انسخ Connection String
4. استبدل `<password>` بكلمة السر الحقيقية

مثال:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/
```

---

## 🖥️ نشر Backend على Render

### 1. ارفع المشروع على GitHub
```bash
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 2. إنشاء Web Service في Render
1. اذهب إلى [render.com](https://render.com)
2. New → Web Service
3. Connect GitHub Repository
4. Root Directory: `backend`
5. Build Command: `npm install`
6. Start Command: `npm start`

### 3. إضافة متغيرات البيئة في Render
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
MONGODB_DB=fashion-hub
JWT_SECRET=your-strong-secret-key-here
PORT=4000
NODE_ENV=production
```

### 4. Deploy
اضغط "Create Web Service" وانتظر اكتمال البناء.
احصل على رابط الباك إند (مثال: `https://fashionhub-backend.onrender.com`)

---

## 🌐 نشر Frontend على Vercel

### 1. ربط Vercel بـ GitHub
1. اذهب إلى [vercel.com](https://vercel.com)
2. Import Project من GitHub
3. Root Directory: `frontend`

### 2. إضافة متغيرات البيئة في Vercel
في Settings → Environment Variables أضف:
```
VITE_API_URL=https://fashionhub-backend.onrender.com
```

### 3. Deploy
اضغط Deploy وانتظر اكتمال البناء.

---

## 🐳 النشر بـ Docker (محلي أو سيرفر)

```bash
docker-compose up -d
```

---

## ✅ التحقق من النشر

1. افتح رابط Vercel الخاص بك
2. سجل حساب جديد بالبريد: `admin@fashionhub.com`
3. تحقق من ظهور لوحة الإدارة
4. جرب إضافة منتج جديد
5. تحقق من عمل السلة والطلبات

---

## 🔒 ملاحظات أمنية مهمة

⚠️ **لا تشارك أبداً:**
- MONGODB_URI (يحتوي على كلمة السر)
- JWT_SECRET
- كلمات المرور
- ملفات .env

✅ **استخدم دائماً:**
- ملفات .env.example بقيم وهمية
- متغيرات البيئة في منصات النشر

---

## 📞 الدعم

إذا واجهت مشاكل:
1. تحقق من logs في Render Dashboard
2. تحقق من Vercel Logs
3. راجع ملف [دليل_الإعداد.md](دليل_الإعداد.md)
