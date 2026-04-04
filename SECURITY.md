# 🔒 إرشادات الأمان - FashionHub

## ⚠️ تحذيرات مهمة

### 🚫 لا تقم أبداً بـ:

1. **رفع ملفات .env إلى GitHub**
   - تحتوي على مفاتيح حساسة
   - استخدم .env.example بقيم وهمية فقط

2. **مشاركة مفاتيح Firebase الحقيقية**
   - API Keys
   - Service Account Keys
   - Database URLs

3. **استخدام كلمات مرور ضعيفة**
   - JWT_SECRET يجب أن يكون قوي (32+ حرف عشوائي)
   - كلمات مرور المستخدمين يجب أن تكون معقدة

4. **ترك قواعد Firebase مفتوحة**
   - لا تستخدم test mode في الإنتاج
   - طبق قواعد الأمان المناسبة

---

## ✅ أفضل الممارسات

### 1. متغيرات البيئة
```bash
# ✅ صحيح - في .env.example
VITE_FIREBASE_API_KEY=your-api-key-here

# ❌ خطأ - في .env.example
VITE_FIREBASE_API_KEY=AIzaSyB4LCKYo2ka_ofEo3gsjj61I5bGhFTOcKU
```

### 2. JWT Secret
```bash
# ✅ صحيح - قوي وعشوائي
JWT_SECRET=8f3a9b2c7d1e6f4a5b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0

# ❌ خطأ - ضعيف
JWT_SECRET=secret123
```

### 3. Firebase Rules
```javascript
// ✅ صحيح - محمي
match /users/{uid} {
  allow read, write: if request.auth.uid == uid;
}

// ❌ خطأ - مفتوح للجميع
match /users/{uid} {
  allow read, write: if true;
}
```

---

## 🛡️ قائمة التحقق قبل النشر

- [ ] تم حذف جميع المفاتيح الحقيقية من الكود
- [ ] ملفات .env مضافة في .gitignore
- [ ] JWT_SECRET قوي وعشوائي
- [ ] قواعد Firebase محدثة للإنتاج
- [ ] كلمة مرور الأدمن الافتراضية تم تغييرها
- [ ] CORS محدد للدومينات المسموحة فقط
- [ ] تم تفعيل HTTPS في الإنتاج
- [ ] تم مراجعة جميع endpoints للتأكد من الحماية

---

## 🔐 تأمين Firebase

### 1. Authentication
- فعّل Email Verification
- حدد عدد محاولات تسجيل الدخول
- استخدم reCAPTCHA

### 2. Firestore
- طبق قواعد الأمان المناسبة
- استخدم indexes للاستعلامات
- حدد حجم المستندات

### 3. Storage
- حدد أنواع الملفات المسموحة
- حدد حجم الملفات
- استخدم قواعد أمان مناسبة

---

## 📝 في حالة تسريب المفاتيح

إذا تم رفع مفاتيح حقيقية عن طريق الخطأ:

1. **فوراً:**
   - احذف المفاتيح من Firebase Console
   - أنشئ مفاتيح جديدة
   - غير JWT_SECRET

2. **نظف Git History:**
   ```bash
   git filter-branch --force --index-filter \
   "git rm --cached --ignore-unmatch .env" \
   --prune-empty --tag-name-filter cat -- --all
   ```

3. **أبلغ الفريق:**
   - أخبر جميع المطورين
   - حدث المفاتيح في جميع البيئات

---

## 🔍 مراجعة دورية

قم بمراجعة الأمان كل شهر:
- [ ] تحديث المكتبات
- [ ] مراجعة Firebase logs
- [ ] فحص محاولات الدخول المشبوهة
- [ ] تحديث قواعد الأمان
- [ ] مراجعة صلاحيات المستخدمين

---

## 📞 الإبلاغ عن ثغرات أمنية

إذا وجدت ثغرة أمنية، يرجى الإبلاغ عنها فوراً عبر:
- البريد الإلكتروني: security@fashionhub.com
- لا تنشر الثغرات علناً قبل إصلاحها
