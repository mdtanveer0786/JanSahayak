// Language Toggle System
class LanguageManager {
    constructor() {
        this.currentLang = 'en';
        this.translations = {
            en: {
                // Navigation
                'nav_home': 'Home',
                'nav_fake_profile': 'Fake Profile Check',
                'nav_govt_help': 'Government Help',
                'nav_emergency': 'Emergency',
                'nav_jobs': 'Jobs & Skills',

                // Hero Section
                'hero_title': 'Your Digital Companion for Everyday Indian Problems',
                'hero_subtitle': 'One platform to tackle fake profiles, access government services, emergency help, jobs guidance, and skill development - completely free and secure.',
                'stat_modules': 'Modules',
                'stat_free': 'Free',
                'stat_data': 'Data Tracking',
                'cta_check_profile': 'Check Fake Profile',
                'cta_emergency': 'Emergency Help',

                // Features
                'features_title': 'How JanSahayak Helps You',
                'features_subtitle': 'Comprehensive solutions for common Indian problems',
                'feature1_title': 'Fake Profile Detection',
                'feature1_desc': 'Identify suspicious social media profiles with our advanced risk analyzer',
                'feature2_title': 'Government Services Guide',
                'feature2_desc': 'Step-by-step guidance for Aadhaar, PAN, Ration Card, and other services',
                'feature3_title': 'Emergency Assistance',
                'feature3_desc': 'One-click access to police, ambulance, fire brigade, and helpline numbers',
                'feature4_title': 'Jobs & Skills',
                'feature4_desc': 'Spot fake job offers and access free learning resources for career growth',
                'feature_link': 'Learn More →',

                // Testimonials
                'testimonial_title': 'Trusted by Users Across India',
                'testimonial1': '"JanSahayak helped me identify a fake job offer that asked for registration fees. Saved me from losing ₹5000!"',
                'testimonial2': '"As a senior citizen, I found the government services guide extremely helpful for updating my pension details."',
                'testimonial3': '"The emergency numbers saved me precious minutes when I needed to contact the fire brigade during an accident."',
                'author1_location': 'Mumbai, Maharashtra',
                'author2_location': 'Patna, Bihar',
                'author3_location': 'Delhi',

                // Disclaimer
                'disclaimer_title': 'Safety & Privacy First',
                'disclaimer_text': 'This platform does not access private data or track users. All analysis is based on user input and publicly available information only. We do not store any personal information.',
                'feature_no_tracking': 'No Tracking',
                'feature_secure': '100% Secure',
                'feature_free': 'Completely Free',

                // Footer
                'footer_tagline': 'Empowering Indians with Digital Solutions',
                'footer_quick_links': 'Quick Links',
                'footer_home': 'Home',
                'footer_fake_check': 'Fake Profile Check',
                'footer_govt_help': 'Government Help',
                'footer_emergency': 'Emergency',
                'footer_resources': 'Resources',
                'footer_jobs': 'Jobs & Skills',
                'footer_safety_tips': 'Safety Tips',
                'footer_faq': 'FAQ',
                'footer_contact': 'Contact',
                'footer_legal': 'Legal',
                'footer_privacy': 'Privacy Policy',
                'footer_terms': 'Terms of Service',
                'footer_disclaimer': 'Disclaimer',
                'footer_copyright': '© 2023 JanSahayak. All rights reserved. This is a frontend-only demonstration project.'
            },
            hi: {
                // Navigation
                'nav_home': 'होम',
                'nav_fake_profile': 'फेक प्रोफाइल चेक',
                'nav_govt_help': 'सरकारी सहायता',
                'nav_emergency': 'आपातकालीन',
                'nav_jobs': 'नौकरियाँ और कौशल',

                // Hero Section
                'hero_title': 'भारतीयों की रोजमर्रा की समस्याओं का डिजिटल समाधान',
                'hero_subtitle': 'फेक प्रोफाइल, सरकारी सेवाएँ, आपातकालीन सहायता, नौकरी मार्गदर्शन और कौशल विकास के लिए एक मंच - पूरी तरह मुफ्त और सुरक्षित।',
                'stat_modules': 'मॉड्यूल',
                'stat_free': 'मुफ्त',
                'stat_data': 'डेटा ट्रैकिंग',
                'cta_check_profile': 'फेक प्रोफाइल चेक करें',
                'cta_emergency': 'आपातकालीन सहायता',

                // Features
                'features_title': 'जनसहायक आपकी कैसे मदद करता है',
                'features_subtitle': 'सामान्य भारतीय समस्याओं के व्यापक समाधान',
                'feature1_title': 'फेक प्रोफाइल पहचान',
                'feature1_desc': 'हमारे उन्नत जोखिम विश्लेषक के साथ संदिग्ध सोशल मीडिया प्रोफाइल की पहचान करें',
                'feature2_title': 'सरकारी सेवा मार्गदर्शन',
                'feature2_desc': 'आधार, पैन, राशन कार्ड और अन्य सेवाओं के लिए चरण-दर-चरण मार्गदर्शन',
                'feature3_title': 'आपातकालीन सहायता',
                'feature3_desc': 'पुलिस, एंबुलेंस, फायर ब्रिगेड और हेल्पलाइन नंबरों तक एक क्लिक में पहुँच',
                'feature4_title': 'नौकरियाँ और कौशल',
                'feature4_desc': 'फेक जॉब ऑफर पहचानें और करियर विकास के लिए मुफ्त शिक्षण संसाधनों तक पहुँचें',
                'feature_link': 'अधिक जानें →',

                // Testimonials
                'testimonial_title': 'पूरे भारत के उपयोगकर्ताओं द्वारा विश्वसनीय',
                'testimonial1': '"जनसहायक ने मुझे एक फेक जॉब ऑफर की पहचान करने में मदद की जो रजिस्ट्रेशन फीस माँग रहा था। मुझे ₹5000 के नुकसान से बचाया!"',
                'testimonial2': '"एक वरिष्ठ नागरिक के रूप में, मुझे पेंशन विवरण अपडेट करने के लिए सरकारी सेवा मार्गदर्शन बेहद उपयोगी लगा।"',
                'testimonial3': '"आपातकालीन नंबरों ने मुझे कीमती मिनट बचाए जब मुझे एक दुर्घटना के दौरान फायर ब्रिगेड से संपर्क करने की आवश्यकता थी।"',
                'author1_location': 'मुंबई, महाराष्ट्र',
                'author2_location': 'पटना, बिहार',
                'author3_location': 'दिल्ली',

                // Disclaimer
                'disclaimer_title': 'सुरक्षा और गोपनीयता पहले',
                'disclaimer_text': 'यह प्लेटफ़ॉर्म निजी डेटा तक नहीं पहुंचता या उपयोगकर्ताओं को ट्रैक नहीं करता। सभी विश्लेषण उपयोगकर्ता इनपुट और सार्वजनिक रूप से उपलब्ध जानकारी पर आधारित हैं। हम कोई व्यक्तिगत जानकारी संग्रहीत नहीं करते।',
                'feature_no_tracking': 'नो ट्रैकिंग',
                'feature_secure': '100% सुरक्षित',
                'feature_free': 'पूरी तरह मुफ्त',

                // Footer
                'footer_tagline': 'डिजिटल समाधानों के साथ भारतीयों को सशक्त बनाना',
                'footer_quick_links': 'त्वरित लिंक',
                'footer_home': 'होम',
                'footer_fake_check': 'फेक प्रोफाइल चेक',
                'footer_govt_help': 'सरकारी सहायता',
                'footer_emergency': 'आपातकालीन',
                'footer_resources': 'संसाधन',
                'footer_jobs': 'नौकरियाँ और कौशल',
                'footer_safety_tips': 'सुरक्षा युक्तियाँ',
                'footer_faq': 'सामान्य प्रश्न',
                'footer_contact': 'संपर्क करें',
                'footer_legal': 'कानूनी',
                'footer_privacy': 'गोपनीयता नीति',
                'footer_terms': 'सेवा की शर्तें',
                'footer_disclaimer': 'अस्वीकरण',
                'footer_copyright': '© 2023 जनसहायक। सर्वाधिकार सुरक्षित। यह एक फ्रंटएंड-ओनली प्रदर्शन परियोजना है।'
            }
        };

        this.initialize();
    }

