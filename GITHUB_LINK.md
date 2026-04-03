# 🔗 ربط المشروع بـ GitHub

## 📋 ما نحتاجه منك:

### 1. احصل على رابط المستودع الصحيح
بعد إنشاء المستودع على GitHub، ستجد الرابط في صفحة المستودع:

```
https://github.com/YOUR_USERNAME/fashion-hub.git
```

### 2. تحديث الـ Remote URL
استبدل `YOUR_USERNAME` باسم المستخدم الفعلي:

```bash
git remote set-url origin https://github.com/YOUR_USERNAME/fashion-hub.git
```

### 3. دفع الكود
```bash
git push -u origin main
```

## 🎯 مثال:
إذا كان رابط المستودع:
```
https://github.com/ahmed123/fashion-hub.git
```

فالأمر يكون:
```bash
git remote set-url origin https://github.com/ahmed123/fashion-hub.git
git push -u origin main
```

## 📞 إذا واجهت مشاكل:
1. تأكد من الرابط الصحيح من GitHub
2. تأكد من أن المستودع عام (Public)
3. تأكد من صلاحيات الدفع

---

## 🔍 التحقق الحالي:
```bash
git remote -v
```
سيظهر الرابط الحالي - يجب تحديثه بالرابط الصحيح
