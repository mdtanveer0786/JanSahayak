// Emergency Help System Module
class EmergencySystem {
    constructor() {
        this.nationalNumbers = [
            {
                id: 1,
                name: "Police",
                number: "100",
                description: "Emergency police assistance",
                icon: "fas fa-shield-alt",
                color: "#3b82f6",
                type: "national"
            },
            {
                id: 2,
                name: "Ambulance",
                number: "102",
                description: "Medical emergency & ambulance",
                icon: "fas fa-ambulance",
                color: "#ef4444",
                type: "national"
            },
            {
                id: 3,
                name: "Fire Brigade",
                number: "101",
                description: "Fire emergency services",
                icon: "fas fa-fire-extinguisher",
                color: "#f59e0b",
                type: "national"
            },
            {
                id: 4,
                name: "Women Helpline",
                number: "1091",
                description: "Women safety & assistance",
                icon: "fas fa-female",
                color: "#8b5cf6",
                type: "national"
            },
            {
                id: 5,
                name: "Child Helpline",
                number: "1098",
                description: "Child protection & rescue",
                icon: "fas fa-child",
                color: "#10b981",
                type: "national"
            },
            {
                id: 6,
                name: "Disaster Management",
                number: "108",
                description: "Natural disaster emergency",
                icon: "fas fa-house-damage",
                color: "#6366f1",
                type: "national"
            }
        ];

        this.stateNumbers = {
            delhi: [
                { name: "Delhi Police Control", number: "011-23490290", description: "Delhi police control room" },
                { name: "Delhi Ambulance", number: "102", description: "Medical emergency in Delhi" },
                { name: "Delhi Women Helpline", number: "011-23379181", description: "Women safety in Delhi" },
                { name: "Senior Citizen Helpline", number: "1291", description: "Elderly assistance in Delhi" }
            ],
            maharashtra: [
                { name: "Mumbai Police", number: "022-22620111", description: "Mumbai police emergency" },
                { name: "Mumbai Ambulance", number: "102", description: "Medical emergency in Mumbai" },
                { name: "Mumbai Fire Brigade", number: "101", description: "Fire services in Mumbai" },
                { name: "Tourist Helpline", number: "1363", description: "Tourist assistance in Maharashtra" }
            ],
            up: [
                { name: "UP Police Control", number: "112", description: "Uttar Pradesh police emergency" },
                { name: "Lucknow Police", number: "0522-2239220", description: "Lucknow police control" },
                { name: "UP Ambulance", number: "102", description: "Medical emergency in UP" },
                { name: "UP Fire Services", number: "101", description: "Fire services in UP" }
            ],
            karnataka: [
                { name: "Bengaluru Police", number: "100", description: "Bengaluru police emergency" },
                { name: "Bengaluru Ambulance", number: "102", description: "Medical emergency in Bengaluru" },
                { name: "Tourist Helpline", number: "1363", description: "Tourist assistance in Karnataka" },
                { name: "Cyber Crime", number: "155620", description: "Cyber crime complaints" }
            ],
            tamilnadu: [
                { name: "Chennai Police", number: "100", description: "Chennai police emergency" },
                { name: "Chennai Ambulance", number: "102", description: "Medical emergency in Chennai" },
                { name: "Tourist Police", number: "044-28460111", description: "Tourist police assistance" },
                { name: "Coastal Security", number: "1093", description: "Coastal security helpline" }
            ]
        };

        this.specialHelplines = [
            {
                name: "Mental Health",
                number: "1800-599-0019",
                description: "KIRAN mental health rehabilitation",
                icon: "fas fa-brain",
                category: "health"
            },
            {
                name: "Cyber Crime",
                number: "1930",
                description: "National cyber crime reporting",
                icon: "fas fa-shield-alt",
                category: "cyber"
            },
            {
                name: "Railway Enquiry",
                number: "139",
                description: "Indian railway inquiries",
                icon: "fas fa-train",
                category: "transport"
            },
            {
                name: "Anti Corruption",
                number: "1064",
                description: "Vigilance anti-corruption",
                icon: "fas fa-gavel",
                category: "legal"
            },
            {
                name: "Senior Citizens",
                number: "14567",
                description: "Elderly care & assistance",
                icon: "fas fa-user-friends",
                category: "social"
            },
            {
                name: "Disaster SMS",
                number: "1070",
                description: "Disaster management SMS service",
                icon: "fas fa-sms",
                category: "disaster"
            }
        ];

        this.initialize();
    }

