/**
 * AK Tech Landing Page - Main JavaScript
 * Handles navigation, form validation, animations, interactions, and i18n
 */

(function() {
    'use strict';

    // ============================================
    // Translations
    // ============================================
    
    const translations = {
        en: {
            lang: 'English',
            nav: {
                home: 'Home',
                about: 'About',
                services: 'Services',
                whyChoose: 'Why Choose Us',
                process: 'Process',
                getStarted: 'Get Started'
            },
            hero: {
                title: 'We Build Smart Systems<br>for Your Business',
                subtitle: 'Transform your business with cutting-edge software solutions. From web applications to AI systems, we deliver excellence.',
                cta1: 'Get Free Consultation',
                cta2: 'Our Services',
                whatsapp: 'Contact Us on WhatsApp',
                scroll: 'Scroll'
            },
            about: {
                title: 'About AK Tech',
                subtitle: 'Your trusted partner in digital transformation',
                desc1: 'At AK Tech, we specialize in building intelligent software systems that drive business growth. With expertise spanning web development, mobile applications, AI integration, and automation solutions, we transform complex challenges into elegant, scalable solutions.',
                desc2: 'Our team combines technical excellence with business acumen to deliver systems that not only meet your current needs but also scale with your future ambitions. We believe in building partnerships, not just projects.',
                stat1: 'Projects Delivered',
                stat2: 'Happy Clients',
                stat3: 'Years Experience'
            },
            services: {
                title: 'Our Services',
                subtitle: 'Comprehensive software solutions tailored to your needs',
                service1: {
                    title: 'Website & Web Systems',
                    desc: 'Modern, responsive websites and powerful web applications that engage users and drive results.'
                },
                service2: {
                    title: 'Desktop Systems',
                    desc: 'Robust desktop applications built for performance, security, and seamless user experience.'
                },
                service3: {
                    title: 'AI Systems',
                    desc: 'Intelligent AI solutions that automate processes, analyze data, and enhance decision-making.'
                },
                service4: {
                    title: 'Mobile Applications',
                    desc: 'Native and cross-platform mobile apps that deliver exceptional user experiences on iOS and Android.'
                },
                service5: {
                    title: 'Automation & Robotics',
                    desc: 'Advanced automation systems and robotics solutions that optimize operations and reduce costs.'
                },
                service6: {
                    title: 'Custom Digital Solutions',
                    desc: 'Tailored software solutions designed specifically for your unique business requirements.'
                }
            },
            whyChoose: {
                title: 'Why Choose AK Tech',
                subtitle: 'What sets us apart in the industry',
                feature1: {
                    title: 'Proven Expertise',
                    desc: 'Years of experience delivering complex software solutions across diverse industries.'
                },
                feature2: {
                    title: 'Cutting-Edge Technology',
                    desc: 'We leverage the latest technologies and frameworks to build future-proof solutions.'
                },
                feature3: {
                    title: 'Dedicated Support',
                    desc: 'Comprehensive support and maintenance to ensure your systems run smoothly.'
                },
                feature4: {
                    title: 'Timely Delivery',
                    desc: 'We respect deadlines and deliver projects on time without compromising quality.'
                },
                feature5: {
                    title: 'Secure & Scalable',
                    desc: 'Built with security and scalability in mind from day one.'
                },
                feature6: {
                    title: 'Innovation First',
                    desc: 'We stay ahead of trends and continuously innovate to provide the best solutions.'
                }
            },
            process: {
                title: 'Our Process',
                subtitle: 'A streamlined approach to delivering excellence',
                step1: {
                    title: 'Discovery & Planning',
                    desc: 'We start by understanding your business goals, requirements, and challenges to create a comprehensive plan.'
                },
                step2: {
                    title: 'Design & Prototyping',
                    desc: 'Our team creates detailed designs and prototypes to visualize the solution before development begins.'
                },
                step3: {
                    title: 'Development',
                    desc: 'We build your solution using agile methodologies, ensuring regular updates and iterative improvements.'
                },
                step4: {
                    title: 'Testing & Quality Assurance',
                    desc: 'Rigorous testing ensures your system is bug-free, secure, and performs optimally across all scenarios.'
                },
                step5: {
                    title: 'Deployment & Launch',
                    desc: 'We handle deployment and launch, ensuring a smooth transition to production with minimal downtime.'
                },
                step6: {
                    title: 'Support & Maintenance',
                    desc: 'Ongoing support and maintenance keep your system updated, secure, and performing at its best.'
                }
            },
            contact: {
                title: 'Get a Free Consultation',
                subtitle: 'Let\'s discuss how we can transform your business with smart systems'
            },
            form: {
                name: 'Name',
                company: 'Company Name',
                phone: 'Phone Number',
                whatsapp: 'WhatsApp Number',
                projectType: 'Project Type',
                selectProject: 'Select a project type',
                project1: 'Website',
                project2: 'Desktop System',
                project3: 'AI System',
                project4: 'Mobile Application',
                project5: 'Automation System',
                submit: 'Submit Request',
                whatsappBtn: 'Contact Us on WhatsApp',
                successTitle: 'Thank You!',
                successMessage: 'We\'ve received your consultation request. Our team will contact you within 24 hours.',
                errors: {
                    nameRequired: 'Name is required (minimum 2 characters)',
                    nameMin: 'Name must be at least 2 characters',
                    companyRequired: 'Company name is required (minimum 2 characters)',
                    companyMin: 'Company name must be at least 2 characters',
                    phoneRequired: 'Please enter a valid phone number',
                    whatsappRequired: 'Please enter a valid WhatsApp number',
                    projectTypeRequired: 'Please select a project type'
                }
            },
            footer: {
                description: 'Building smart systems for your business success.',
                quickLinks: 'Quick Links',
                contact: 'Contact',
                contactUs: 'Contact Us',
                ready: 'Ready to transform your business?',
                copyright: '© 2025 AK Tech. All rights reserved.'
            }
        },
        ar: {
            lang: 'العربية',
            nav: {
                home: 'الرئيسية',
                about: 'من نحن',
                services: 'الخدمات',
                whyChoose: 'لماذا نحن',
                process: 'عملنا',
                getStarted: 'ابدأ الآن'
            },
            hero: {
                title: 'نبني أنظمة ذكية<br>لعملك',
                subtitle: 'حوّل عملك بحلول برمجية متطورة. من تطبيقات الويب إلى أنظمة الذكاء الاصطناعي، نقدم التميز.',
                cta1: 'احصل على استشارة مجانية',
                cta2: 'خدماتنا',
                whatsapp: 'تواصل معنا عبر الواتساب',
                scroll: 'انتقل'
            },
            about: {
                title: 'عن AK Tech',
                subtitle: 'شريكك الموثوق في التحول الرقمي',
                desc1: 'في AK Tech، نتخصص في بناء أنظمة برمجية ذكية تدفع نمو الأعمال. بخبرة تمتد عبر تطوير الويب، التطبيقات المحمولة، تكامل الذكاء الاصطناعي، وحلول الأتمتة، نحول التحديات المعقدة إلى حلول أنيقة وقابلة للتوسع.',
                desc2: 'يجمع فريقنا بين التميز التقني والفطنة التجارية لتقديم أنظمة لا تلبي احتياجاتك الحالية فحسب، بل تتوسع مع طموحاتك المستقبلية. نؤمن ببناء شراكات، وليس فقط مشاريع.',
                stat1: 'مشروع تم إنجازه',
                stat2: 'عميل سعيد',
                stat3: 'سنوات خبرة'
            },
            services: {
                title: 'خدماتنا',
                subtitle: 'حلول برمجية شاملة مصممة خصيصاً لاحتياجاتك',
                service1: {
                    title: 'المواقع وأنظمة الويب',
                    desc: 'مواقع ويب حديثة متجاوبة وتطبيقات ويب قوية تجذب المستخدمين وتحقق النتائج.'
                },
                service2: {
                    title: 'أنظمة سطح المكتب',
                    desc: 'تطبيقات سطح مكتب قوية مصممة للأداء والأمان وتجربة مستخدم سلسة.'
                },
                service3: {
                    title: 'أنظمة الذكاء الاصطناعي',
                    desc: 'حلول ذكاء اصطناعي ذكية تؤتمت العمليات وتحلل البيانات وتعزز اتخاذ القرارات.'
                },
                service4: {
                    title: 'التطبيقات المحمولة',
                    desc: 'تطبيقات محمولة أصلية ومتعددة المنصات توفر تجارب مستخدم استثنائية على iOS و Android.'
                },
                service5: {
                    title: 'الأتمتة والروبوتات',
                    desc: 'أنظمة أتمتة متقدمة وحلول روبوتية تحسن العمليات وتقلل التكاليف.'
                },
                service6: {
                    title: 'حلول رقمية مخصصة',
                    desc: 'حلول برمجية مصممة خصيصاً لمتطلبات عملك الفريدة.'
                }
            },
            whyChoose: {
                title: 'لماذا AK Tech',
                subtitle: 'ما يميزنا في الصناعة',
                feature1: {
                    title: 'خبرة مثبتة',
                    desc: 'سنوات من الخبرة في تقديم حلول برمجية معقدة عبر صناعات متنوعة.'
                },
                feature2: {
                    title: 'تقنيات متطورة',
                    desc: 'نستفيد من أحدث التقنيات والأطر لبناء حلول مستقبلية.'
                },
                feature3: {
                    title: 'دعم مخصص',
                    desc: 'دعم وصيانة شاملة لضمان عمل أنظمتك بسلاسة.'
                },
                feature4: {
                    title: 'التسليم في الوقت المحدد',
                    desc: 'نحترم المواعيد النهائية ونقدم المشاريع في الوقت المحدد دون المساس بالجودة.'
                },
                feature5: {
                    title: 'آمن وقابل للتوسع',
                    desc: 'مبني بالأمان والقابلية للتوسع في الاعتبار منذ اليوم الأول.'
                },
                feature6: {
                    title: 'الابتكار أولاً',
                    desc: 'نتقدم على الاتجاهات ونبتكر باستمرار لتقديم أفضل الحلول.'
                }
            },
            process: {
                title: 'عملنا',
                subtitle: 'نهج مبسط لتقديم التميز',
                step1: {
                    title: 'الاكتشاف والتخطيط',
                    desc: 'نبدأ بفهم أهداف عملك ومتطلباته وتحدياته لإنشاء خطة شاملة.'
                },
                step2: {
                    title: 'التصميم والنماذج الأولية',
                    desc: 'ينشئ فريقنا تصاميم ونماذج أولية مفصلة لتصور الحل قبل بدء التطوير.'
                },
                step3: {
                    title: 'التطوير',
                    desc: 'نبني حلك باستخدام منهجيات Agile، مع ضمان التحديثات المنتظمة والتحسينات التكرارية.'
                },
                step4: {
                    title: 'الاختبار وضمان الجودة',
                    desc: 'الاختبارات الصارمة تضمن أن نظامك خالٍ من الأخطاء وآمن ويعمل بشكل مثالي في جميع السيناريوهات.'
                },
                step5: {
                    title: 'النشر والإطلاق',
                    desc: 'نتولى النشر والإطلاق، مع ضمان انتقال سلس إلى الإنتاج بأقل وقت توقف.'
                },
                step6: {
                    title: 'الدعم والصيانة',
                    desc: 'الدعم والصيانة المستمرة تحافظ على نظامك محدثاً وآمناً ويعمل بأفضل أداء.'
                }
            },
            contact: {
                title: 'احصل على استشارة مجانية',
                subtitle: 'دعنا نناقش كيف يمكننا تحويل عملك بأنظمة ذكية'
            },
            form: {
                name: 'الاسم',
                company: 'اسم الشركة',
                phone: 'رقم الهاتف',
                whatsapp: 'رقم الواتساب',
                projectType: 'نوع المشروع',
                selectProject: 'اختر نوع المشروع',
                project1: 'موقع ويب',
                project2: 'نظام سطح مكتب',
                project3: 'نظام ذكاء اصطناعي',
                project4: 'تطبيق محمول',
                project5: 'نظام أتمتة',
                submit: 'إرسال الطلب',
                whatsappBtn: 'تواصل معنا عبر الواتساب',
                successTitle: 'شكراً لك!',
                successMessage: 'لقد استلمنا طلب الاستشارة الخاص بك. سيتصل بك فريقنا خلال 24 ساعة.',
                errors: {
                    nameRequired: 'الاسم مطلوب (حد أدنى حرفان)',
                    nameMin: 'يجب أن يكون الاسم حرفين على الأقل',
                    companyRequired: 'اسم الشركة مطلوب (حد أدنى حرفان)',
                    companyMin: 'يجب أن يكون اسم الشركة حرفين على الأقل',
                    phoneRequired: 'يرجى إدخال رقم هاتف صحيح',
                    whatsappRequired: 'يرجى إدخال رقم واتساب صحيح',
                    projectTypeRequired: 'يرجى اختيار نوع المشروع'
                }
            },
            footer: {
                description: 'بناء أنظمة ذكية لنجاح عملك.',
                quickLinks: 'روابط سريعة',
                contact: 'اتصل بنا',
                contactUs: 'اتصل بنا',
                ready: 'هل أنت مستعد لتحويل عملك؟',
                copyright: '© 2025 AK Tech. جميع الحقوق محفوظة.'
            }
        }
    };

    // ============================================
    // Language Management
    // ============================================
    
    let currentLang = localStorage.getItem('aktech-lang') || 'en';

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('aktech-lang', lang);
        
        // Update HTML attributes
        document.documentElement.lang = lang;
        document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        
        // Update all translatable elements
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const keys = key.split('.');
            let translation = translations[lang];
            
            for (let k of keys) {
                if (translation && translation[k]) {
                    translation = translation[k];
                } else {
                    translation = null;
                    break;
                }
            }
            
            if (translation) {
                if (element.tagName === 'INPUT' && element.type === 'text') {
                    element.placeholder = translation;
                } else if (element.tagName === 'OPTION') {
                    element.textContent = translation;
                } else {
                    element.innerHTML = translation;
                }
            }
        });
        
        // Update language switcher text
        const langSwitcher = document.getElementById('languageSwitcher');
        if (langSwitcher) {
            const langText = langSwitcher.querySelector('.lang-text');
            if (langText) {
                langText.textContent = translations[lang].lang;
            }
        }
        
        // Update form select options
        updateSelectOptions(lang);
    }

    function updateSelectOptions(lang) {
        const projectTypeSelect = document.getElementById('projectType');
        if (projectTypeSelect) {
            const options = projectTypeSelect.querySelectorAll('option');
            options.forEach((option, index) => {
                if (index === 0) {
                    option.textContent = translations[lang].form.selectProject;
                } else {
                    const projectKey = `project${index}`;
                    option.textContent = translations[lang].form[projectKey];
                }
            });
        }
    }

    // Initialize language on page load
    setLanguage(currentLang);

    // Language switcher event
    const languageSwitcher = document.getElementById('languageSwitcher');
    if (languageSwitcher) {
        languageSwitcher.addEventListener('click', function() {
            const newLang = currentLang === 'en' ? 'ar' : 'en';
            setLanguage(newLang);
        });
    }

    // ============================================
    // Navigation & Smooth Scroll
    // ============================================
    
    const navbar = document.getElementById('navbar');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll(); // Initial check

    // Mobile menu toggle
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const spans = mobileMenuToggle.querySelectorAll('span');
            spans.forEach(span => span.classList.toggle('active'));
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            const spans = mobileMenuToggle.querySelectorAll('span');
            spans.forEach(span => span.classList.remove('active'));
        });
    });

    // Smooth scroll for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Active nav link on scroll
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);

    // ============================================
    // Scroll Animations
    // ============================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.addEventListener('DOMContentLoaded', function() {
        const animateElements = document.querySelectorAll('.service-card, .feature-item, .process-step, .stat-item');
        animateElements.forEach(el => {
            el.classList.add('slide-up');
            observer.observe(el);
        });
    });

    // ============================================
    // Form Validation & Submission
    // ============================================
    
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    // Phone number validation regex (supports international formats)
    const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/;

    // Validation functions
    function validateName(name) {
        return name.trim().length >= 2;
    }

    function validateCompany(company) {
        return company.trim().length >= 2;
    }

    function validatePhone(phone) {
        return phoneRegex.test(phone.trim());
    }

    function validateProjectType(projectType) {
        return projectType !== '';
    }

    // Clear error messages
    function clearErrors() {
        const errorMessages = document.querySelectorAll('.error-message');
        const errorInputs = document.querySelectorAll('.form-input.error');
        
        errorMessages.forEach(msg => {
            msg.textContent = '';
        });
        
        errorInputs.forEach(input => {
            input.classList.remove('error');
        });
    }

    // Show error
    function showError(inputId, errorId, message) {
        const input = document.getElementById(inputId);
        const error = document.getElementById(errorId);
        
        if (input) {
            input.classList.add('error');
        }
        
        if (error) {
            error.textContent = message;
        }
    }

    // Validate individual field
    function validateField(fieldId, errorId, validator, errorMessage) {
        const field = document.getElementById(fieldId);
        const value = field.value.trim();
        
        if (!validator(value)) {
            showError(fieldId, errorId, errorMessage);
            return false;
        }
        
        // Clear error if valid
        field.classList.remove('error');
        document.getElementById(errorId).textContent = '';
        return true;
    }

    // Real-time validation
    const nameInput = document.getElementById('name');
    const companyInput = document.getElementById('company');
    const phoneInput = document.getElementById('phone');
    const whatsappInput = document.getElementById('whatsapp');
    const projectTypeInput = document.getElementById('projectType');

    function getErrorMessage(key) {
        return translations[currentLang].form.errors[key] || '';
    }

    if (nameInput) {
        nameInput.addEventListener('blur', function() {
            validateField('name', 'nameError', validateName, getErrorMessage('nameMin'));
        });
    }

    if (companyInput) {
        companyInput.addEventListener('blur', function() {
            validateField('company', 'companyError', validateCompany, getErrorMessage('companyMin'));
        });
    }

    if (phoneInput) {
        phoneInput.addEventListener('blur', function() {
            validateField('phone', 'phoneError', validatePhone, getErrorMessage('phoneRequired'));
        });
    }

    if (whatsappInput) {
        whatsappInput.addEventListener('blur', function() {
            validateField('whatsapp', 'whatsappError', validatePhone, getErrorMessage('whatsappRequired'));
        });
    }

    if (projectTypeInput) {
        projectTypeInput.addEventListener('change', function() {
            validateField('projectType', 'projectTypeError', validateProjectType, getErrorMessage('projectTypeRequired'));
        });
    }

    // Form submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Clear previous errors
            clearErrors();
            
            // Validate all fields
            let isValid = true;
            
            if (!validateField('name', 'nameError', validateName, getErrorMessage('nameRequired'))) {
                isValid = false;
            }
            
            if (!validateField('company', 'companyError', validateCompany, getErrorMessage('companyRequired'))) {
                isValid = false;
            }
            
            if (!validateField('phone', 'phoneError', validatePhone, getErrorMessage('phoneRequired'))) {
                isValid = false;
            }
            
            if (!validateField('whatsapp', 'whatsappError', validatePhone, getErrorMessage('whatsappRequired'))) {
                isValid = false;
            }
            
            if (!validateField('projectType', 'projectTypeError', validateProjectType, getErrorMessage('projectTypeRequired'))) {
                isValid = false;
            }
            
            if (!isValid) {
                // Scroll to first error
                const firstError = document.querySelector('.form-input.error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    firstError.focus();
                }
                return;
            }
            
            // Collect form data
            const formData = {
                name: nameInput.value.trim(),
                company: companyInput.value.trim(),
                phone: phoneInput.value.trim(),
                whatsapp: whatsappInput.value.trim(),
                projectType: projectTypeInput.value,
                timestamp: new Date().toLocaleString()
            };
            
            // Disable submit button to prevent double submission
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalBtnText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...';
            
            // Send email using EmailJS
            // Initialize EmailJS (you need to get your Public Key from EmailJS dashboard)
            // Sign up at https://www.emailjs.com/ (free account)
            // Get your Service ID, Template ID, and Public Key from dashboard
            
            // EmailJS Configuration
            // Get config from email-config.js file
            const emailConfig = typeof EMAIL_CONFIG !== 'undefined' ? EMAIL_CONFIG : {
                SERVICE_ID: 'YOUR_SERVICE_ID',
                TEMPLATE_ID: 'YOUR_TEMPLATE_ID',
                PUBLIC_KEY: 'YOUR_PUBLIC_KEY',
                TO_EMAIL: 'aktech010101@gmail.com'
            };
            
            // Check if EmailJS is configured (values are not default placeholders)
            const isEmailJSConfigured = emailConfig.SERVICE_ID && 
                                       emailConfig.SERVICE_ID !== 'YOUR_SERVICE_ID' &&
                                       emailConfig.TEMPLATE_ID && 
                                       emailConfig.TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
                                       emailConfig.PUBLIC_KEY && 
                                       emailConfig.PUBLIC_KEY !== 'YOUR_PUBLIC_KEY';
            
            // Debug: Log configuration status
            console.log('EmailJS Configuration Check:', {
                serviceId: emailConfig.SERVICE_ID,
                templateId: emailConfig.TEMPLATE_ID,
                publicKey: emailConfig.PUBLIC_KEY ? '***' + emailConfig.PUBLIC_KEY.slice(-4) : 'Not set',
                isConfigured: isEmailJSConfigured,
                emailjsLoaded: typeof emailjs !== 'undefined'
            });
            
            // Initialize EmailJS if configured
            if (typeof emailjs !== 'undefined' && isEmailJSConfigured) {
                emailjs.init(emailConfig.PUBLIC_KEY);
                
                // Prepare email template parameters
                // تأكد من أن أسماء المتغيرات تتطابق مع Template في EmailJS
                const templateParams = {
                    to_email: emailConfig.TO_EMAIL,
                    from_name: formData.name,
                    from_company: formData.company,
                    from_phone: formData.phone,
                    from_whatsapp: formData.whatsapp,
                    project_type: formData.projectType,
                    timestamp: formData.timestamp,
                    message: `New Consultation Request from AK Tech Website\n\n` +
                             `Name: ${formData.name}\n` +
                             `Company: ${formData.company}\n` +
                             `Phone: ${formData.phone}\n` +
                             `WhatsApp: ${formData.whatsapp}\n` +
                             `Project Type: ${formData.projectType}\n` +
                             `Submitted: ${formData.timestamp}`,
                    subject: 'New Consultation Request from AK Tech Website',
                    reply_to: formData.phone
                };
                
                console.log('Sending email with params:', templateParams);
                console.log('Service ID:', emailConfig.SERVICE_ID);
                console.log('Template ID:', emailConfig.TEMPLATE_ID);
                
                // Send email
                emailjs.send(emailConfig.SERVICE_ID, emailConfig.TEMPLATE_ID, templateParams)
                    .then(function(response) {
                        console.log('Email sent successfully!', response.status, response.text);
                        showSuccess();
                        // Reset form
                        contactForm.reset();
                    })
                    .catch(function(error) {
                        console.error('Error sending email:', error);
                        console.error('Error details:', {
                            status: error.status,
                            text: error.text,
                            service: emailConfig.SERVICE_ID,
                            template: emailConfig.TEMPLATE_ID
                        });
                        
                        // Re-enable submit button
                        submitBtn.disabled = false;
                        submitBtn.textContent = originalBtnText;
                        
                        // Show error message to user
                        const errorMsg = currentLang === 'ar' 
                            ? `عذراً، حدث خطأ في إرسال طلبك.\n\nالخطأ: ${error.text || error.message}\n\nيرجى المحاولة مرة أخرى أو تواصل معنا عبر الواتساب.\n\nيرجى التحقق من:\n1. Service ID صحيح\n2. Template ID صحيح\n3. المتغيرات في Template صحيحة`
                            : `Sorry, there was an error sending your request.\n\nError: ${error.text || error.message}\n\nPlease try again or contact us via WhatsApp.\n\nPlease check:\n1. Service ID is correct\n2. Template ID is correct\n3. Template variables are correct`;
                        
                        alert(errorMsg);
                    })
                    .finally(function() {
                        // Re-enable submit button
                        submitBtn.disabled = false;
                        submitBtn.textContent = originalBtnText;
                    });
            } else {
                // EmailJS not configured or not loaded
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
                
                const errorMsg = currentLang === 'ar'
                    ? 'عذراً، نظام الإيميل غير مُعدّ بشكل صحيح.\n\nيرجى:\n1. التحقق من ملف email-config.js\n2. التأكد من أن EmailJS مُعد بشكل صحيح\n3. أو تواصل معنا عبر الواتساب'
                    : 'Sorry, email system is not configured properly.\n\nPlease:\n1. Check email-config.js file\n2. Make sure EmailJS is set up correctly\n3. Or contact us via WhatsApp';
                
                alert(errorMsg);
                console.error('EmailJS not configured properly. Please check email-config.js');
            }
            
            // Log form data for debugging
            console.log('Form submitted with data:', formData);
        });
    }

    // Show success message
    function showSuccess() {
        if (contactForm && formSuccess) {
            contactForm.style.display = 'none';
            formSuccess.style.display = 'block';
            
            // Scroll to success message
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Reset form (optional - if you want to allow multiple submissions)
            // contactForm.reset();
        }
    }

    // ============================================
    // Additional Enhancements
    // ============================================
    
    // Prevent form submission on Enter key in input fields (except submit button)
    const formInputs = document.querySelectorAll('.form-input');
    formInputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && input.tagName !== 'BUTTON') {
                e.preventDefault();
                // Move to next field or submit
                const form = input.closest('form');
                const inputs = Array.from(form.querySelectorAll('.form-input'));
                const currentIndex = inputs.indexOf(input);
                
                if (currentIndex < inputs.length - 1) {
                    inputs[currentIndex + 1].focus();
                } else {
                    form.querySelector('button[type="submit"]').click();
                }
            }
        });
    });

    // Add loading state to submit button (optional enhancement)
    const submitButton = document.querySelector('.btn-submit');
    if (submitButton && contactForm) {
        contactForm.addEventListener('submit', function() {
            submitButton.textContent = 'Submitting...';
            submitButton.disabled = true;
        });
    }

    // Initialize on page load
    document.addEventListener('DOMContentLoaded', function() {
        console.log('AK Tech Landing Page - Loaded successfully');
        
        // Add fade-in animation to hero content
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.opacity = '0';
            setTimeout(() => {
                heroContent.style.transition = 'opacity 1s ease';
                heroContent.style.opacity = '1';
            }, 100);
        }
    });

})();

