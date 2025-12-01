# 🔑 كيفية الحصول على API Key من EmailJS

## ⚠️ ملاحظة مهمة:
**API Key لا يأتي من Gmail مباشرة!** 
أنت تحتاج إلى استخدام **EmailJS** كوسيط بين موقعك و Gmail.

---

## 📝 الخطوات بالتفصيل:

### الخطوة 1: إنشاء حساب EmailJS

1. اذهب إلى: **https://www.emailjs.com/**
2. اضغط **"Sign Up"** في أعلى الصفحة
3. سجل حساب جديد:
   - الإيميل: `aktech010101@gmail.com`
   - كلمة مرور
4. فعّل الحساب عبر الإيميل

---

### الخطوة 2: الحصول على Public Key (API Key)

1. بعد تسجيل الدخول، من القائمة الجانبية اضغط على **"Account"**
2. من القائمة الفرعية، اضغط على **"General"**
3. ابحث عن قسم **"API Keys"**
4. ستجد **Public Key** (مثل: `abcdefghijklmnop123456`)
5. **انسخ هذا الـ Key** - هذا هو الـ API Key المطلوب

**مثال على Public Key:**
```
user_abcdefghijklmnop123456789
```

---

### الخطوة 3: إعداد Gmail Service

1. من القائمة الجانبية، اضغط على **"Email Services"**
2. اضغط **"Add New Service"**
3. اختر **"Gmail"**
4. سجل دخول بحساب Gmail: `aktech010101@gmail.com`
5. اضغط **"Allow"** للسماح
6. **انسخ Service ID** (مثل: `service_abc123xyz`)

---

### الخطوة 4: إنشاء Email Template

1. من القائمة الجانبية، اضغط على **"Email Templates"**
2. اضغط **"Create New Template"**
3. املأ البيانات:

**To Email:**
```
aktech010101@gmail.com
```

**Subject:**
```
New Consultation Request from AK Tech Website
```

**Content:**
```
Name: {{from_name}}
Company: {{from_company}}
Phone: {{from_phone}}
WhatsApp: {{from_whatsapp}}
Project Type: {{project_type}}
Submitted: {{timestamp}}

Message:
{{message}}
```

4. اضغط **"Save"**
5. **انسخ Template ID** (مثل: `template_xyz789abc`)

---

### الخطوة 5: تحديث ملف email-config.js

افتح ملف `assets/js/email-config.js` وعدّل القيم:

```javascript
const EMAIL_CONFIG = {
    SERVICE_ID: 'service_abc123xyz',      // من الخطوة 3
    TEMPLATE_ID: 'template_xyz789abc',    // من الخطوة 4
    PUBLIC_KEY: 'user_abcdefghijklmnop',  // من الخطوة 2 (هذا هو API Key)
    TO_EMAIL: 'aktech010101@gmail.com'
};
```

---

## 🎯 ملخص القيم الثلاثة المطلوبة:

1. **Public Key (API Key):** من Account > General > API Keys
2. **Service ID:** من Email Services (بعد ربط Gmail)
3. **Template ID:** من Email Templates (بعد إنشاء Template)

---

## ✅ بعد التحديث:

1. احفظ الملف
2. افتح الموقع
3. املأ الفورم واضغط Submit
4. يجب أن تصل رسالة على `aktech010101@gmail.com` تلقائياً

---

## 🔍 إذا لم يعمل:

1. افتح Console في المتصفح (اضغط F12)
2. ابحث عن أي أخطاء (Errors)
3. تأكد من نسخ القيم بشكل صحيح (بدون مسافات)
4. تأكد من أن Service مربوط بحساب Gmail

---

## 📸 أماكن القيم في Dashboard:

- **Public Key:** Account > General > API Keys
- **Service ID:** Email Services > Service Name > Service ID
- **Template ID:** Email Templates > Template Name > Template ID

