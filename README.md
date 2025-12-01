# AK Tech - Landing Page

Modern, high-converting landing page for AK Tech - a software development company specializing in smart systems and digital solutions.

## 🌟 Features

- **Modern Design**: Clean, bold, futuristic design with professional aesthetics
- **Bilingual Support**: Full Arabic and English support with RTL layout
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Subtle fade, slide, and hover effects throughout
- **SEO Optimized**: Complete meta tags, Open Graph tags, and semantic HTML
- **Contact Form**: Professional form with comprehensive validation and automatic email sending
- **WhatsApp Integration**: Direct WhatsApp contact buttons
- **Smooth Scroll Navigation**: Seamless navigation between sections

## 🚀 Quick Start

1. Clone the repository:
```bash
git clone https://github.com/yourusername/aktech-landing.git
cd aktech-landing
```

2. Open `index.html` in your web browser

3. No build process required - pure HTML, CSS, and JavaScript

## 📁 Project Structure

```
AK/
├── index.html              # Main HTML file
├── assets/
│   ├── css/
│   │   └── style.css      # Main stylesheet
│   ├── js/
│   │   ├── main.js        # JavaScript for interactions
│   │   └── email-config.js # EmailJS configuration
│   └── images/
│       ├── logo.png       # Company logo
│       └── hero-background.png  # Hero section background
├── README.md              # This file
└── .gitignore             # Git ignore file
```

## 🎨 Color Palette

- **Background & Main Surfaces**: White (#FFFFFF)
- **Primary Accent**: Light Blue (#5DADE2)
- **Secondary Accent**: Dark Blue (#1B4F72)

## 🌐 Services Highlighted

1. Website & Web Systems
2. Desktop Systems
3. AI Systems
4. Mobile Applications
5. Automation & Robotics Systems
6. Custom Digital Solutions

## 📧 Email Configuration

The contact form uses EmailJS for automatic email sending. To configure:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create an Email Service (Gmail, Outlook, etc.)
3. Create an Email Template
4. Get your Public Key from Account > API Keys
5. Update `assets/js/email-config.js` with your credentials

See `كيف_تحصل_على_API_Key.md` for detailed instructions (Arabic).

## 📱 Contact Form

The contact form includes:
- Name (required)
- Company Name (required)
- Phone Number (required, validated)
- WhatsApp Number (required, validated)
- Project Type (dropdown)
- Automatic email sending to: aktech010101@gmail.com

## 🌍 Language Support

- **English**: Default language
- **Arabic**: Full RTL support with translations
- Language switcher in navbar

## 📞 WhatsApp Integration

- WhatsApp button in hero section
- WhatsApp button in contact form
- Direct link to: +201044802022

## 🛠️ Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Customization

### To change email recipient:
Edit `assets/js/email-config.js`:
```javascript
TO_EMAIL: 'your-email@gmail.com'
```

### To change WhatsApp number:
Search for `wa.me/201044802022` in `index.html` and replace with your number.

### To modify content:
- All text content has `data-i18n` attributes for translation
- Edit translations in `assets/js/main.js` (translations object)

## 📄 License

© 2025 AK Tech. All rights reserved.

## 👨‍💻 Development

Built with:
- Pure HTML5
- CSS3 (with CSS Variables)
- Vanilla JavaScript
- EmailJS for email functionality
- Google Fonts (Inter)

## 📚 Documentation Files

- `كيف_تحصل_على_API_Key.md` - EmailJS setup guide (Arabic)
- `دليل_الإعداد_الكامل.md` - Complete setup guide (Arabic)
- `حل_مشكلة_الخطأ.md` - Troubleshooting guide (Arabic)
- `EMAIL_SETUP.md` - EmailJS setup guide (English)

## 🤝 Contributing

This is a private project for AK Tech. For inquiries, contact: aktech010101@gmail.com

---

**Made with ❤️ for AK Tech**
