# معماريات FashionHub

## نظرة عامة
المشروع مبني على بنية Monorepo:
- `backend/`: API خادم Node.js + Express
- `frontend/`: واجهة React + Vite
- `docs/`: توثيق الخطة والنشر

## تدفق البيانات
- الواجهة تستدعي `API` عبر `/api` (محلياً مدعوم بالـ Proxy)
- تسجيل دخول يعتمد JWT
- **قاعدة البيانات**: MongoDB (عبر `MongoClient`)، تدعم التشغيل المحلي أو السحابي عبر MongoDB Atlas.

## توسع مستقبلي
- إضافة `orders`, `shipping`, `payment`
- التحويل إلى microservices لو آلاف المنتجات