    initialize() {
        // Load saved language preference
        const savedLang = localStorage.getItem('jansahayak_lang');
        if (savedLang && this.translations[savedLang]) {
            this.currentLang = savedLang;
        }

        // Update UI
        this.updateLanguageUI();
        this.translatePage();

        // Add event listener for language toggle
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.addEventListener('click', () => this.toggleLanguage());
        }
    }

    // Add this to the LanguageManager class
    setupNavLinks() {
        // Update active nav link based on current page
        const currentPage = window.location.pathname.split('/').pop();
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href.includes(currentPage)) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    toggleLanguage() {
        this.currentLang = this.currentLang === 'en' ? 'hi' : 'en';
        localStorage.setItem('jansahayak_lang', this.currentLang);
        this.updateLanguageUI();
        this.translatePage();
    }

    updateLanguageUI() {
        const langText = document.getElementById('currentLang');
        if (langText) {
            langText.textContent = this.currentLang === 'en' ? 'English' : 'हिंदी';
        }

        // Update HTML lang attribute
        document.documentElement.lang = this.currentLang;

        // Update direction for Hindi
        if (this.currentLang === 'hi') {
            document.documentElement.dir = 'ltr'; // Hindi is LTR
        } else {
            document.documentElement.dir = 'ltr';
        }
    }

    translatePage() {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (this.translations[this.currentLang] && this.translations[this.currentLang][key]) {
                element.textContent = this.translations[this.currentLang][key];
            }
        });

        // Update placeholder attributes
        const placeholders = document.querySelectorAll('[data-i18n-placeholder]');
        placeholders.forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (this.translations[this.currentLang] && this.translations[this.currentLang][key]) {
                element.placeholder = this.translations[this.currentLang][key];
            }
        });
    }

    getTranslation(key) {
        return this.translations[this.currentLang]?.[key] || key;
    }
}

// Initialize language manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.languageManager = new LanguageManager();
});
