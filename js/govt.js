// Government Services Module
class GovernmentServices {
    constructor() {
        this.services = [];
        this.filteredServices = [];
        this.currentFilter = 'all';
        this.searchTerm = '';

        this.initialize();
    }

    async initialize() {
        await this.loadServices();
        this.renderServices();
        this.setupEventListeners();
        this.initializeTranslations();
    }

    async loadServices() {
        try {
            // Try to load from JSON file first
            const response = await fetch('../data/govt-services.json');
            if (response.ok) {
                this.services = await response.json();
            } else {
                // Fallback to default data if JSON file doesn't exist
                this.services = this.getDefaultServices();
            }
        } catch (error) {
            console.warn('Could not load services JSON, using default data:', error);
            this.services = this.getDefaultServices();
        }

        this.filteredServices = [...this.services];
    }

    getDefaultServices() {
        return [
            {
                id: 1,
                name: "Aadhaar Card Enrollment",
                category: "aadhaar",
                description: "Get your Aadhaar card for identity verification",
                steps: [
                    "Visit nearest Aadhaar Enrollment Center",
                    "Fill enrollment form with personal details",
                    "Submit required documents (ID proof, address proof, birth certificate)",
                    "Provide biometric data (fingerprints, iris scan, photo)",
                    "Collect acknowledgment slip with enrollment ID",
                    "Check status online after 90 days"
                ],
                documents: ["ID Proof", "Address Proof", "Birth Certificate"],
                website: "https://uidai.gov.in",
                free: true
            },
            {
                id: 2,
                name: "Aadhaar Card Update/Correction",
                category: "aadhaar",
                description: "Update your personal details in Aadhaar",
                steps: [
                    "Visit uidai.gov.in and download update form",
                    "Fill the form with corrections",
                    "Submit at enrollment center with supporting documents",
                    "Pay ₹50 for demographic update (if applicable)",
                    "Track update status online using URN",
                    "Download updated e-Aadhaar"
                ],
                documents: ["Current Aadhaar", "Proof of Change", "ID Proof"],
                website: "https://uidai.gov.in",
                free: false
            },
            {
                id: 3,
                name: "PAN Card Application",
                category: "pan",
                description: "Apply for Permanent Account Number (PAN)",
                steps: [
                    "Visit onlineservices.nsdl.com or utiitsl.com",
                    "Fill Form 49A (Indian citizens) or 49AA (foreign citizens)",
                    "Submit scanned documents (photo, signature, ID proof)",
                    "Pay application fee online (₹107 for Indian address)",
                    "Submit physical documents if applying offline",
                    "Receive PAN card by post in 15-20 days"
                ],
                documents: ["Photo", "Signature", "ID Proof", "Address Proof"],
                website: "https://www.onlineservices.nsdl.com",
                free: false
            },
            {
                id: 4,
                name: "PAN Card Correction",
                category: "pan",
                description: "Correct errors in your PAN card",
                steps: [
                    "Download correction form from NSDL/UTIITSL website",
                    "Fill form with correct details",
                    "Submit with proof of correction",
                    "Pay ₹110 for changes (except photograph)",
                    "Submit to NSDL/UTIITSL office",
                    "Track application status online"
                ],
                documents: ["Current PAN", "Proof of Correction", "ID Proof"],
                website: "https://www.onlineservices.nsdl.com",
                free: false
            },
            {
                id: 5,
                name: "Ration Card Application",
                category: "ration",
                description: "Apply for ration card for subsidized food grains",
                steps: [
                    "Visit local Food & Civil Supplies office",
                    "Collect and fill application form",
                    "Submit required family documents",
                    "Provide family income certificate",
                    "Wait for verification by officials",
                    "Collect ration card after approval"
                ],
                documents: ["Family Photos", "Address Proof", "Income Certificate", "ID Proof"],
                website: "https://nfsa.gov.in",
                free: true
            },
            {
                id: 6,
                name: "Old Age Pension",
                category: "pension",
                description: "Apply for pension for senior citizens",
                steps: [
                    "Visit local Social Welfare Department",
                    "Fill pension application form",
                    "Submit age proof (must be 60+ years)",
                    "Provide income certificate (below poverty line)",
                    "Submit bank account details",
                    "Wait for verification and approval"
                ],
                documents: ["Age Proof", "Income Certificate", "Bank Passbook", "ID Proof", "Photos"],
                website: "https://nsap.nic.in",
                free: true
            },
            {
                id: 7,
                name: "National Scholarship",
                category: "scholarship",
                description: "Apply for government scholarships for students",
                steps: [
                    "Visit scholarships.gov.in portal",
                    "Register as student with educational details",
                    "Fill scholarship application form",
                    "Upload required documents",
                    "Submit through institute verification",
                    "Track application status online"
                ],
                documents: ["Marksheet", "Income Certificate", "Caste Certificate", "Bank Details", "ID Proof"],
                website: "https://scholarships.gov.in",
                free: true
            }
        ];
    }

