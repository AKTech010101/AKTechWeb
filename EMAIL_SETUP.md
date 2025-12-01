# إعداد إرسال الإيميل التلقائي - EmailJS Setup

## الخطوات المطلوبة لإرسال الإيميل تلقائياً:

### 1. إنشاء حساب EmailJS (مجاني)
- اذهب إلى: https://www.emailjs.com/
- سجل حساب جديد (مجاني تماماً)
- قم بتفعيل الحساب عبر الإيميل

### 2. إعداد Email Service
- من Dashboard، اضغط على "Email Services"
- اضغط "Add New Service"
- اختر "Gmail" (أو أي مزود بريد آخر)
- اتبع التعليمات لربط حساب Gmail الخاص بك
- احفظ **Service ID** (مثل: `service_xxxxxxx`)

### 3. إنشاء Email Template
- من Dashboard، اضغط على "Email Templates"
- اضغط "Create New Template"
- استخدم Template التالي:

**Subject:**
```
New Consultation Request from AK Tech Website
```

**Content:**
```
New Consultation Request

Name: {{from_name}}
Company: {{from_company}}
Phone: {{from_phone}}
WhatsApp: {{from_whatsapp}}
Project Type: {{project_type}}

Submitted: {{timestamp}}

Message:
{{message}}
```

- في "To Email" ضع: `aktech010101@gmail.com`
- احفظ **Template ID** (مثل: `template_xxxxxxx`)

### 4. الحصول على Public Key
- من Dashboard، اذهب إلى "Account" > "General"
- انسخ **Public Key** (مثل: `xxxxxxxxxxxxx`)

### 5. تحديث ملف الإعدادات
افتح ملف `assets/js/email-config.js` وعدّل القيم التالية:

```javascript
const EMAIL_CONFIG = {
    SERVICE_ID: 'service_xxxxxxx',      // ضع Service ID هنا
    TEMPLATE_ID: 'template_xxxxxxx',    // ضع Template ID هنا
    PUBLIC_KEY: 'xxxxxxxxxxxxx',        // ضع Public Key هنا
    TO_EMAIL: 'aktech010101@gmail.com'  // الإيميل المستلم
};
```

### 6. اختبار الإرسال
- افتح الموقع
- املأ الفورم واضغط Submit
- يجب أن تصل رسالة على `aktech010101@gmail.com` تلقائياً

---

## حل بديل: استخدام Formspree (أبسط)

إذا كنت تريد حلاً أبسط بدون إعداد معقد:

### 1. اذهب إلى: https://formspree.io/
### 2. سجل حساب مجاني
### 3. أنشئ Form جديد
### 4. احصل على Form ID
### 5. في `assets/js/main.js`، استبدل كود EmailJS بـ:

```javascript
fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({
        name: formData.name,
        company: formData.company,
        phone: formData.phone,
        whatsapp: formData.whatsapp,
        projectType: formData.projectType,
        _replyto: 'aktech010101@gmail.com'
    })
})
.then(response => response.json())
.then(data => {
    showSuccess();
    contactForm.reset();
})
.catch(error => {
    console.error('Error:', error);
    alert('حدث خطأ. يرجى المحاولة مرة أخرى.');
});
```

---

## ملاحظات مهمة:
- EmailJS مجاني حتى 200 إيميل/شهر
- Formspree مجاني حتى 50 إرسال/شهر
- الحل الحالي يستخدم mailto كـ fallback إذا لم يتم إعداد EmailJS
- تأكد من تحديث ملف `email-config.js` بالقيم الصحيحة

