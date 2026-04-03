# 🛍️ FashionHub — Firebase Edition

متجر إلكتروني كامل مبني على **Firebase** (Auth + Firestore + Storage).

---

## 🏗️ المعمارية الجديدة

```
Frontend (React + Vite)
       │
       ▼
  Firebase SDK
  ┌──────────────┬──────────────┬─────────────────┐
  │ Firebase Auth│  Firestore   │ Firebase Storage │
  │  (تسجيل/دخول)│  (قاعدة بيانات)│   (الصور)       │
  └──────────────┴──────────────┴─────────────────┘
```

> **لا يوجد باك اند** — Firebase يتولى كل شيء!

---

## ⚙️ إعداد Firebase (خطوات إلزامية)

### 1. إنشاء مشروع Firebase
1. اذهب إلى [Firebase Console](https://console.firebase.google.com)
2. اضغط **Add project** → سمّه `fashion-hub`
3. فعّل **Google Analytics** (اختياري)

### 2. تفعيل Authentication
1. من القائمة الجانبية: **Build → Authentication**
2. اضغط **Get started**
3. اختر **Email/Password** → فعّله → Save

### 3. إنشاء Firestore Database
1. من القائمة: **Build → Firestore Database**
2. اضغط **Create database**
3. اختر **Start in test mode** (للتطوير)
4. اختر المنطقة الأقرب لك (مثلاً: `europe-west1`)

---

## 🐳 تشغيل عبر Docker (أكثر خيار شامل)
1. تأكد أنك داخل جذر المشروع `c:\fashion-hub`.
2. أنشئ `frontend/.env` مع قيم Firebase الصالحة.
3. شغل:
   ```bash
   docker compose up --build
   ```
4. الواجهة ستكون على `http://localhost:5173`, الباكند على `http://localhost:4000`, وMongo على `mongodb://localhost:27017`.

يمكنك إيقاف الحاويات بـ:
```bash
docker compose down
```

---

### 4. إعداد الواجهة والباكند معاً
1. من القائمة: **Build → Firestore Database**
2. اضغط **Create database**
3. اختر **Start in test mode** (للتطوير)
4. اختر المنطقة الأقرب لك (مثلاً: `europe-west1`)

### 4. تفعيل Firebase Storage
1. من القائمة: **Build → Storage**
2. اضغط **Get started**
3. اختر **Start in test mode**

### 5. الحصول على إعدادات التطبيق
1. من **Project Settings** (⚙️)
2. في قسم **Your apps** اضغط **</>** لإضافة Web App
3. سمّها `fashion-hub-web` → Register app
4. انسخ الـ `firebaseConfig`

---

## 🔧 إعداد المشروع

### 1. إنشاء ملف `.env`
```bash
cp frontend/.env.example frontend/.env
```
ثم عدّل `frontend/.env` وضع قيم Firebase:

```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=fashion-hub-xxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=fashion-hub-xxx
VITE_FIREBASE_STORAGE_BUCKET=fashion-hub-xxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123:web:abc
VITE_ADMIN_EMAIL=admin@fashionhub.com
```

### 2. تثبيت وتشغيل
```bash
cd frontend
npm install
npm run dev
```

---

## 👤 إنشاء حساب الأدمن

1. شغّل التطبيق
2. اذهب إلى **/register**
3. سجّل بالبريد المحدد في `VITE_ADMIN_EMAIL` (افتراضياً: `admin@fashionhub.com`)
4. سيحصل هذا المستخدم تلقائياً على دور `admin`
5. ستظهر له صفحة **⚙️ الإدارة** في الـ nav

---

## 📂 المجموعات في Firestore

| Collection   | الغرض                    |
|-------------|--------------------------|
| `users`     | بيانات المستخدمين + الدور |
| `products`  | المنتجات مع الصور         |
| `categories`| الفئات (تُضاف تلقائياً)   |
| `orders`    | طلبات العملاء             |

---

## 🔐 Firestore Security Rules (للإنتاج)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Users: يقرأ/يكتب المستخدم نفسه فقط
    match /users/{uid} {
      allow read, write: if request.auth.uid == uid;
      allow read: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // Products: أي شخص يقرأ، الأدمن فقط يكتب
    match /products/{id} {
      allow read: if true;
      allow write: if request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // Categories: أي شخص يقرأ، الأدمن يكتب
    match /categories/{id} {
      allow read: if true;
      allow write: if request.auth != null &&
        get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }

    // Orders: المستخدم يكتب ويقرأ طلباته، الأدمن يقرأ الكل
    match /orders/{id} {
      allow create: if request.auth != null;
      allow read:   if request.auth != null &&
        (resource.data.userId == request.auth.uid ||
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
      allow update: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

---

## 🚀 النشر على Firebase Hosting

```bash
# تثبت Firebase CLI
npm install -g firebase-tools

# تسجيل الدخول
firebase login

# تهيئة المشروع
firebase init hosting

# البناء والنشر
cd frontend && npm run build
firebase deploy --only hosting
```

---

## ✅ الميزات

| الميزة | Firebase |
|--------|----------|
| تسجيل/دخول | ✅ Firebase Auth |
| المنتجات | ✅ Firestore |
| الفئات | ✅ Firestore (تُضاف تلقائياً) |
| السلة | ✅ localStorage |
| الطلبات | ✅ Firestore |
| رفع الصور | ✅ Firebase Storage |
| لوحة الأدمن | ✅ |
| بدون باك اند | ✅ |
