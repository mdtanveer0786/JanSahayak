// Jobs & Skills Module
class JobsSkills {
    constructor() {
        this.checklistItems = [];
        this.selectedItems = new Set();
        this.skillsResources = [];
        this.fresherGuidance = [];
        this.resumeTools = [];

        this.initialize();
    }

    initialize() {
        this.loadChecklistItems();
        this.loadSkillsResources();
        this.loadFresherGuidance();
        this.loadResumeTools();
        this.renderChecklist();
        this.renderSkillsResources();
        this.renderFresherGuidance();
        this.renderResumeTools();
        this.setupEventListeners();
        this.initializeTranslations();
    }

    loadChecklistItems() {
        this.checklistItems = [
            {
                id: 1,
                question: "The job asks for registration/processing fees",
                description: "Legitimate companies never ask for money before employment",
                risk: "suspicious",
                weight: 3
            },
            {
                id: 2,
                question: "Interview conducted only on Telegram/WhatsApp",
                description: "Professional companies use proper communication channels",
                risk: "suspicious",
                weight: 2
            },
            {
                id: 3,
                question: "No official company website or social media presence",
                description: "Verify company details through official channels",
                risk: "warning",
                weight: 2
            },
            {
                id: 4,
                question: "Salary offered is unusually high for the role",
                description: "If it seems too good to be true, it probably is",
                risk: "warning",
                weight: 2
            },
            {
                id: 5,
                question: "Asks for personal documents before offer letter",
                description: "Only share documents after verifying company legitimacy",
                risk: "suspicious",
                weight: 3
            },
            {
                id: 6,
                question: "Poor grammar/spelling in job description",
                description: "Professional companies maintain quality in communication",
                risk: "warning",
                weight: 1
            },
            {
                id: 7,
                question: "Pressure to accept offer immediately",
                description: "Legitimate companies give reasonable decision time",
                risk: "suspicious",
                weight: 2
            },
            {
                id: 8,
                question: "No clear job description or responsibilities",
                description: "Professional offers include detailed role information",
                risk: "warning",
                weight: 1
            },
            {
                id: 9,
                question: "Company has verified online presence",
                description: "Check LinkedIn, Glassdoor, and company reviews",
                risk: "safe",
                weight: -2
            },
            {
                id: 10,
                question: "Clear interview process with HR team",
                description: "Professional hiring processes involve multiple rounds",
                risk: "safe",
                weight: -1
            }
        ];
    }

