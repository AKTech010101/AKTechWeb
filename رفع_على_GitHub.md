# 🚀 كيفية رفع المشروع على GitHub

## الخطوات:

### 1. إنشاء حساب GitHub (إذا لم يكن لديك)

1. اذهب إلى: https://github.com/
2. اضغط "Sign up" وسجل حساب جديد

---

### 2. إنشاء Repository جديد

1. بعد تسجيل الدخول، اضغط على **"+"** في أعلى الصفحة
2. اختر **"New repository"**
3. املأ البيانات:
   - **Repository name:** `aktech-landing` (أو أي اسم تريده)
   - **Description:** "AK Tech Landing Page - Modern website for software development company"
   - **Public** أو **Private** (اختر ما تريده)
   - **لا** تضع علامة على "Initialize this repository with a README"
4. اضغط **"Create repository"**

---

### 3. تثبيت Git (إذا لم يكن مثبتاً)

#### على Windows:
1. اذهب إلى: https://git-scm.com/download/win
2. حمّل Git وثبته
3. افتح **Git Bash** أو **Command Prompt**

#### التحقق من التثبيت:
```bash
git --version
```

---

### 4. إعداد Git (للمرة الأولى فقط)

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

---

### 5. رفع المشروع على GitHub

افتح **Git Bash** أو **Command Prompt** في مجلد المشروع (`D:\AK`):

```bash
# 1. تهيئة Git في المشروع
git init

# 2. إضافة جميع الملفات
git add .

# 3. عمل Commit أولي
git commit -m "Initial commit: AK Tech Landing Page"

# 4. إضافة Remote Repository
git remote add origin https://github.com/YOUR_USERNAME/aktech-landing.git
# استبدل YOUR_USERNAME باسم المستخدم الخاص بك

# 5. رفع الملفات على GitHub
git branch -M main
git push -u origin main
```

---

### 6. إذا طُلب منك تسجيل الدخول

- سيطلب منك GitHub اسم المستخدم وكلمة المرور
- أدخل بياناتك

---

## ⚠️ ملاحظات مهمة:

### 1. ملف email-config.js

**خيار 1:** إبقاء الملف في GitHub (عام)
- الملف سيظهر في GitHub
- أي شخص يمكنه رؤية Service ID و Template ID

**خيار 2:** إخفاء الملف (موصى به)
- أضف `assets/js/email-config.js` إلى `.gitignore`
- أنشئ ملف `email-config.example.js` كقالب

### 2. الصور والملفات الكبيرة

- تأكد من أن الصور موجودة في `assets/images/`
- إذا كانت الصور كبيرة جداً، استخدم Git LFS

---

## 🔄 تحديث المشروع لاحقاً

بعد أي تعديلات:

```bash
git add .
git commit -m "Description of changes"
git push
```

---

## 📝 استخدام GitHub Pages (اختياري)

لنشر الموقع مجاناً:

1. اذهب إلى Repository على GitHub
2. اضغط **Settings**
3. من القائمة الجانبية، اضغط **Pages**
4. في **Source**، اختر **main branch**
5. اضغط **Save**
6. بعد دقائق، الموقع سيكون متاحاً على:
   `https://YOUR_USERNAME.github.io/aktech-landing/`

---

## 🛠️ استكشاف الأخطاء

### المشكلة: "fatal: not a git repository"
**الحل:** تأكد من أنك في مجلد المشروع الصحيح

### المشكلة: "remote origin already exists"
**الحل:** 
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/aktech-landing.git
```

### المشكلة: "failed to push"
**الحل:** 
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

---

## ✅ بعد الرفع

1. اذهب إلى Repository على GitHub
2. يجب أن ترى جميع الملفات
3. يمكنك مشاركة الرابط مع الآخرين

---

## 🔒 حماية المعلومات الحساسة

إذا كنت تريد إخفاء `email-config.js`:

1. أضف إلى `.gitignore`:
```
assets/js/email-config.js
```

2. أنشئ ملف `email-config.example.js`:
```javascript
const EMAIL_CONFIG = {
    SERVICE_ID: 'YOUR_SERVICE_ID',
    TEMPLATE_ID: 'YOUR_TEMPLATE_ID',
    PUBLIC_KEY: 'YOUR_PUBLIC_KEY',
    TO_EMAIL: 'your-email@gmail.com'
};
```

3. أعد الرفع:
```bash
git add .
git commit -m "Hide email config"
git push
```