    setupEventListeners() {
        // Search input
        const searchInput = document.getElementById('serviceSearch');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchTerm = e.target.value.toLowerCase();
                this.filterServices();
            });
        }

        // Filter tabs
        const filterTabs = document.querySelectorAll('.filter-tab');
        filterTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                // Update active tab
                filterTabs.forEach(t => t.classList.remove('active'));
                e.target.classList.add('active');

                // Update filter
                this.currentFilter = e.target.dataset.filter;
                this.filterServices();
            });
        });
    }

    filterServices() {
        this.filteredServices = this.services.filter(service => {
            // Apply category filter
            if (this.currentFilter !== 'all' && service.category !== this.currentFilter) {
                return false;
            }

            // Apply search filter
            if (this.searchTerm) {
                const searchableText = `${service.name} ${service.description} ${service.category}`.toLowerCase();
                return searchableText.includes(this.searchTerm);
            }

            return true;
        });

        this.renderServices();
        this.toggleNoResults();
    }

    renderServices() {
        const container = document.getElementById('servicesContainer');
        if (!container) return;

        container.innerHTML = '';

        this.filteredServices.forEach(service => {
            const serviceCard = this.createServiceCard(service);
            container.appendChild(serviceCard);
        });
    }

    createServiceCard(service) {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.dataset.category = service.category;

        // Get translated text for free/paid
        const isFree = window.languageManager?.getTranslation(service.free ? 'service_free' : 'service_paid') ||
            (service.free ? 'Free' : 'Paid Service');

        card.innerHTML = `
            <div class="service-header">
                <h3>${service.name}</h3>
                <span class="service-badge">${isFree}</span>
            </div>
            <div class="service-body">
                <p class="service-description">${service.description}</p>
                
                <h4>Steps to Apply:</h4>
                <ol class="step-list">
                    ${service.steps.map((step, index) => `
                        <li>
                            <span class="step-number">${index + 1}</span>
                            <span>${step}</span>
                        </li>
                    `).join('')}
                </ol>
                
                <div class="service-details">
                    <div class="detail-item">
                        <strong>Documents Required:</strong>
                        <span>${service.documents.join(', ')}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Official Website:</strong>
                        <a href="${service.website}" target="_blank">Visit Here</a>
                    </div>
                </div>
            </div>
        `;

        return card;
    }

    toggleNoResults() {
        const noResults = document.getElementById('noResults');
        if (noResults) {
            noResults.style.display = this.filteredServices.length === 0 ? 'block' : 'none';
        }
    }

    initializeTranslations() {
        if (window.languageManager) {
            // Add translations for this module
            window.languageManager.translations.en = {
                ...window.languageManager.translations.en,
                'govt_guide_title': 'Government Services & Public Help Guide',
                'govt_guide_subtitle': 'Step-by-step guidance for essential government services in simple, easy-to-understand language',
                'search_placeholder': 'Search for services...',
                'no_results_title': 'No services found',
                'no_results_desc': 'Try searching with different keywords or browse all services',
                'important_links_title': 'Important Government Portals',
                'important_links_subtitle': 'Official websites for government services and information',
                'portal_aadhaar_title': 'Aadhaar Services',
                'portal_aadhaar_desc': 'Official UIDAI portal for Aadhaar enrollment, update, and status check',
                'portal_pan_title': 'PAN Services',
                'portal_pan_desc': 'NSDL and UTIITSL portals for PAN card application and correction',
                'portal_passport_title': 'Passport Services',
                'portal_passport_desc': 'Official passport seva portal for application and appointment booking',
                'portal_digital_title': 'Digital India',
                'portal_digital_desc': 'One-stop platform for all government services and schemes',
                'visit_portal': 'Visit Portal',
                'govt_tips_title': 'Important Tips for Government Services',
                'tip1_title': 'Always Use Official Websites',
                'tip1_desc': 'Use only government websites (ending with .gov.in or .nic.in) to avoid frauds. Never share your Aadhaar/PAN details on unofficial sites.',
                'tip2_title': 'Documents Required',
                'tip2_desc': 'Keep scanned copies of ID proof, address proof, passport photo, and birth certificate ready before applying for any service.',
                'tip3_title': 'Free vs Paid Services',
                'tip3_desc': 'Most basic government services are free. Be cautious of agents charging high fees for simple procedures you can do online for free.',
                'tip4_title': 'Track Your Application',
                'tip4_desc': 'Always note down your application/reference number and regularly check status on the official portal.',
                'service_free': 'Free',
                'service_paid': 'Paid Service'
            };

            // Hindi translations
            window.languageManager.translations.hi = {
                ...window.languageManager.translations.hi,
                'govt_guide_title': 'सरकारी सेवाएँ और सार्वजनिक सहायता मार्गदर्शन',
                'govt_guide_subtitle': 'आवश्यक सरकारी सेवाओं के लिए सरल, आसानी से समझ में आने वाली भाषा में चरण-दर-चरण मार्गदर्शन',
                'search_placeholder': 'सेवाओं की खोज करें...',
                'no_results_title': 'कोई सेवा नहीं मिली',
                'no_results_desc': 'विभिन्न कीवर्ड के साथ खोजें या सभी सेवाओं को ब्राउज़ करें',
                'important_links_title': 'महत्वपूर्ण सरकारी पोर्टल',
                'important_links_subtitle': 'सरकारी सेवाओं और जानकारी के लिए आधिकारिक वेबसाइटें',
                'portal_aadhaar_title': 'आधार सेवाएँ',
                'portal_aadhaar_desc': 'आधार नामांकन, अपडेट और स्टेटस चेक के लिए आधिकारिक यूआईडीएआई पोर्टल',
                'portal_pan_title': 'पैन सेवाएँ',
                'portal_pan_desc': 'पैन कार्ड आवेदन और सुधार के लिए एनएसडीएल और यूटीआईआईटीएसएल पोर्टल',
                'portal_passport_title': 'पासपोर्ट सेवाएँ',
                'portal_passport_desc': 'आवेदन और नियुक्ति बुकिंग के लिए आधिकारिक पासपोर्ट सेवा पोर्टल',
                'portal_digital_title': 'डिजिटल इंडिया',
                'portal_digital_desc': 'सभी सरकारी सेवाओं और योजनाओं के लिए वन-स्टॉप प्लेटफॉर्म',
                'visit_portal': 'पोर्टल पर जाएँ',
                'govt_tips_title': 'सरकारी सेवाओं के लिए महत्वपूर्ण टिप्स',
                'tip1_title': 'हमेशा आधिकारिक वेबसाइटों का उपयोग करें',
                'tip1_desc': 'धोखाधड़ी से बचने के लिए केवल सरकारी वेबसाइटों (.gov.in या .nic.in वाली) का उपयोग करें। कभी भी अपनी आधार/पैन जानकारी गैर-आधिकारिक साइटों पर साझा न करें।',
                'tip2_title': 'आवश्यक दस्तावेज',
                'tip2_desc': 'किसी भी सेवा के लिए आवेदन करने से पहले आईडी प्रूफ, एड्रेस प्रूफ, पासपोर्ट फोटो और जन्म प्रमाण पत्र की स्कैन कॉपी तैयार रखें।',
                'tip3_title': 'मुफ्त बनाम पेड सेवाएँ',
                'tip3_desc': 'अधिकांश बुनियादी सरकारी सेवाएं मुफ्त हैं। उन एजेंटों से सावधान रहें जो सरल प्रक्रियाओं के लिए उच्च शुल्क लेते हैं जिन्हें आप मुफ्त में ऑनलाइन कर सकते हैं।',
                'tip4_title': 'अपने आवेदन को ट्रैक करें',
                'tip4_desc': 'हमेशा अपना आवेदन/संदर्भ संख्या नोट करें और आधिकारिक पोर्टल पर नियमित रूप से स्थिति की जाँच करें।',
                'service_free': 'मुफ्त',
                'service_paid': 'पेड सेवा'
            };

            // Update UI if language is already set
            if (window.languageManager.currentLang) {
                window.languageManager.translatePage();
            }
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.govtServices = new GovernmentServices();
});