    loadSkillsResources() {
        this.skillsResources = [
            {
                id: 1,
                title: "Web Development",
                description: "Learn HTML, CSS, JavaScript and build websites",
                icon: "fas fa-code",
                resources: [
                    { name: "freeCodeCamp", url: "https://freecodecamp.org", free: true },
                    { name: "Codecademy (Free)", url: "https://codecademy.com", free: true },
                    { name: "YouTube: Traversy Media", url: "https://youtube.com/c/TraversyMedia", free: true },
                    { name: "W3Schools", url: "https://w3schools.com", free: true }
                ]
            },
            {
                id: 2,
                title: "Digital Marketing",
                description: "Learn SEO, social media, and online advertising",
                icon: "fas fa-bullhorn",
                resources: [
                    { name: "Google Digital Garage", url: "https://learndigital.withgoogle.com", free: true },
                    { name: "HubSpot Academy", url: "https://academy.hubspot.com", free: true },
                    { name: "Facebook Blueprint", url: "https://facebook.com/blueprint", free: true },
                    { name: "Coursera: SEO Specialization", url: "https://coursera.org", free: true }
                ]
            },
            {
                id: 3,
                title: "Data Science",
                description: "Learn Python, statistics, and data analysis",
                icon: "fas fa-chart-line",
                resources: [
                    { name: "Kaggle Learn", url: "https://kaggle.com/learn", free: true },
                    { name: "DataCamp (Free Courses)", url: "https://datacamp.com", free: true },
                    { name: "IBM Data Science (Coursera)", url: "https://coursera.org", free: true },
                    { name: "Python.org Tutorials", url: "https://python.org", free: true }
                ]
            },
            {
                id: 4,
                title: "Graphic Design",
                description: "Learn Photoshop, Illustrator, and design principles",
                icon: "fas fa-palette",
                resources: [
                    { name: "Canva Design School", url: "https://designschool.canva.com", free: true },
                    { name: "Adobe Tutorials", url: "https://helpx.adobe.com", free: true },
                    { name: "YouTube: Photoshop Tutorials", url: "https://youtube.com", free: true },
                    { name: "Behance Learning", url: "https://behance.net", free: true }
                ]
            },
            {
                id: 5,
                title: "Content Writing",
                description: "Learn copywriting, blogging, and content creation",
                icon: "fas fa-pen-fancy",
                resources: [
                    { name: "Grammarly Handbook", url: "https://grammarly.com/blog", free: true },
                    { name: "HubSpot Blogging Course", url: "https://academy.hubspot.com", free: true },
                    { name: "Coursera: Writing Specialization", url: "https://coursera.org", free: true },
                    { name: "Google's Writing Guide", url: "https://developers.google.com", free: true }
                ]
            },
            {
                id: 6,
                title: "Mobile App Development",
                description: "Learn Android, iOS, or cross-platform development",
                icon: "fas fa-mobile-alt",
                resources: [
                    { name: "Android Developers", url: "https://developer.android.com", free: true },
                    { name: "Flutter Docs", url: "https://flutter.dev", free: true },
                    { name: "React Native", url: "https://reactnative.dev", free: true },
                    { name: "Apple Developer", url: "https://developer.apple.com", free: true }
                ]
            }
        ];
    }

    loadFresherGuidance() {
        this.fresherGuidance = [
            {
                id: 1,
                title: "Resume Building",
                icon: "fas fa-file-alt",
                tips: [
                    "Keep resume to 1 page for freshers",
                    "Use action verbs: Managed, Created, Improved",
                    "Include relevant projects and internships",
                    "Customize for each job application",
                    "Proofread multiple times for errors"
                ]
            },
            {
                id: 2,
                title: "Interview Preparation",
                icon: "fas fa-comments",
                tips: [
                    "Research company and role thoroughly",
                    "Prepare STAR method answers",
                    "Practice common interview questions",
                    "Prepare questions to ask interviewer",
                    "Dress professionally for interviews"
                ]
            },
            {
                id: 3,
                title: "Work From Home Tips",
                icon: "fas fa-laptop-house",
                tips: [
                    "Set up dedicated workspace",
                    "Maintain regular working hours",
                    "Use communication tools effectively",
                    "Take regular breaks (Pomodoro technique)",
                    "Document work and maintain transparency"
                ]
            }
        ];
    }

    loadResumeTools() {
        this.resumeTools = [
            {
                id: 1,
                title: "Canva Resume Builder",
                description: "Create visually appealing resumes with templates",
                icon: "fas fa-paint-brush",
                url: "https://canva.com",
                free: true,
                features: ["Templates", "Custom Design", "Easy Export"]
            },
            {
                id: 2,
                title: "Novorésumé",
                description: "Professional resume builder with ATS compatibility",
                icon: "fas fa-file-contract",
                url: "https://novoresume.com",
                free: true,
                features: ["ATS Friendly", "Templates", "Cover Letters"]
            },
            {
                id: 3,
                title: "Google Docs Templates",
                description: "Free resume templates in Google Docs",
                icon: "fas fa-file-word",
                url: "https://docs.google.com",
                free: true,
                features: ["Free", "Collaborative", "Easy to Use"]
            },
            {
                id: 4,
                title: "CV Maker",
                description: "Simple resume builder with Indian formats",
                icon: "fas fa-user-tie",
                url: "https://cvmkr.com",
                free: true,
                features: ["Indian Format", "Multiple Languages", "Quick Build"]
            }
        ];
    }

