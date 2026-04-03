# GitHub Repository Setup Instructions

## 📋 الخطوات لإنشاء المستودع:

### 1. اذهب إلى GitHub
1. افتح [github.com](https://github.com)
2. سجل دخولك
3. اضغط على **"New repository"**

### 2. إنشاء المستودع
- **Repository name**: `fashion-hub`
- **Description**: `FashionHub - E-commerce Platform`
- **Visibility**: Public (أو Private حسب رغبتك)
- **اضغط** "Create repository"

### 3. ربط المشروع
بعد إنشاء المستودع، استخدم الأوامر التالية:

```bash
# تغيير الـ remote URL
git remote set-url origin https://github.com/USERNAME/fashion-hub.git

# استبدل USERNAME باسم المستخدم الخاص بك
# مثال: git remote set-url origin https://github.com/daood-alhashdi/fashion-hub.git

# رفع الكود
git push -u origin main
```

### 4. التحقق
```bash
# التحقق من الـ remote
git remote -v

# يجب يظهر:
# origin  https://github.com/USERNAME/fashion-hub.git (fetch)
# origin  https://github.com/USERNAME/fashion-hub.git (push)
```

## 🚀 بعد الرفع:

### 1. ربط Vercel بـ GitHub
1. اذهب إلى [vercel.com](https://vercel.com)
2. سجل دخولك بـ GitHub
3. اضغط "Add New Project"
4. اختر `fashion-hub` من GitHub
5. Vercel سيقوم بالنشر تلقائياً

### 2. النشر التلقائي
- كل `push` إلى GitHub = نشر تلقائي
- لا حاجة لـ `vercel --prod` يدوي

## 📞 المساعدة:
إذا واجهت مشاكل:
1. تأكد من اسم المستخدم الصحيح
2. تأكد من صلاحيات المستودع
3. استخدم GitHub Desktop كبديل
