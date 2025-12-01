# التحقق من إعداد EmailJS

## ⚠️ المشكلة الحالية:
الإيميل لا يُرسل تلقائياً لأن EmailJS يفشل في الإرسال.

## ✅ خطوات التحقق والإصلاح:

### 1. تحقق من Template في EmailJS

1. اذهب إلى: https://dashboard.emailjs.com/admin/template
2. افتح Template: `template_tygzb8e`
3. تأكد من أن Content يحتوي على هذه المتغيرات **بالضبط**:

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

**مهم جداً:** 
- المتغيرات يجب أن تكون بين `{{}}`
- لا تضع مسافات إضافية
- الأسماء يجب أن تكون مطابقة تماماً

### 2. تحقق من Service

1. اذهب إلى: https://dashboard.emailjs.com/admin/integration
2. افتح Service: `service_jils9om`
3. تأكد من أن Gmail مربوط (Connected)
4. إذا لم يكن مربوطاً، اضغط "Reconnect"

### 3. تحقق من Public Key

1. اذهب إلى: https://dashboard.emailjs.com/admin
2. Account > General
3. تأكد من أن Public Key هو: `UKvSrdq0cIMRuPnMr`

### 4. اختبار الإرسال

1. افتح الموقع واضغط F12
2. اذهب إلى Console
3. املأ الفورم واضغط Submit
4. في Console، يجب أن ترى:
   - "Sending email with params: ..."
   - إذا نجح: "Email sent successfully!"
   - إذا فشل: "Error sending email: ..."

---

## 🔧 الحل السريع:

### إذا كان Template يحتوي على متغيرات مختلفة:

1. افتح Template في EmailJS
2. استبدل Content بـ:

**Subject:**
```
New Consultation Request from AK Tech Website
```

**Content (Plain Text):**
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

**To Email:**
```
aktech010101@gmail.com
```

3. احفظ Template

---

## 📋 القيم الصحيحة في email-config.js:

```javascript
const EMAIL_CONFIG = {
    SERVICE_ID: 'service_jils9om',
    TEMPLATE_ID: 'template_tygzb8e',
    PUBLIC_KEY: 'UKvSrdq0cIMRuPnMr',
    TO_EMAIL: 'aktech010101@gmail.com'
};
```

---

## ✅ بعد الإصلاح:

1. افتح الموقع
2. املأ الفورم
3. اضغط Submit
4. **يجب أن تصل رسالة على aktech010101@gmail.com تلقائياً**
5. **بدون فتح Gmail**

---

## 🔍 إذا استمرت المشكلة:

1. افتح Console (F12)
2. انسخ رسالة الخطأ الكاملة
3. تحقق من:
   - Service مربوط بشكل صحيح
   - Template يحتوي على المتغيرات الصحيحة
   - Public Key صحيح

