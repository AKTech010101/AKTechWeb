/**
 * EmailJS Configuration
 * 
 * ⚠️ مهم: API Key لا يأتي من Gmail مباشرة!
 * يجب استخدام EmailJS كوسيط بين موقعك و Gmail
 * 
 * خطوات الإعداد:
 * 1. اذهب إلى https://www.emailjs.com/ وسجل حساب مجاني
 * 2. من Account > General > API Keys - انسخ Public Key
 * 3. من Email Services - أنشئ Gmail Service وانسخ Service ID
 * 4. من Email Templates - أنشئ Template وانسخ Template ID
 * 5. ضع القيم أدناه
 * 
 * راجع ملف: كيف_تحصل_على_API_Key.md للتفاصيل الكاملة
 */

const EMAIL_CONFIG = {
    // Service ID: من Email Services بعد ربط Gmail
    SERVICE_ID: 'service_jils9om',
    
    // Template ID: من Email Templates بعد إنشاء Template
    TEMPLATE_ID: 'template_8n5bvol',
    
    // Public Key (API Key): من Account > General > API Keys
    PUBLIC_KEY: 'UKvSrdq0cIMRuPnMr',
    
    // الإيميل المستلم
    TO_EMAIL: 'aktech010101@gmail.com'
};

