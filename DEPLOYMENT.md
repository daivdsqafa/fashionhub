# 🚀 دليل النشر - FashionHub

## 📋 المتطلبات الأساسية

1. حساب Firebase
2. حساب Vercel (للفرونت إند)
3. حساب MongoDB Atlas (للباك إند - اختياري)

---

## 🔥 إعداد Firebase

### 1. إنشاء مشروع Firebase
1. اذهب إلى [Firebase Console](https://console.firebase.com)
2. أنشئ مشروع جديد
3. فعّل Authentication (Email/Password)
4. أنشئ Firestore Database
5. فعّل Storage

### 2. احصل على إعدادات Firebase
من Project Settings → Your apps → Web app
انسخ القيم التالية:
- API Key
- Auth Domain
- Project ID
- Storage Bucket
- Messaging Sender ID
- App ID

---

## 🌐 نشر Frontend على Vercel

### 1. رفع المشروع على GitHub
```bash
cd frontend
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

### 2. ربط Vercel بـ GitHub
1. اذهب إلى [vercel.com](https://vercel.com)
2. Import Project من GitHub
3. اختر مجلد `frontend`

### 3. إضافة متغيرات البيئة في Vercel
في Settings → Environment Variables أضف:
```
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
VITE_ADMIN_EMAIL=admin@fashionhub.com
```

### 4. Deploy
اضغط Deploy وانتظر اكتمال البناء

---

## 🖥️ نشر Backend (اختياري)

### الخيار 1: Vercel
```bash
cd backend
vercel
```

### الخيار 2: Railway/Render
1. ارفع مجلد backend على GitHub
2. اربطه بـ Railway أو Render
3. أضف متغيرات البيئة:
```
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=your-strong-secret-key
PORT=4000
```

### الخيار 3: Docker
```bash
docker-compose up -d
```

---

## ⚙️ إعداد قواعد الأمان في Firebase

### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
      allow read: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    match /products/{id} {
      allow read: if true;
      allow write: if request.auth != null && 
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    match /orders/{id} {
      allow create: if request.auth != null;
      allow read: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
  }
}
```

### Storage Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /products/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

---

## ✅ التحقق من النشر

1. افتح رابط Vercel الخاص بك
2. سجل حساب جديد بالبريد المحدد في `VITE_ADMIN_EMAIL`
3. تحقق من ظهور لوحة الإدارة
4. جرب إضافة منتج جديد
5. تحقق من عمل السلة والطلبات

---

## 🔒 ملاحظات أمنية مهمة

⚠️ **لا تشارك أبداً:**
- مفاتيح Firebase الحقيقية في الكود
- JWT_SECRET
- كلمات المرور
- ملفات .env

✅ **استخدم دائماً:**
- ملفات .env.example بقيم وهمية
- متغيرات البيئة في منصات النشر
- قواعد الأمان في Firebase

---

## 📞 الدعم

إذا واجهت مشاكل:
1. تحقق من logs في Vercel Dashboard
2. تحقق من Firebase Console
3. راجع ملف README.md
