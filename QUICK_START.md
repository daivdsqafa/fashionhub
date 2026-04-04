# 🚀 دليل البدء السريع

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

## الخطوة التالية: النشر

راجع ملف [DEPLOYMENT.md](DEPLOYMENT.md) لنشر المشروع على Vercel