    renderChecklist() {
        const container = document.getElementById('jobChecklist');
        if (!container) return;

        container.innerHTML = this.checklistItems.map(item => `
            <div class="checklist-item ${item.risk}" data-id="${item.id}">
                <div class="checklist-checkbox">
                    <input type="checkbox" id="check-${item.id}" value="${item.id}">
                </div>
                <div class="checklist-label">
                    <h4>${item.question}</h4>
                    <p>${item.description}</p>
                </div>
            </div>
        `).join('');

        this.attachChecklistEvents();
    }

    attachChecklistEvents() {
        const checkboxes = document.querySelectorAll('#jobChecklist input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', (e) => {
                const itemId = parseInt(e.target.value);
                const item = this.checklistItems.find(i => i.id === itemId);
                const checklistItem = e.target.closest('.checklist-item');

                if (e.target.checked) {
                    this.selectedItems.add(itemId);
                    checklistItem.classList.add('selected');
                } else {
                    this.selectedItems.delete(itemId);
                    checklistItem.classList.remove('selected');
                }

                this.updateRiskAssessment();
            });
        });

        // Reset button
        const resetBtn = document.getElementById('resetChecklist');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetChecklist());
        }
    }

    updateRiskAssessment() {
        let totalWeight = 0;
        let riskLevel = 'low';
        let riskTitle = 'result_safe';
        let riskDescription = 'result_safe_desc';

        // Calculate total weight
        this.checklistItems.forEach(item => {
            if (this.selectedItems.has(item.id)) {
                totalWeight += item.weight;
            }
        });

        // Determine risk level
        if (totalWeight >= 5) {
            riskLevel = 'high';
            riskTitle = 'result_high';
            riskDescription = 'result_high_desc';
        } else if (totalWeight >= 2) {
            riskLevel = 'medium';
            riskTitle = 'result_medium';
            riskDescription = 'result_medium_desc';
        }

        // Update UI
        this.updateRiskDisplay(riskLevel, riskTitle, riskDescription);
    }

    updateRiskDisplay(riskLevel, titleKey, descriptionKey) {
        const riskBadge = document.getElementById('riskBadge');
        const resultTitle = document.getElementById('resultTitle');
        const resultDescription = document.getElementById('resultDescription');

        if (!riskBadge || !resultTitle || !resultDescription) return;

        // Update badge
        riskBadge.className = `risk-badge ${riskLevel}`;

        // Update text with translations if available
        if (window.languageManager) {
            const title = window.languageManager.getTranslation(titleKey) || titleKey;
            const description = window.languageManager.getTranslation(descriptionKey) || descriptionKey;

            resultTitle.textContent = title;
            resultDescription.textContent = description;

            // Update badge text
            const badgeText = window.languageManager.getTranslation(`risk_${riskLevel}`) || riskLevel.toUpperCase();
            riskBadge.innerHTML = `<i class="fas fa-${riskLevel === 'low' ? 'check' : riskLevel === 'medium' ? 'exclamation' : 'times'}-circle"></i> <span>${badgeText}</span>`;
        }
    }

    resetChecklist() {
        this.selectedItems.clear();

        // Uncheck all checkboxes
        const checkboxes = document.querySelectorAll('#jobChecklist input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
            checkbox.closest('.checklist-item').classList.remove('selected');
        });

        // Reset to low risk
        this.updateRiskDisplay('low', 'result_safe', 'result_safe_desc');
    }

    renderSkillsResources() {
        const container = document.getElementById('skillsResources');
        if (!container) return;

        container.innerHTML = this.skillsResources.map(skill => `
            <div class="skill-card">
                <div class="skill-icon">
                    <i class="${skill.icon}"></i>
                </div>
                <h3>${skill.title}</h3>
                <p>${skill.description}</p>
                <ul class="resource-list">
                    ${skill.resources.map(resource => `
                        <li class="resource-item">
                            <a href="${resource.url}" target="_blank" class="resource-link">${resource.name}</a>
                            ${resource.free ? '<span class="free-badge">FREE</span>' : ''}
                        </li>
                    `).join('')}
                </ul>
            </div>
        `).join('');
    }

    renderFresherGuidance() {
        const container = document.getElementById('fresherGuidance');
        if (!container) return;

        container.innerHTML = this.fresherGuidance.map(guide => `
            <div class="guidance-card">
                <h3><i class="${guide.icon}"></i> ${guide.title}</h3>
                <ul>
                    ${guide.tips.map(tip => `
                        <li><i class="fas fa-check"></i> ${tip}</li>
                    `).join('')}
                </ul>
            </div>
        `).join('');
    }

    renderResumeTools() {
        const container = document.getElementById('resumeTools');
        if (!container) return;

        container.innerHTML = this.resumeTools.map(tool => `
            <div class="skill-card">
                <div class="skill-icon">
                    <i class="${tool.icon}"></i>
                </div>
                <h3>${tool.title}</h3>
                <p>${tool.description}</p>
                <div style="margin-top: 1rem;">
                    ${tool.features.map(feature => `
                        <span style="display: inline-block; background: var(--bg-light); padding: 0.25rem 0.5rem; border-radius: var(--radius-sm); margin: 0.25rem; font-size: 0.75rem;">${feature}</span>
                    `).join('')}
                </div>
                <a href="${tool.url}" target="_blank" class="btn btn-outline" style="margin-top: 1rem; width: 100%; text-align: center; justify-content: center;">
                    <i class="fas fa-external-link-alt"></i>
                    Visit Website
                </a>
            </div>
        `).join('');
    }

    setupEventListeners() {
        // Any additional event listeners can be added here
    }

    initializeTranslations() {
        if (window.languageManager) {
            // Add translations for jobs module
            window.languageManager.translations.en = {
                ...window.languageManager.translations.en,
                // Jobs Module
                'jobs_title': 'Jobs, Skills & Career Guidance',
                'jobs_subtitle': 'Avoid job scams, develop skills, and find legitimate opportunities for career growth',
                'checker_title': 'Fake Job Offer Checker',
                'checker_subtitle': 'Check these red flags to identify potential job scams',
                'risk_low': 'Low Risk',
                'risk_medium': 'Medium Risk',
                'risk_high': 'High Risk',
                'result_safe': 'This job offer appears legitimate',
                'result_safe_desc': 'Based on your selections, this job offer doesn\'t show obvious red flags. However, always verify the company and never share sensitive information.',
                'result_medium': 'Exercise Caution',
                'result_medium_desc': 'This job offer shows some warning signs. Verify the company thoroughly through multiple sources before proceeding.',
                'result_high': 'High Risk - Likely Scam',
                'result_high_desc': 'Multiple red flags detected. This is likely a job scam. Do not share personal information or pay any money.',
                'reset_btn': 'Reset Checklist',
                'skills_title': 'Free Skill Development Resources',
                'skills_subtitle': 'Learn new skills for free from trusted platforms',
                'fresher_title': 'Fresher & Work From Home Guidance',
                'fresher_subtitle': 'Essential tips for starting your career or working remotely',
                'sidebar_scam_title': 'Common Job Scams',
                'scam1': 'Registration/Processing Fees',
                'scam2': 'Upfront Security Deposit',
                'scam3': 'Telegram/WhatsApp Only Interviews',
                'scam4': '"Too Good To Be True" Offers',
                'scam5': 'Personal Documents Before Offer Letter',
                'sidebar_govt_title': 'Government Portals',
                'sidebar_tips_title': 'Interview Tips',
                'tip1': 'Research the company thoroughly',
                'tip2': 'Prepare your own questions',
                'tip3': 'Follow up after interview',
                'tip4': 'Never pay for job offers',
                'resume_title': 'Free Resume Building Tools',
                'resume_subtitle': 'Create professional resumes with these free resources',
                'jobs_disclaimer_title': 'Important Notice',
                'jobs_disclaimer_text': 'JanSahayak provides information for awareness and guidance only. We do not guarantee job placements. Always verify company details independently and never share bank details or pay money for job offers.'
            };

            // Hindi translations
            window.languageManager.translations.hi = {
                ...window.languageManager.translations.hi,
                // Jobs Module Hindi
                'jobs_title': 'नौकरियाँ, कौशल और करियर मार्गदर्शन',
                'jobs_subtitle': 'नौकरी घोटालों से बचें, कौशल विकसित करें और करियर विकास के लिए वैध अवसर खोजें',
                'checker_title': 'फेक जॉब ऑफर चेकर',
                'checker_subtitle': 'संभावित नौकरी घोटालों की पहचान करने के लिए इन लाल झंडों की जाँच करें',
                'risk_low': 'कम जोखिम',
                'risk_medium': 'मध्यम जोखिम',
                'risk_high': 'उच्च जोखिम',
                'result_safe': 'यह नौकरी का प्रस्ताव वैध प्रतीत होता है',
                'result_safe_desc': 'आपके चयन के आधार पर, यह नौकरी प्रस्ताव स्पष्ट लाल झंडे नहीं दिखाता है। हालाँकि, कंपनी की हमेशा पुष्टि करें और संवेदनशील जानकारी कभी साझा न करें।',
                'result_medium': 'सावधानी बरतें',
                'result_medium_desc': 'यह नौकरी प्रस्ताव कुछ चेतावनी संकेत दिखाता है। आगे बढ़ने से पहले कई स्रोतों के माध्यम से कंपनी की अच्छी तरह से पुष्टि करें।',
                'result_high': 'उच्च जोखिम - संभावित घोटाला',
                'result_high_desc': 'कई लाल झंडे पाए गए। यह संभवतः एक नौकरी घोटाला है। व्यक्तिगत जानकारी साझा न करें या कोई पैसा न दें।',
                'reset_btn': 'चेकलिस्ट रीसेट करें',
                'skills_title': 'मुफ्त कौशल विकास संसाधन',
                'skills_subtitle': 'विश्वसनीय प्लेटफार्मों से निशुल्क नए कौशल सीखें',
                'fresher_title': 'फ्रेशर और वर्क फ्रॉम होम मार्गदर्शन',
                'fresher_subtitle': 'अपना करियर शुरू करने या दूरस्थ रूप से काम करने के लिए आवश्यक युक्तियाँ',
                'sidebar_scam_title': 'सामान्य नौकरी घोटाले',
                'scam1': 'पंजीकरण/प्रसंस्करण शुल्क',
                'scam2': 'अग्रिम सुरक्षा जमा',
                'scam3': 'केवल टेलीग्राम/व्हाट्सएप इंटरव्यू',
                'scam4': '"बहुत अच्छा सच नहीं लगता" ऑफर',
                'scam5': 'ऑफर लेटर से पहले व्यक्तिगत दस्तावेज',
                'sidebar_govt_title': 'सरकारी पोर्टल',
                'sidebar_tips_title': 'इंटरव्यू टिप्स',
                'tip1': 'कंपनी की अच्छी तरह से शोध करें',
                'tip2': 'अपने स्वयं के प्रश्न तैयार करें',
                'tip3': 'इंटरव्यू के बाद फॉलो अप करें',
                'tip4': 'नौकरी के प्रस्तावों के लिए कभी भुगतान न करें',
                'resume_title': 'मुफ्त रिज्यूमे बिल्डिंग टूल्स',
                'resume_subtitle': 'इन मुफ्त संसाधनों के साथ पेशेवर रिज्यूमे बनाएं',
                'jobs_disclaimer_title': 'महत्वपूर्ण सूचना',
                'jobs_disclaimer_text': 'जनसहायक केवल जागरूकता और मार्गदर्शन के लिए जानकारी प्रदान करता है। हम नौकरी प्लेसमेंट की गारंटी नहीं देते हैं। हमेशा कंपनी के विवरणों को स्वतंत्र रूप से सत्यापित करें और नौकरी के प्रस्तावों के लिए कभी भी बैंक विवरण साझा न करें या पैसे न दें।'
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
    window.jobsSkills = new JobsSkills();
});