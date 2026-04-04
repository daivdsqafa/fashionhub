# خطة التنفيذ - إزالة إشارات Firebase

- [x] 1. كتابة اختبار استكشاف Bug Condition
  - **Property 1: Bug Condition** - التوثيق يحتوي على إشارات Firebase بينما الكود يستخدم MongoDB
  - **مهم جداً**: كتابة هذا الاختبار قبل تنفيذ الإصلاح
  - **الهدف**: إظهار الأمثلة المضادة التي توضح وجود الخلل في التوثيق
  - **نهج PBT محدد النطاق**: فحص جميع ملفات التوثيق (12 ملف) للبحث عن إشارات Firebase
  - اختبار أن ملفات التوثيق (README.md, FIXED_COMPLETE.md, ملخص_الإصلاح.md، إلخ) تحتوي على إشارات Firebase
  - اختبار أن backend/server.js يستخدم MongoDB + Express + JWT (وليس Firebase)
  - تشغيل الاختبار على التوثيق غير المُصلح
  - **النتيجة المتوقعة**: الاختبار يفشل (هذا صحيح - يثبت وجود الخلل)
  - توثيق الأمثلة المضادة المكتشفة (مثل: "README.md يحتوي على 'Firebase Edition' بينما backend/server.js يستخدم MongoDB")
  - إكمال المهمة عندما يتم كتابة الاختبار وتشغيله وتوثيق الفشل
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 1.10, 1.11, 1.12_

- [x] 2. كتابة اختبارات Preservation (قبل تنفيذ الإصلاح)
  - **Property 2: Preservation** - الكود الفعلي والملفات غير المتأثرة تبقى دون تغيير
  - **مهم جداً**: اتباع منهجية الملاحظة أولاً
  - ملاحظة: backend/server.js يحتوي على كود MongoDB + Express + JWT
  - ملاحظة: frontend/src/ يحتوي على مكونات React
  - ملاحظة: package.json يحتوي على التبعيات الحالية
  - ملاحظة: ملفات Docker موجودة ومُكوّنة
  - كتابة اختبارات قائمة على الخصائص تلتقط السلوك الملاحظ من متطلبات Preservation
  - الاختبارات القائمة على الخصائص تولد العديد من حالات الاختبار لضمانات أقوى
  - تشغيل الاختبارات على الكود غير المُصلح
  - **النتيجة المتوقعة**: الاختبارات تنجح (تؤكد السلوك الأساسي المطلوب الحفاظ عليه)
  - إكمال المهمة عندما يتم كتابة الاختبارات وتشغيلها ونجاحها على الكود غير المُصلح
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 3.10_