    initialize() {
        this.renderNationalNumbers();
        this.renderSpecialHelplines();
        this.setupEventListeners();
        this.initializeTranslations();
    }

    renderNationalNumbers() {
        const container = document.getElementById('nationalNumbers');
        if (!container) return;

        container.innerHTML = this.nationalNumbers.map(number => `
            <div class="emergency-card">
                <div class="emergency-icon" style="background: linear-gradient(135deg, ${number.color}, ${this.darkenColor(number.color, 20)});">
                    <i class="${number.icon}"></i>
                </div>
                <h3>${number.name}</h3>
                <div class="emergency-number">
                    <a href="tel:${number.number}">${number.number}</a>
                </div>
                <p>${number.description}</p>
                <a href="tel:${number.number}" class="emergency-btn">
                    <i class="fas fa-phone"></i>
                    Call Now
                </a>
            </div>
        `).join('');
    }

    renderStateNumbers(state) {
        const container = document.getElementById('stateNumbers');
        if (!container || !this.stateNumbers[state]) return;

        const numbers = this.stateNumbers[state];

        container.innerHTML = numbers.map(number => `
            <div class="emergency-card">
                <div class="emergency-icon">
                    <i class="fas fa-map-marker-alt"></i>
                </div>
                <h3>${number.name}</h3>
                <div class="emergency-number">
                    <a href="tel:${number.number}">${number.number}</a>
                </div>
                <p>${number.description}</p>
                <a href="tel:${number.number}" class="emergency-btn">
                    <i class="fas fa-phone"></i>
                    Call Now
                </a>
            </div>
        `).join('');
    }

    renderSpecialHelplines() {
        const container = document.getElementById('specialHelplines');
        if (!container) return;

        container.innerHTML = this.specialHelplines.map(helpline => `
            <div class="emergency-card">
                <div class="emergency-icon">
                    <i class="${helpline.icon}"></i>
                </div>
                <h3>${helpline.name}</h3>
                <div class="emergency-number">
                    <a href="tel:${helpline.number}">${helpline.number}</a>
                </div>
                <p>${helpline.description}</p>
                <a href="tel:${helpline.number}" class="emergency-btn">
                    <i class="fas fa-phone"></i>
                    Call Now
                </a>
            </div>
        `).join('');
    }

    setupEventListeners() {
        // State selector
        const stateSelect = document.getElementById('stateSelect');
        if (stateSelect) {
            stateSelect.addEventListener('change', (e) => {
                const selectedState = e.target.value;
                if (selectedState) {
                    this.renderStateNumbers(selectedState);
                } else {
                    const container = document.getElementById('stateNumbers');
                    if (container) {
                        container.innerHTML = `
                            <div class="no-state-selected" data-i18n="select_state_prompt">
                                Select a state from the dropdown above to view state-specific emergency numbers
                            </div>
                        `;
                    }
                }
            });
        }

        // Location permission
        const locationBtn = document.getElementById('locationBtn');
        if (locationBtn) {
            locationBtn.addEventListener('click', () => this.getUserLocation());
        }
    }

