# 📋 خطوات إنشاء مستودع GitHub

## 🎯 الهدف:
إنشاء مستودع GitHub جديد لـ FashionHub وربطه بالـ Vercel للنشر التلقائي.

## 📝 الخطوات:

### 1. اذهب إلى GitHub
1. افتح المتصفح واذهب إلى [github.com](https://github.com)
2. سجل دخولك بحسابك

### 2. إنشاء مستودع جديد
1. اضغط على **"New"** (أو **"+"** في الأعلى)
2. املأ البيانات:
   - **Repository name**: `fashion-hub`
   - **Description**: `FashionHub - E-commerce Platform with React & Firebase`
   - **Visibility**: Public (أو Private حسب رغبتك)
   - **لا تحدد** "Add a README file" (لدينا بالفعل)
   - **لا تحدد** "Add .gitignore" (لدينا بالفعل)
3. اضغط **"Create repository"**

### 3. ربط المشروع بالمستودع
بعد إنشاء المستودع، ستحصل على رابط مثل:
```
https://github.com/YOUR_USERNAME/fashion-hub.git
```

### 4. تحديث الـ Remote URL
استبدل `YOUR_USERNAME` باسم المستخدم الصحيح:
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/fashion-hub.git
```

### 5. دفع الكود إلى GitHub
```bash
git push -u origin main
```

## 🔄 بعد الرفع:

### 1. التحقق
```bash
git remote -v
# يجب يظهر الرابط الصحيح
```

### 2. ربط Vercel بـ GitHub
1. اذهب إلى [vercel.com](https://vercel.com)
2. سجل دخولك بـ GitHub
3. اضغط **"Add New Project"**
4. اختر `fashion-hub` من قائمة المستودعات
5. Vercel سيقوم بالإعدادات تلقائياً

### 3. النشر التلقائي
- كل `git push` = نشر تلقائي
- لا حاجة لـ `vercel --prod` يدوي
- التحديثات تظهر فوراً

## 🎞️ مثال:
إذا كان اسم المستخدم `daood-alhashdi`:
```bash
git remote set-url origin https://github.com/daood-alhashdi/fashion-hub.git
git push -u origin main
```

## 📞 المساعدة:
إذا واجهت مشاكل:
1. تأكد من اسم المستخدم الصحيح
2. تأكد من صلاحيات المستودع
3. استخدم GitHub Desktop كبديل