- [ ] 3. إصلاح إشارات Firebase في التوثيق

  - [x] 3.1 المرحلة 1: حذف ملفات Firebase وإصلاح .gitignore
    - حذف `frontend/.firebase/` (المجلد بالكامل)
    - حذف `frontend/.firebaserc`
    - حذف `frontend/firebase.json` (إذا كان موجوداً)
    - إصلاح `.gitignore`: إزالة السطور `.env.example` و `.env.prod.example` من قسم "# Sensitive files"
    - الحفاظ على السطر `!.env.example` في قسم "# Environment files"
    - _Bug_Condition: isBugCondition(input) حيث input.path IN ['frontend/.firebase/', 'frontend/.firebaserc', 'frontend/firebase.json'] OR input.path = '.gitignore' AND input.content CONTAINS '.env.example'_
    - _Expected_Behavior: ملفات Firebase محذوفة، .gitignore لا يتجاهل .env.example_
    - _Preservation: ملفات .env الحقيقية لا تزال محمية، الكود الفعلي لم يتغير_
    - _Requirements: 1.7, 1.8, 2.7, 2.8, 3.1_

  - [x] 3.2 المرحلة 2: تحديث README.md
    - استبدال "FashionHub — Firebase Edition" بـ "FashionHub - متجر إلكتروني"
    - تحديث قسم "البنية التقنية": استبدال Firebase بـ MongoDB + Express API
    - تحديث الرسم التخطيطي: "Frontend (React) → Backend API (Express) → MongoDB"
    - تحديث قسم "المتطلبات": استبدال "حساب Firebase" بـ "MongoDB (محلي أو Atlas)"
    - تحديث قسم "المتغيرات البيئية": إزالة متغيرات Firebase، إضافة VITE_API_URL, MONGODB_URI, JWT_SECRET
    - تحديث قسم "النشر": استبدال "Firebase Hosting" بـ "Vercel (Frontend) + Render/Railway (Backend)"
    - _Bug_Condition: README.md يحتوي على إشارات Firebase_
    - _Expected_Behavior: README.md يشير إلى MongoDB + Express + JWT_
    - _Preservation: الكود الفعلي لم يتغير_
    - _Requirements: 1.1, 1.9, 1.10, 1.11, 1.12, 2.1, 2.9, 2.10, 2.11, 2.12_

  - [x] 3.3 المرحلة 2: تحديث DEPLOYMENT.md
    - إزالة قسم "إعداد Firebase"
    - إضافة قسم "إعداد MongoDB Atlas"
    - تحديث خطوات النشر: Vercel للـ Frontend، Render/Railway للـ Backend
    - تحديث المتغيرات البيئية المطلوبة للنشر
    - _Bug_Condition: DEPLOYMENT.md يحتوي على إشارات Firebase_
    - _Expected_Behavior: DEPLOYMENT.md يشرح نشر MongoDB + Express_
    - _Preservation: الكود الفعلي لم يتغير_
    - _Requirements: 1.4, 2.4_

  - [x] 3.4 المرحلة 2: تحديث QUICK_START.md
    - إضافة خطوات إعداد MongoDB (محلي أو Atlas)
    - إضافة خطوات تشغيل Backend API
    - تحديث المتغيرات البيئية المطلوبة
    - شرح كيفية ربط Frontend بـ Backend عبر VITE_API_URL
    - _Bug_Condition: QUICK_START.md لا يذكر MongoDB أو Backend API_
    - _Expected_Behavior: QUICK_START.md يشرح إعداد MongoDB + Backend_
    - _Preservation: الكود الفعلي لم يتغير_
    - _Requirements: 1.6, 2.6_

  - [x] 3.5 المرحلة 2: تحديث FIXED_COMPLETE.md
    - استبدال "Firebase Auth" بـ "JWT Authentication"
    - استبدال "Firestore" بـ "MongoDB"
    - استبدال "Firebase Storage" بـ "Local Server Storage (Multer)"
    - تحديث قائمة الميزات لتعكس البنية الفعلية
    - _Bug_Condition: FIXED_COMPLETE.md يذكر Firebase_
    - _Expected_Behavior: FIXED_COMPLETE.md يذكر MongoDB + JWT_
    - _Preservation: الكود الفعلي لم يتغير_
    - _Requirements: 1.2, 2.2_

  - [x] 3.6 المرحلة 2: تحديث PROJECT_STATUS.md
    - استبدال "مفاتيح Firebase" بـ "متغيرات Backend (MONGODB_URI, JWT_SECRET)"
    - تحديث حالة المشروع لتعكس البنية الفعلية
    - _Bug_Condition: PROJECT_STATUS.md يذكر Firebase_
    - _Expected_Behavior: PROJECT_STATUS.md يذكر MongoDB + Express_
    - _Preservation: الكود الفعلي لم يتغير_
    - _Requirements: 1.5, 2.5_

  - [x] 3.7 المرحلة 2: تحديث START_HERE.md
    - تحديث خطوات البدء لتشمل إعداد MongoDB
    - تحديث المتغيرات البيئية المطلوبة
    - إزالة أي إشارات لـ Firebase
    - _Bug_Condition: START_HERE.md يحتوي على إشارات Firebase_
    - _Expected_Behavior: START_HERE.md يشرح البدء مع MongoDB_
    - _Preservation: الكود الفعلي لم يتغير_
    - _Requirements: 2.1, 2.6_

  - [x] 3.8 المرحلة 3: إعادة كتابة المتغيرات_بالتفصيل.md
    - إزالة شرح متغيرات Firebase السبعة (VITE_FIREBASE_*)
    - إضافة شرح مفصل لـ VITE_API_URL
    - إضافة شرح مفصل لـ MONGODB_URI
    - إضافة شرح مفصل لـ JWT_SECRET
    - إضافة شرح مفصل لـ PORT
    - _Bug_Condition: المتغيرات_بالتفصيل.md يشرح متغيرات Firebase_
    - _Expected_Behavior: المتغيرات_بالتفصيل.md يشرح متغيرات MongoDB + Express_
    - _Preservation: الكود الفعلي لم يتغير_
    - _Requirements: 1.3, 2.3_

  - [x] 3.9 المرحلة 3: إعادة كتابة خطوات_الإعداد_السريع.md
    - إزالة خطوات إنشاء مشروع Firebase
    - إضافة خطوات إعداد MongoDB (محلي أو Atlas)
    - إضافة خطوات تشغيل Backend API
    - تحديث خطوات إعداد Frontend للاتصال بـ Backend
    - _Bug_Condition: خطوات_الإعداد_السريع.md يشرح إعداد Firebase_
    - _Expected_Behavior: خطوات_الإعداد_السريع.md يشرح إعداد MongoDB_
    - _Preservation: الكود الفعلي لم يتغير_
    - _Requirements: 1.3, 2.3_

  - [x] 3.10 المرحلة 3: إعادة كتابة كيفية_الحصول_على_المتغيرات.md
    - إزالة شرح كيفية الحصول على مفاتيح Firebase
    - إضافة شرح كيفية الحصول على MONGODB_URI من Atlas
    - إضافة شرح كيفية إنشاء JWT_SECRET
    - إضافة شرح كيفية تحديد VITE_API_URL
    - _Bug_Condition: كيفية_الحصول_على_المتغيرات.md يشرح Firebase_
    - _Expected_Behavior: كيفية_الحصول_على_المتغيرات.md يشرح MongoDB_
    - _Preservation: الكود الفعلي لم يتغير_
    - _Requirements: 1.3, 2.3_

  - [x] 3.11 المرحلة 3: تحديث ملخص_الإصلاح.md
    - تحديث الملخص ليعكس البنية الفعلية (MongoDB + Express)
    - إزالة أي إشارات لـ Firebase
    - تحديث قائمة الإصلاحات المنجزة
    - _Bug_Condition: ملخص_الإصلاح.md يذكر Firebase_
    - _Expected_Behavior: ملخص_الإصلاح.md يذكر MongoDB + Express_
    - _Preservation: الكود الفعلي لم يتغير_
    - _Requirements: 1.3, 2.3_

  - [x] 3.12 المرحلة 3: مراجعة دليل_الإعداد_بدون_Firebase.md
    - التحقق من دقة المعلومات
    - تحديث إذا لزم الأمر
    - _Preservation: المحتوى الصحيح يبقى دون تغيير_
    - _Requirements: 3.10_

  - [x] 3.13 المرحلة 3: مراجعة دليل_نشر_Backend_على_Render.md
    - التحقق من دقة المعلومات
    - تحديث إذا لزم الأمر
    - _Preservation: المحتوى الصحيح يبقى دون تغيير_
    - _Requirements: 3.10_

  - [x] 3.14 المرحلة 4: مراجعة ملفات docs/
    - فحص `docs/api-spec.md` للبحث عن إشارات Firebase
    - فحص `docs/architecture.md` للبحث عن إشارات Firebase
    - تحديث إذا وُجدت إشارات Firebase
    - _Preservation: الملفات التي لا تحتوي على Firebase تبقى دون تغيير_
    - _Requirements: 3.9_

  - [x] 3.15 التحقق من اختبار Bug Condition الآن ينجح
    - **Property 1: Expected Behavior** - التوثيق يطابق الكود الفعلي
    - **مهم جداً**: إعادة تشغيل نفس الاختبار من المهمة 1 - لا تكتب اختباراً جديداً
    - الاختبار من المهمة 1 يحدد السلوك المتوقع
    - عندما ينجح هذا الاختبار، يؤكد أن السلوك المتوقع تم تحقيقه
    - تشغيل اختبار استكشاف Bug Condition من الخطوة 1
    - **النتيجة المتوقعة**: الاختبار ينجح (يؤكد أن الخلل تم إصلاحه)
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10, 2.11, 2.12_

  - [x] 3.16 التحقق من اختبارات Preservation لا تزال تنجح
    - **Property 2: Preservation** - الكود الفعلي لم يتغير
    - **مهم جداً**: إعادة تشغيل نفس الاختبارات من المهمة 2 - لا تكتب اختبارات جديدة
    - تشغيل اختبارات Preservation من الخطوة 2
    - **النتيجة المتوقعة**: الاختبارات تنجح (تؤكد عدم وجود انحدار)
    - التأكد من أن جميع الاختبارات لا تزال تنجح بعد الإصلاح (لا انحدار)
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 3.10_

- [x] 4. نقطة التحقق - التأكد من نجاح جميع الاختبارات
  - التأكد من نجاح جميع الاختبارات، استشارة المستخدم إذا ظهرت أسئلة