    getUserLocation() {
        const locationInfo = document.getElementById('locationInfo');

        if (!navigator.geolocation) {
            locationInfo.innerHTML = `
                <div style="color: #dc2626;">
                    <i class="fas fa-exclamation-circle"></i>
                    <span data-i18n="location_not_supported">Geolocation is not supported by your browser</span>
                </div>
            `;
            locationInfo.style.display = 'block';
            return;
        }

        locationInfo.innerHTML = `
            <div style="color: #059669;">
                <i class="fas fa-spinner fa-spin"></i>
                <span data-i18n="location_loading">Getting your location...</span>
            </div>
        `;
        locationInfo.style.display = 'block';

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude;
                const lng = position.coords.longitude;

                // In a real application, you would use these coordinates to find nearest services
                // For this demo, we'll just show the coordinates
                locationInfo.innerHTML = `
                    <div style="color: #059669;">
                        <i class="fas fa-check-circle"></i>
                        <span data-i18n="location_success">Location detected successfully!</span>
                    </div>
                    <div style="margin-top: 0.5rem; font-size: 0.875rem;">
                        <strong data-i18n="location_coords">Coordinates:</strong> 
                        ${lat.toFixed(6)}, ${lng.toFixed(6)}
                    </div>
                    <div style="margin-top: 0.5rem; font-size: 0.875rem;" data-i18n="location_note">
                        Note: In a full implementation, this would show nearest police stations, hospitals, and fire stations.
                    </div>
                `;

                // Update UI with nearby services (simulated)
                this.showNearbyServices(lat, lng);
            },
            (error) => {
                let errorMessage = '';
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = 'location_denied';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = 'location_unavailable';
                        break;
                    case error.TIMEOUT:
                        errorMessage = 'location_timeout';
                        break;
                    default:
                        errorMessage = 'location_error';
                }

