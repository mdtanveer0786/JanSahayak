// Fake Profile Checker Module
class FakeProfileChecker {
    constructor() {
        this.scamKeywords = [
            'urgent', 'emergency', 'loan', 'investment', 'bitcoin', 'crypto',
            'lottery', 'winner', 'prize', 'inheritance', 'transfer', 'fee',
            'payment', 'bank', 'account', 'password', 'verify', 'confirm',
            'offer', 'limited', 'free', 'gift', 'bonus', 'click', 'link',
            'claim', 'subscribe', 'register', 'deposit', 'trust', 'help',
            'dear', 'sir', 'madam', 'kindly', 'immediately', 'ASAP',
            'whatsapp', 'telegram', 'contact', 'send', 'receive', 'money',
            'profit', 'return', 'guaranteed', 'risk-free', 'secret', 'hidden'
        ];

        this.suspiciousDomains = [
            'bit.ly', 'tinyurl', 'shorturl', 'ow.ly', 'is.gd', 'buff.ly',
            'adf.ly', 'shorte.st', 'bc.vc', 'goo.gl', 't.co', 'fb.me',
            'wa.me', 't.me', 'telegram.me'
        ];

        this.initialize();
    }

    initialize() {
        const form = document.getElementById('profileAnalyzerForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Initialize translations for dynamic content
        this.initializeTranslations();
    }

    initializeTranslations() {
        // Add translations for this module
        if (window.languageManager) {
            window.languageManager.translations.en = {
                ...window.languageManager.translations.en,
                // Fake Profile Module
                'fake_profile_title': 'Fake Profile & Scam Risk Analyzer',
                'fake_profile_subtitle': 'Check suspicious social media profiles for potential risks. All analysis happens in your browser - no data is sent to any server.',
                'form_title': 'Enter Profile Details',
                'form_instruction': 'Fill in the details of the profile you want to check. All fields are optional but provide better accuracy.',
                'label_account_age': 'Account Age (months):',
                'label_friend_count': 'Number of Friends/Followers:',
                'label_profile_photo': 'Profile Photo:',
                'label_bio': 'Profile Bio/Description:',
                'label_message': 'Message Received (if any):',
                'label_behavior': 'Suspicious Behavior Checklist:',
                'placeholder_bio': 'Paste the profile bio here...',
                'placeholder_message': 'Paste any suspicious message here...',
                'option_yes': 'Yes',
                'option_no': 'No',
                'option_default': 'Default/Generic',
                'check_quick_friendship': 'Asks for friendship/connection immediately',
                'check_money_requests': 'Requests money or financial help',
                'check_personal_info': 'Asks for personal information',
                'check_suspicious_links': 'Sends suspicious links',
                'check_inconsistent_info': 'Profile information seems inconsistent',
                'hint_account_age': 'Newer accounts (0-3 months) are more suspicious',
                'hint_friend_count': 'Very low (0-10) or very high (5000+) can be suspicious',
                'hint_profile_photo': 'No photo or default photo increases suspicion',
                'hint_bio': 'Look for generic text, excessive emojis, or suspicious links',
                'hint_message': 'Messages asking for money, personal info, or containing links are red flags',
                'button_analyze': 'Analyze Profile',
                'result_title': 'Analysis Results',
                'result_waiting': 'Fill the form and click "Analyze Profile"',
                'risk_low': 'Low',
                'risk_medium': 'Medium',
                'risk_high': 'High',
                'risk_level_low': 'Low Risk',
                'risk_level_medium': 'Medium Risk',
                'risk_level_high': 'High Risk',
                'risk_desc_low': 'This profile appears to be safe based on the provided information',
                'risk_desc_medium': 'This profile shows some suspicious characteristics. Proceed with caution.',
                'risk_desc_high': 'This profile shows multiple red flags. High probability of being fake or scam.',
                'risk_factors_title': 'Risk Factors Found:',
                'no_factors': 'No risk factors detected yet',
                'safety_tips_title': 'Safety Recommendations:',
                'tip1': 'Never share personal information with strangers',
                'tip2': 'Never send money to people you met online',
                'tip3': 'Don\'t click on suspicious links',
                'tip4': 'Verify the person through video call',
                'fake_disclaimer': 'This tool provides risk assessment based on common patterns. It cannot guarantee 100% accuracy. Always use your best judgment and report suspicious profiles to the platform.',
                'scam_patterns_title': 'Common Online Scam Patterns in India',
                'pattern1_title': 'Romance Scams',
                'pattern1_desc': 'Scammers create fake profiles to form romantic relationships, then ask for money for emergencies, travel, or medical expenses.',
                'pattern2_title': 'Job Scams',
                'pattern2_desc': 'Fake job offers that ask for registration fees, security deposits, or personal documents before employment.',
                'pattern3_title': 'Lottery/Prize Scams',
                'pattern3_desc': 'Messages claiming you won a lottery or prize but need to pay taxes or fees to claim it.',
                'pattern4_title': 'Loan Scams',
                'pattern4_desc': 'Offers of quick loans with minimal documentation but require advance fees that are never returned.',
                'factor_new_account': 'Account is very new (less than 3 months)',
                'factor_few_friends': 'Very few friends/followers',
                'factor_no_photo': 'No profile photo or generic photo',
                'factor_suspicious_bio': 'Bio contains suspicious keywords',
                'factor_suspicious_message': 'Message contains scam keywords',
                'factor_quick_friendship': 'Quick friendship requests',
                'factor_money_requests': 'Money/financial requests detected',
                'factor_personal_info': 'Requests for personal information',
                'factor_suspicious_links': 'Suspicious links detected',
                'factor_inconsistent_info': 'Inconsistent profile information'
            };

            // Hindi translations
            window.languageManager.translations.hi = {
                ...window.languageManager.translations.hi,
                // Fake Profile Module Hindi translations
                'fake_profile_title': 'फेक प्रोफाइल और स्कैम रिस्क एनालाइजर',
                'fake_profile_subtitle': 'संदिग्ध सोशल मीडिया प्रोफाइल की संभावित जोखिमों के लिए जाँच करें। सभी विश्लेषण आपके ब्राउज़र में होता है - कोई डेटा सर्वर पर नहीं भेजा जाता।',
                'form_title': 'प्रोफाइल विवरण दर्ज करें',
                'form_instruction': 'उस प्रोफाइल का विवरण भरें जिसे आप जाँचना चाहते हैं। सभी फ़ील्ड वैकल्पिक हैं लेकिन बेहतर सटीकता प्रदान करते हैं।',
                'label_account_age': 'खाते की आयु (महीने):',
                'label_friend_count': 'मित्रों/अनुयायियों की संख्या:',
                'label_profile_photo': 'प्रोफाइल फोटो:',
                'label_bio': 'प्रोफाइल बायो/विवरण:',
                'label_message': 'प्राप्त संदेश (यदि कोई हो):',
                'label_behavior': 'संदिग्ध व्यवहार चेकलिस्ट:',
                'placeholder_bio': 'प्रोफाइल बायो यहाँ पेस्ट करें...',
                'placeholder_message': 'कोई भी संदिग्ध संदेश यहाँ पेस्ट करें...',
                'option_yes': 'हाँ',
                'option_no': 'नहीं',
                'option_default': 'डिफ़ॉल्ट/जेनेरिक',
                'check_quick_friendship': 'तुरंत दोस्ती/कनेक्शन के लिए कहता है',
                'check_money_requests': 'पैसे या वित्तीय सहायता के लिए अनुरोध करता है',
                'check_personal_info': 'व्यक्तिगत जानकारी के लिए पूछता है',
                'check_suspicious_links': 'संदिग्ध लिंक भेजता है',
                'check_inconsistent_info': 'प्रोफाइल की जानकारी असंगत लगती है',
                'hint_account_age': 'नए खाते (0-3 महीने) अधिक संदिग्ध होते हैं',
                'hint_friend_count': 'बहुत कम (0-10) या बहुत अधिक (5000+) संदिग्ध हो सकते हैं',
                'hint_profile_photo': 'कोई फोटो या डिफ़ॉल्ट फोटो संदेह बढ़ाता है',
                'hint_bio': 'सामान्य पाठ, अत्यधिक इमोजी, या संदिग्ध लिंक देखें',
                'hint_message': 'पैसे, व्यक्तिगत जानकारी के लिए पूछने वाले या लिंक वाले संदेश लाल झंडे हैं',
                'button_analyze': 'प्रोफाइल का विश्लेषण करें',
                'result_title': 'विश्लेषण परिणाम',
                'result_waiting': 'फॉर्म भरें और "प्रोफाइल का विश्लेषण करें" पर क्लिक करें',
                'risk_low': 'कम',
                'risk_medium': 'मध्यम',
                'risk_high': 'उच्च',
                'risk_level_low': 'कम जोखिम',
                'risk_level_medium': 'मध्यम जोखिम',
                'risk_level_high': 'उच्च जोखिम',
                'risk_desc_low': 'प्रदान की गई जानकारी के आधार पर यह प्रोफाइल सुरक्षित प्रतीत होती है',
                'risk_desc_medium': 'यह प्रोफाइल कुछ संदिग्ध विशेषताएं दिखाती है। सावधानी के साथ आगे बढ़ें।',
                'risk_desc_high': 'यह प्रोफाइल कई लाल झंडे दिखाती है। फेक या स्कैम होने की उच्च संभावना।',
                'risk_factors_title': 'पाए गए जोखिम कारक:',
                'no_factors': 'अभी तक कोई जोखिम कारक नहीं पाया गया',
                'safety_tips_title': 'सुरक्षा सिफारिशें:',
                'tip1': 'अजनबियों के साथ कभी भी व्यक्तिगत जानकारी साझा न करें',
                'tip2': 'ऑनलाइन मिले लोगों को कभी पैसे न भेजें',
                'tip3': 'संदिग्ध लिंक पर क्लिक न करें',
                'tip4': 'वीडियो कॉल के माध्यम से व्यक्ति को सत्यापित करें',
                'fake_disclaimer': 'यह टूल सामान्य पैटर्न के आधार पर जोखिम मूल्यांकन प्रदान करता है। यह 100% सटीकता की गारंटी नहीं दे सकता। हमेशा अपने सर्वोत्तम निर्णय का उपयोग करें और संदिग्ध प्रोफाइल को प्लेटफॉर्म पर रिपोर्ट करें।',
                'scam_patterns_title': 'भारत में आम ऑनलाइन स्कैम पैटर्न',
                'pattern1_title': 'रोमांस स्कैम',
                'pattern1_desc': 'स्कैमर रोमांटिक रिश्ते बनाने के लिए फेक प्रोफाइल बनाते हैं, फिर आपात स्थिति, यात्रा या चिकित्सा व्यय के लिए पैसे मांगते हैं।',
                'pattern2_title': 'नौकरी स्कैम',
                'pattern2_desc': 'नौकरी देने से पहले रजिस्ट्रेशन फीस, सिक्योरिटी डिपॉजिट या व्यक्तिगत दस्तावेज मांगने वाले फेक जॉब ऑफर।',
                'pattern3_title': 'लॉटरी/पुरस्कार स्कैम',
                'pattern3_desc': 'ऐसे संदेश जो दावा करते हैं कि आपने लॉटरी या पुरस्कार जीता है लेकिन इसे प्राप्त करने के लिए कर या फीस का भुगतान करना होगा।',
                'pattern4_title': 'लोन स्कैम',
                'pattern4_desc': 'कम दस्तावेजों के साथ त्वरित ऋण के प्रस्ताव लेकिन अग्रिम शुल्क की आवश्यकता होती है जो कभी वापस नहीं किए जाते।',
                'factor_new_account': 'खाता बहुत नया है (3 महीने से कम)',
                'factor_few_friends': 'बहुत कम मित्र/अनुयायी',
                'factor_no_photo': 'कोई प्रोफाइल फोटो या सामान्य फोटो नहीं',
                'factor_suspicious_bio': 'बायो में संदिग्ध कीवर्ड शामिल हैं',
                'factor_suspicious_message': 'संदेश में स्कैम कीवर्ड शामिल हैं',
                'factor_quick_friendship': 'त्वरित मित्रता अनुरोध',
                'factor_money_requests': 'पैसे/वित्तीय अनुरोध पाए गए',
                'factor_personal_info': 'व्यक्तिगत जानकारी के लिए अनुरोध',
                'factor_suspicious_links': 'संदिग्ध लिंक पाए गए',
                'factor_inconsistent_info': 'असंगत प्रोफाइल जानकारी'
            };
        }
    }

    handleFormSubmit(e) {
        e.preventDefault();

        // Get form values
        const formData = this.getFormData();

        // Analyze the profile
        const analysis = this.analyzeProfile(formData);

        // Display results
        this.displayResults(analysis);
    }

    getFormData() {
        return {
            accountAge: parseInt(document.getElementById('accountAge').value) || 0,
            friendCount: parseInt(document.getElementById('friendCount').value) || 0,
            profilePhoto: document.querySelector('input[name="profilePhoto"]:checked')?.value || 'no',
            bioText: document.getElementById('bioText').value.toLowerCase(),
            messageText: document.getElementById('messageText').value.toLowerCase(),
            behaviors: Array.from(document.querySelectorAll('input[name="behavior"]:checked')).map(cb => cb.value)
        };
    }

    analyzeProfile(data) {
        let score = 0;
        let maxScore = 100;
        const factors = [];

        // Account age analysis (0-30 points)
        if (data.accountAge > 0) {
            if (data.accountAge < 3) {
                score += 25;
                factors.push('factor_new_account');
            } else if (data.accountAge < 6) {
                score += 15;
            } else if (data.accountAge < 12) {
                score += 5;
            }
        }

        // Friend count analysis (0-20 points)
        if (data.friendCount > 0) {
            if (data.friendCount < 10) {
                score += 15;
                factors.push('factor_few_friends');
            } else if (data.friendCount > 5000) {
                score += 10;
                factors.push('factor_few_friends');
            }
        }

        // Profile photo analysis (0-15 points)
        if (data.profilePhoto === 'no') {
            score += 15;
            factors.push('factor_no_photo');
        } else if (data.profilePhoto === 'default') {
            score += 10;
            factors.push('factor_no_photo');
        }

        // Bio text analysis (0-20 points)
        if (data.bioText) {
            const scamCount = this.countScamKeywords(data.bioText);
            if (scamCount > 0) {
                score += Math.min(scamCount * 5, 20);
                factors.push('factor_suspicious_bio');
            }
        }

        // Message text analysis (0-25 points)
        if (data.messageText) {
            const scamCount = this.countScamKeywords(data.messageText);
            if (scamCount > 0) {
                score += Math.min(scamCount * 5, 25);
                factors.push('factor_suspicious_message');
            }

            // Check for suspicious links
            if (this.containsSuspiciousLinks(data.messageText)) {
                score += 15;
                factors.push('factor_suspicious_links');
            }
        }

        // Behavior checklist analysis (0-30 points)
        data.behaviors.forEach(behavior => {
            switch (behavior) {
                case 'quickFriendship':
                    score += 8;
                    factors.push('factor_quick_friendship');
                    break;
                case 'moneyRequests':
                    score += 10;
                    factors.push('factor_money_requests');
                    break;
                case 'personalInfo':
                    score += 7;
                    factors.push('factor_personal_info');
                    break;
                case 'suspiciousLinks':
                    score += 10;
                    factors.push('factor_suspicious_links');
                    break;
                case 'inconsistentInfo':
                    score += 5;
                    factors.push('factor_inconsistent_info');
                    break;
            }
        });

        // Cap score at maxScore
        score = Math.min(score, maxScore);

        // Determine risk level
        let riskLevel, riskDescription;
        if (score < 30) {
            riskLevel = 'low';
            riskDescription = 'risk_desc_low';
        } else if (score < 70) {
            riskLevel = 'medium';
            riskDescription = 'risk_desc_medium';
        } else {
            riskLevel = 'high';
            riskDescription = 'risk_desc_high';
        }

        return {
            score: score,
            percentage: Math.round((score / maxScore) * 100),
            riskLevel: riskLevel,
            riskDescription: riskDescription,
            factors: [...new Set(factors)] // Remove duplicates
        };
    }

    countScamKeywords(text) {
        return this.scamKeywords.filter(keyword =>
            text.includes(keyword.toLowerCase())
        ).length;
    }

    containsSuspiciousLinks(text) {
        const urlRegex = /(https?:\/\/[^\s]+)/g;
        const urls = text.match(urlRegex) || [];

        return urls.some(url =>
            this.suspiciousDomains.some(domain => url.includes(domain))
        );
    }

    displayResults(analysis) {
        // Update risk meter
        const meterFill = document.getElementById('riskMeterFill');
        meterFill.style.width = `${analysis.percentage}%`;
        meterFill.style.backgroundColor = this.getRiskColor(analysis.riskLevel);

        // Update score
        document.getElementById('scorePercent').textContent = `${analysis.percentage}%`;

        // Update risk level and description
        const riskLevelElement = document.getElementById('riskLevel');
        const riskDescElement = document.getElementById('riskDescription');

        const riskLevelText = window.languageManager?.getTranslation(`risk_level_${analysis.riskLevel}`) ||
            analysis.riskLevel.charAt(0).toUpperCase() + analysis.riskLevel.slice(1) + ' Risk';

        const riskDescText = window.languageManager?.getTranslation(analysis.riskDescription) ||
            'Risk description not available';

        riskLevelElement.textContent = riskLevelText;
        riskDescElement.textContent = riskDescText;

        // Update risk factors
        const factorsList = document.getElementById('factorsList');
        factorsList.innerHTML = '';

        if (analysis.factors.length > 0) {
            analysis.factors.forEach(factorKey => {
                const factorText = window.languageManager?.getTranslation(factorKey) || factorKey;
                const li = document.createElement('li');
                li.textContent = factorText;
                factorsList.appendChild(li);
            });
        } else {
            const li = document.createElement('li');
            li.textContent = window.languageManager?.getTranslation('no_factors') || 'No risk factors detected';
            factorsList.appendChild(li);
        }

        // Update result status
        const resultStatus = document.getElementById('resultStatus');
        resultStatus.innerHTML = `
            <i class="fas fa-${this.getRiskIcon(analysis.riskLevel)}" 
               style="color: ${this.getRiskColor(analysis.riskLevel)}"></i>
            <span>${riskLevelText}</span>
        `;
    }

    getRiskColor(riskLevel) {
        switch (riskLevel) {
            case 'low': return '#10b981'; // Green
            case 'medium': return '#f59e0b'; // Yellow
            case 'high': return '#ef4444'; // Red
            default: return '#6b7280'; // Gray
        }
    }

    getRiskIcon(riskLevel) {
        switch (riskLevel) {
            case 'low': return 'check-circle';
            case 'medium': return 'exclamation-triangle';
            case 'high': return 'exclamation-circle';
            default: return 'info-circle';
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.fakeProfileChecker = new FakeProfileChecker();
});