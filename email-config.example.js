/**
 * EmailJS Configuration - Example File
 * 
 * Copy this file to assets/js/email-config.js and fill in your actual values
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
 */

const EMAIL_CONFIG = {
    // Service ID: من Email Services بعد ربط Gmail
    SERVICE_ID: 'YOUR_SERVICE_ID',
    
    // Template ID: من Email Templates بعد إنشاء Template
    TEMPLATE_ID: 'YOUR_TEMPLATE_ID',
    
    // Public Key (API Key): من Account > General > API Keys
    PUBLIC_KEY: 'YOUR_PUBLIC_KEY',
    
    // الإيميل المستلم
    TO_EMAIL: 'your-email@gmail.com'
};