                locationInfo.innerHTML = `
                    <div style="color: #dc2626;">
                        <i class="fas fa-exclamation-circle"></i>
                        <span data-i18n="${errorMessage}">Unable to get your location. Please ensure location services are enabled.</span>
                    </div>
                `;
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    }

    showNearbyServices(lat, lng) {
        // Simulated nearby services data
        const nearbyServices = [
            { name: "Police Station", distance: "1.2 km", address: "Main Road, Sector 5" },
            { name: "Government Hospital", distance: "2.5 km", address: "Civil Lines, Near Clock Tower" },
            { name: "Fire Station", distance: "3.1 km", address: "Industrial Area, Phase 2" }
        ];

        const locationInfo = document.getElementById('locationInfo');
        const servicesHTML = nearbyServices.map(service => `
            <div style="margin-top: 0.75rem; padding: 0.75rem; background: #f0f9ff; border-radius: var(--radius-sm);">
                <strong>${service.name}</strong> (${service.distance})<br>
                <small>${service.address}</small>
            </div>
        `).join('');

        locationInfo.innerHTML += `
            <div style="margin-top: 1rem;">
                <strong data-i18n="nearby_services">Nearest Emergency Services:</strong>
                ${servicesHTML}
            </div>
        `;
    }

    darkenColor(color, percent) {
        // Simple color darkening function
        const num = parseInt(color.replace("#", ""), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) - amt;
        const G = (num >> 8 & 0x00FF) - amt;
        const B = (num & 0x0000FF) - amt;

        return "#" + (
            0x1000000 +
            (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
            (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
            (B < 255 ? B < 1 ? 0 : B : 255)
        ).toString(16).slice(1);
    }

    initializeTranslations() {
        if (window.languageManager) {
            // Add translations for emergency module
            window.languageManager.translations.en = {
                ...window.languageManager.translations.en,
                // Emergency Module
                'emergency_title': 'Emergency Help & Helpline Numbers',
                'emergency_subtitle': 'One-click access to emergency services across India. Call immediately in case of emergency.',
                'emergency_warning_title': '⚠️ Emergency Warning',
                'emergency_warning_text': 'Use these numbers only for genuine emergencies. Misuse of emergency services is punishable by law.',
                'national_emergency_title': 'National Emergency Numbers',
                'national_emergency_subtitle': 'Available 24/7 across all states and union territories',
                'state_emergency_title': 'State-wise Emergency Services',
                'state_emergency_subtitle': 'Select your state for local emergency contacts',
                'select_state': 'Select your state/UT',
                'select_state_prompt': 'Select a state from the dropdown above to view state-specific emergency numbers',
                'location_title': 'Find Nearest Emergency Services',
                'location_desc': 'Allow location access to find the nearest police station, hospital, or fire station. (Optional)',
                'location_btn': 'Share My Location',
                'location_privacy': 'Your location data is processed only in your browser and never stored or sent to any server.',
                'emergency_tips_title': 'Emergency Safety Tips',
                'emergency_tips_subtitle': 'Important things to remember during emergencies',
                'tip1_title': 'Stay Calm',
                'tip1_desc': 'Take deep breaths and stay calm. Panic can worsen the situation.',
                'tip2_title': 'Clear Information',
                'tip2_desc': 'Provide clear location, nature of emergency, and number of people involved.',
                'tip3_title': 'Landmark',
                'tip3_desc': 'Mention nearby landmarks to help emergency services locate you quickly.',
                'tip4_title': 'Stay on Call',
                'tip4_desc': 'Don\'t hang up until the operator tells you to. Follow their instructions.',
                'tip5_title': 'First Aid',
                'tip5_desc': 'Provide basic first aid if trained, but don\'t move injured people unnecessarily.',
                'tip6_title': 'Clear Path',
                'tip6_desc': 'Clear the way for emergency vehicles. Keep roads and entrances accessible.',
                'special_helplines_title': 'Specialized Helplines',
                'special_helplines_subtitle': 'Dedicated helplines for specific needs',
                'legal_disclaimer_title': 'Legal Disclaimer',
                'legal_disclaimer_text': 'JanSahayak provides emergency contact information for informational purposes only. In case of actual emergency, please call the appropriate emergency number directly. This platform is not responsible for emergency response times or service quality.',
                'location_not_supported': 'Geolocation is not supported by your browser',
                'location_loading': 'Getting your location...',
                'location_success': 'Location detected successfully!',
                'location_coords': 'Coordinates:',
                'location_note': 'Note: In a full implementation, this would show nearest police stations, hospitals, and fire stations.',
                'location_denied': 'Location access was denied. Please enable location services in your browser settings.',
                'location_unavailable': 'Location information is unavailable.',
                'location_timeout': 'Location request timed out. Please try again.',
                'location_error': 'An unknown error occurred while getting your location.',
                'nearby_services': 'Nearest Emergency Services:'
            };

            // Hindi translations
            window.languageManager.translations.hi = {
                ...window.languageManager.translations.hi,
                // Emergency Module Hindi
                'emergency_title': 'आपातकालीन सहायता और हेल्पलाइन नंबर',
                'emergency_subtitle': 'पूरे भारत में आपातकालीन सेवाओं तक एक क्लिक में पहुंच। आपात स्थिति में तुरंत कॉल करें।',
                'emergency_warning_title': '⚠️ आपातकालीन चेतावनी',
                'emergency_warning_text': 'इन नंबरों का उपयोग केवल वास्तविक आपात स्थितियों के लिए करें। आपातकालीन सेवाओं का दुरुपयोग कानूनन दंडनीय है।',
                'national_emergency_title': 'राष्ट्रीय आपातकालीन नंबर',
                'national_emergency_subtitle': 'सभी राज्यों और केंद्र शासित प्रदेशों में 24/7 उपलब्ध',
                'state_emergency_title': 'राज्य-वार आपातकालीन सेवाएं',
                'state_emergency_subtitle': 'स्थानीय आपातकालीन संपर्कों के लिए अपना राज्य चुनें',
                'select_state': 'अपना राज्य/केंद्र शासित प्रदेश चुनें',
                'select_state_prompt': 'राज्य-विशिष्ट आपातकालीन नंबर देखने के लिए ऊपर दिए गए ड्रॉपडाउन से एक राज्य चुनें',
                'location_title': 'निकटतम आपातकालीन सेवाएं खोजें',
                'location_desc': 'निकटतम पुलिस स्टेशन, अस्पताल या फायर स्टेशन खोजने के लिए स्थान पहुंच की अनुमति दें। (वैकल्पिक)',
                'location_btn': 'मेरा स्थान साझा करें',
                'location_privacy': 'आपका स्थान डेटा केवल आपके ब्राउज़र में संसाधित होता है और कभी भी किसी सर्वर पर संग्रहीत या भेजा नहीं जाता है।',
                'emergency_tips_title': 'आपातकालीन सुरक्षा युक्तियाँ',
                'emergency_tips_subtitle': 'आपात स्थिति के दौरान याद रखने वाली महत्वपूर्ण बातें',
                'tip1_title': 'शांत रहें',
                'tip1_desc': 'गहरी सांस लें और शांत रहें। घबराहट स्थिति को बदतर बना सकती है।',
                'tip2_title': 'स्पष्ट जानकारी',
                'tip2_desc': 'स्पष्ट स्थान, आपातकाल की प्रकृति और शामिल लोगों की संख्या प्रदान करें।',
                'tip3_title': 'लैंडमार्क',
                'tip3_desc': 'आपातकालीन सेवाओं को आपको जल्दी से ढूंढने में मदद करने के लिए आस-पास के लैंडमार्क का उल्लेख करें।',
                'tip4_title': 'कॉल पर बने रहें',
                'tip4_desc': 'ऑपरेटर द्वारा बताए जाने तक कॉल न छोड़ें। उनके निर्देशों का पालन करें।',
                'tip5_title': 'प्राथमिक चिकित्सा',
                'tip5_desc': 'यदि प्रशिक्षित हैं तो बुनियादी प्राथमिक चिकित्सा प्रदान करें, लेकिन घायल लोगों को अनावश्यक रूप से न हिलाएं।',
                'tip6_title': 'रास्ता साफ रखें',
                'tip6_desc': 'आपातकालीन वाहनों के लिए रास्ता साफ रखें। सड़कों और प्रवेश द्वारों को सुलभ रखें।',
                'special_helplines_title': 'विशेष हेल्पलाइन',
                'special_helplines_subtitle': 'विशिष्ट आवश्यकताओं के लिए समर्पित हेल्पलाइन',
                'legal_disclaimer_title': 'कानूनी अस्वीकरण',
                'legal_disclaimer_text': 'जनसहायक केवल सूचनात्मक उद्देश्यों के लिए आपातकालीन संपर्क जानकारी प्रदान करता है। वास्तविक आपात स्थिति में, कृपया सीधे उचित आपातकालीन नंबर पर कॉल करें। यह प्लेटफ़ॉर्म आपातकालीन प्रतिक्रिया समय या सेवा गुणवत्ता के लिए ज़िम्मेदार नहीं है।',
                'location_not_supported': 'आपके ब्राउज़र द्वारा जियोलोकेशन समर्थित नहीं है',
                'location_loading': 'आपका स्थान प्राप्त किया जा रहा है...',
                'location_success': 'स्थान सफलतापूर्वक पहचाना गया!',
                'location_coords': 'निर्देशांक:',
                'location_note': 'नोट: एक पूर्ण कार्यान्वयन में, यह निकटतम पुलिस स्टेशन, अस्पताल और फायर स्टेशन दिखाएगा।',
                'location_denied': 'स्थान पहुंच अस्वीकार कर दी गई थी। कृपया अपनी ब्राउज़र सेटिंग्स में स्थान सेवाएं सक्षम करें।',
                'location_unavailable': 'स्थान जानकारी उपलब्ध नहीं है।',
                'location_timeout': 'स्थान अनुरोध समय समाप्त हो गया। कृपया पुनः प्रयास करें।',
                'location_error': 'आपका स्थान प्राप्त करते समय एक अज्ञात त्रुटि हुई।',
                'nearby_services': 'निकटतम आपातकालीन सेवाएं:'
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
    window.emergencySystem = new EmergencySystem();
});