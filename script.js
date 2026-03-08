// ===== DOM Content Loaded =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initializeLoader();
    initializeNavigation();
    initializeLanguageToggle();
    initializeScrollEffects();
    initializeAnimations();
    initializeVideoEffects();
    initializeFormHandling();
    initializeGallery();
    initializeStatsCounter();
    initializeBackToTop();
    initializeNewsletterForm();
    initializePackageSelection();
    initializeDateValidation();
    initializeSmoothScrolling();
    initializeAccessibility();
    initializeFloatingElements();
    initializeEnhancedAnimations();
});

// ===== Language Toggle =====
function initializeLanguageToggle() {
    const langButtons = document.querySelectorAll('.lang-btn');
    const currentLang = localStorage.getItem('language') || 'ar';
    
    // Set initial active language
    setLanguage(currentLang);
    
    langButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            setLanguage(lang);
            localStorage.setItem('language', lang);
        });
    });
}

function setLanguage(lang) {
    const langButtons = document.querySelectorAll('.lang-btn');
    
    // Update button states
    langButtons.forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Language content
    const translations = {
        ar: {
            home: "الرئيسية",
            about: "من نحن",
            services: "خدماتنا",
            facilities: "مرافقنا",
            packages: "الباقات",
            gallery: "معرض الصور",
            team: "طاقم العمل",
            contact: "اتصل بنا",
            heroTitle: "لوفيغ هومز",
            heroSubtitle: "بيت ثاني لكلبك<br>نقدم أفضل خدمات الإقامة والرعاية للكلاب في هونغ كونغ",
            exploreBtn: "استكشف خدماتنا",
            bookBtn: "احجز الآن",
            aboutTitle: "لمحة عنا",
            aboutSubtitle: "اكتشف عالم لوفيغ هومز من خلال الفيديو",
            aboutText: "خبرة تزيد عن 10 سنوات في رعاية الكلاب",
            aboutDescription: "في لوفينغ هومز، نحن نقدم بيئة آمنة ومريحة للكلاب أثناء غياب أصحابها. فريقنا من المتخصصين المدربين يضمن حصول كل كلب على الرعاية الفردية والاهتمام الذي يستحقه.",
            aboutFeature1: "آمنة 100%",
            aboutFeature2: "رعاية على مدار الساعة",
            aboutFeature3: "شهادات معتمدة",
            aboutStat1: "كلب سعيد",
            aboutStat2: "سنوات خبرة",
            aboutStat3: "خدمة 24/7",
            servicesTitle: "خدماتنا",
            servicesSubtitle: "مجموعة شاملة من الخدمات المتخصصة لرعاية كلبك",
            service1Title: "إقامة متميزة",
            service1Desc: "غرف مُكيّفة مع تدفئة وتبريد تحت الأرضية لضمان راحة الكلاب في جميع الفصول",
            service1Feature1: "غرف فردية ومجموعات",
            service1Feature2: "مراقبة على مدار الساعة",
            service1Feature3: "تنظيف يومي",
            service2Title: "صالة الحلاقة",
            service2Desc: "خدمات تجميل وعناية شاملة بأحدث المعدات ومنتجات عالية الجودة",
            service2Feature1: "قص وتشذيب",
            service2Feature2: "استحمام وتنظيف",
            service2Feature3: "تقليم الأظافر",
            service3Title: "مناطق اللعب",
            service3Desc: "مساحات داخلية وخارجية آمنة للعب والتمارين تحت إشراف متخصص",
            service3Feature1: "ملعب داخلي",
            service3Feature2: "حديقة خارجية",
            service3Feature3: "ألعاب تفاعلية",
            service4Title: "خدمات بيطرية",
            service4Desc: "رعاية صحية على مدار الساعة مع طبيب بيطري متخصص",
            service4Feature1: "فحوصات دورية",
            service4Feature2: "طوارئ 24/7",
            service4Feature3: "تطعيمات وتسجيل",
            service5Title: "تدريب سلوكي",
            service5Desc: "برامج تدريبية متخصصة لتطوير سلوك الكلاب وتدريبها",
            service5Feature1: "تدريب أساسي",
            service5Feature2: "تصحيح السلوك",
            service5Feature3: "تدريب متقدم",
            service6Title: "خدمات النقل",
            service6Desc: "خدمة نقل آمنة ومريحة للكلاب من وإلى المنزل",
            service6Feature1: "نقل مُكيّف",
            service6Feature2: "سيارات مجهزة",
            service6Feature3: "سائقون مدربون",
            facilitiesTitle: "مرافقنا",
            facilitiesSubtitle: "أحدث المرافق المجهزة بأعلى معايير الرعاية",
            facility1Title: "تدفئة وتبريد تحت الأرضية",
            facility1Desc: "نظام متقدم للتحكم في درجة الحرارة يضمن راحة الكلاب في جميع الظروف الجوية",
            facility2Title: "نظام مراقبة 24/7",
            facility2Desc: "كاميرات مراقبة عالية الجودة مع فريق متخصص لمراقبة الكلاب على مدار الساعة",
            facility3Title: "صالة حلاقة متكاملة",
            facility3Desc: "مجهزة بأحدث معدات التجميل والتنظيف مع منتجات آمنة وصديقة للبيئة",
            facility4Title: "حديقة خارجية آمنة",
            facility4Desc: "مساحة خضراء واسعة محيطة بسياج آمن للعب والتمارين في الهواء الطلق",
            packagesTitle: "باقاتنا",
            packagesSubtitle: "اختر الباقة الأنسب لاحتياجات كلبك",
            package1Title: "باقة كلاسيك",
            package1Price: "150",
            package1Period: "/ يوم",
            package1Feature1: "إقامة في غرف مشتركة",
            package1Feature2: "وجبتان يومياً",
            package1Feature3: "لعب يومي في الحديقة",
            package1Feature4: "مراقبة أساسية",
            package1Feature5: "تنظيف يومي",
            package1Feature6: "جلسة حلاقة",
            package1Feature7: "تدريب خاص",
            package2Title: "باقة مميزة",
            package2Price: "250",
            package2Period: "/ يوم",
            package2Badge: "الأكثر شعبية",
            package2Feature1: "إقامة في غرف فردية",
            package2Feature2: "3 وجبات متوازنة",
            package2Feature3: "لعب وتدريب يومي",
            package2Feature4: "مراقبة متقدمة",
            package2Feature5: "جلسة حلاقة واحدة",
            package2Feature6: "تحديثات يومية للمالك",
            package2Feature7: "تدريب خاص مكثف",
            package3Title: "باقة VIP",
            package3Price: "400",
            package3Period: "/ يوم",
            package3Feature1: "جناح VIP خاص",
            package3Feature2: "وجبات مخصصة",
            package3Feature3: "لعب وتدريب غير محدود",
            package3Feature4: "مراقبة شخصية",
            package3Feature5: "جلسات حلاقة يومية",
            package3Feature6: "تدريب خاص مكثف",
            package3Feature7: "خدمة نقل مجانية",
            teamTitle: "طاقم العمل",
            teamSubtitle: "نلتقي بفريقنا من المتخصصين المحبين للحيوانات",
            teamMember1Name: "أحمد محمد",
            teamMember1Position: "المدير العام",
            teamMember1Desc: "خبرة تزيد عن 15 عاماً في إدارة مرافق رعاية الحيوانات",
            teamMember1Skills: ["إدارة", "تخطيط", "رعاية"],
            teamMember2Name: "د. سارة أحمد",
            teamMember2Position: "طبيبة بيطرية",
            teamMember2Desc: "طبيبة بيطرية معتمدة متخصصة في رعاية الكلاب",
            teamMember2Skills: ["طب بيطري", "طوارئ", "تطعيمات"],
            teamMember3Name: "خالد علي",
            teamMember3Position: "مدرب سلوكي",
            teamMember3Desc: "خبير في تدريب الكلاب وتعديل السلوك",
            teamMember3Skills: ["تدريب", "سلوك", "تواصل"],
            teamMember4Name: "منى حسن",
            teamMember4Position: "مجمّلة متخصصة",
            teamMember4Desc: "خبيرة في تجميل والعناية بالكلاب",
            teamMember4Skills: ["تجميل", "عناية", "صحة"],
            teamMember5Name: "فاطمة سالم",
            teamMember5Position: "أخصائية رعاية",
            teamMember5Desc: "متخصصة في الرعاية اليومية والمراقبة",
            teamMember5Skills: ["رعاية", "مراقبة", "تغذية"],
            teamMember6Name: "عمر خالد",
            teamMember6Position: "سائق نقل",
            teamMember6Desc: "مسؤول عن نقل الكلاب بأمان وراحة",
            teamMember6Skills: ["نقل", "سلامة", "راحة"],
            teamCTAText: "انضم إلى فريقنا المحب للحيوانات",
            teamCTABtn: "تواصل معنا",
            galleryTitle: "معرض الصور",
            gallerySubtitle: "لحظات سعيدة لأصدقائنا الفُرَّاد",
            gallery1Title: "غرف مريحة",
            gallery1Desc: "مساحات نظيفة ومريحة للراحة والنوم",
            gallery2Title: "فريق الرعاية",
            gallery2Desc: "متخصصون محبون للحيوانات",
            gallery3Title: "جلسات التجميل",
            gallery3Desc: "عناية شاملة في صالة الحلاقة المتكاملة",
            gallery4Title: "لحظات اللعب الممتعة",
            gallery4Desc: "الكلاب تستمتع بأوقاتها في حديقتنا الخارجية",
            contactTitle: "اتصل بنا",
            contactSubtitle: "نحن هنا للإجابة على جميع استفساراتك",
            contactAddressTitle: "عنواننا",
            contactAddress: "شارع النخيل، منطقة تسيم شا تسوي<br>هونغ كونغ",
            contactPhoneTitle: "اتصل بنا",
            contactEmailTitle: "البريد الإلكتروني",
            contactHoursTitle: "ساعات العمل",
            contactHours1: "الأحد - الخميس: 8:00 ص - 8:00 م",
            contactHours2: "الجمعة - السبت: 8:00 ص - 10:00 م",
            formName: "الاسم الكامل",
            formEmail: "البريد الإلكتروني",
            formPhone: "رقم الهاتف",
            formPackage: "الباقة المطلوبة",
            formPackagePlaceholder: "اختر الباقة",
            formCheckin: "تاريخ الوصول",
            formCheckout: "تاريخ المغادرة",
            formDogName: "اسم الكلب",
            formDogBreed: "سلالة الكلب",
            formDogAge: "عمر الكلب",
            formDogAgePlaceholder: "مثال: سنتان",
            formMessage: "ملاحظات إضافية",
            formMessagePlaceholder: "أي معلومات إضافية عن كلبك أو متطلبات خاصة...",
            formTerms: "أوافق على الشروط والأحكام وأقر بصحة المعلومات المقدمة",
            formSubmit: "إرسال طلب الحجز",
            footerAbout: "نحن نقدم أفضل خدمات الرعاية والإقامة للكلاب في هونغ كونغ مع فريق متخصص ومرافق متكاملة.",
            footerQuickLinks: "روابط سريعة",
            footerServices: "خدماتنا",
            footerNewsletter: "النشرة البريدية",
            footerNewsletterDesc: "اشترك للحصول على آخر العروض والأخبار",
            footerNewsletterPlaceholder: "بريدك الإلكتروني",
            footerCopyright: "© 2024 لوفينغ هومز. جميع الحقوق محفوظة.",
            footerDesigned: "صُمم بـ ❤️ في هونغ كونغ",
            // Additional texts
            loadingText: "جاري التحميل...",
            logoText: "لوفيغ هومز",
            selectPackage: "اختر الباقة",
            classicPackage: "كلاسيك - HKD 150/يوم",
            premiumPackage: "مميزة - HKD 250/يوم",
            vipPackage: "VIP - HKD 400/يوم",
            backToTop: "العودة للأعلى",
            currency: "HKD",
            phone1: "+852 1234 5678",
            phone2: "+852 8765 4321",
            email1: "info@lofinghomes.hk",
            email2: "booking@lofinghomes.hk"
        },
        en: {
            home: "Home",
            about: "About Us",
            services: "Services",
            facilities: "Facilities",
            packages: "Packages",
            gallery: "Gallery",
            team: "Our Team",
            contact: "Contact",
            heroTitle: "Lofing Homes",
            heroSubtitle: "A Second Home for Your Dog<br>We provide the best boarding and care services for dogs in Hong Kong",
            exploreBtn: "Explore Our Services",
            bookBtn: "Book Now",
            aboutTitle: "About Us",
            aboutSubtitle: "Discover the world of Loving Homes through video",
            aboutText: "Over 10 years of experience in dog care",
            aboutDescription: "At Lofing Homes, we provide a safe and comfortable environment for dogs while their owners are away. Our team of trained professionals ensures that every dog receives individual care and attention they deserve.",
            aboutFeature1: "100% Safe",
            aboutFeature2: "24/7 Care",
            aboutFeature3: "Certified",
            aboutStat1: "Happy Dogs",
            aboutStat2: "Years Experience",
            aboutStat3: "24/7 Service",
            servicesTitle: "Our Services",
            servicesSubtitle: "A comprehensive range of specialized services for your dog",
            service1Title: "Premium Boarding",
            service1Desc: "Air-conditioned rooms with underfloor heating and cooling to ensure dogs' comfort in all seasons",
            service1Feature1: "Individual and group rooms",
            service1Feature2: "24/7 monitoring",
            service1Feature3: "Daily cleaning",
            service2Title: "Grooming Salon",
            service2Desc: "Complete beauty and care services with latest equipment and high-quality products",
            service2Feature1: "Cutting and trimming",
            service2Feature2: "Bathing and cleaning",
            service2Feature3: "Nail trimming",
            service3Title: "Play Areas",
            service3Desc: "Safe indoor and outdoor spaces for play and exercise under professional supervision",
            service3Feature1: "Indoor playground",
            service3Feature2: "Outdoor garden",
            service3Feature3: "Interactive games",
            service4Title: "Veterinary Services",
            service4Desc: "24/7 health care with a specialized veterinarian",
            service4Feature1: "Regular check-ups",
            service4Feature2: "24/7 emergencies",
            service4Feature3: "Vaccinations and registration",
            service5Title: "Behavioral Training",
            service5Desc: "Specialized training programs to develop and train dogs' behavior",
            service5Feature1: "Basic training",
            service5Feature2: "Behavior correction",
            service5Feature3: "Advanced training",
            service6Title: "Transportation Services",
            service6Desc: "Safe and comfortable transportation service for dogs to and from home",
            service6Feature1: "Air-conditioned transport",
            service6Feature2: "Equipped vehicles",
            service6Feature3: "Trained drivers",
            facilitiesTitle: "Our Facilities",
            facilitiesSubtitle: "Latest facilities equipped with the highest care standards",
            facility1Title: "Underfloor Heating & Cooling",
            facility1Desc: "Advanced temperature control system ensures dogs' comfort in all weather conditions",
            facility2Title: "24/7 Monitoring System",
            facility2Desc: "High-quality surveillance cameras with specialized team monitoring dogs 24/7",
            facility3Title: "Integrated Grooming Salon",
            facility3Desc: "Equipped with latest grooming and cleaning equipment with safe and eco-friendly products",
            facility4Title: "Safe Outdoor Garden",
            facility4Desc: "Spacious green area surrounded by safe fence for play and exercise in open air",
            packagesTitle: "Our Packages",
            packagesSubtitle: "Choose the package that best suits your dog's needs",
            package1Title: "Classic Package",
            package1Price: "150",
            package1Period: "/ day",
            package1Feature1: "Shared room accommodation",
            package1Feature2: "Two meals daily",
            package1Feature3: "Daily garden play",
            package1Feature4: "Basic monitoring",
            package1Feature5: "Daily cleaning",
            package1Feature6: "Grooming session",
            package1Feature7: "Private training",
            package2Title: "Premium Package",
            package2Price: "250",
            package2Period: "/ day",
            package2Badge: "Most Popular",
            package2Feature1: "Individual room accommodation",
            package2Feature2: "3 balanced meals",
            package2Feature3: "Daily play and training",
            package2Feature4: "Advanced monitoring",
            package2Feature5: "One grooming session",
            package2Feature6: "Daily updates to owner",
            package2Feature7: "Intensive private training",
            package3Title: "VIP Package",
            package3Price: "400",
            package3Period: "/ day",
            package3Feature1: "Private VIP suite",
            package3Feature2: "Custom meals",
            package3Feature3: "Unlimited play and training",
            package3Feature4: "Personal monitoring",
            package3Feature5: "Daily grooming sessions",
            package3Feature6: "Intensive private training",
            package3Feature7: "Free transportation service",
            teamTitle: "Our Team",
            teamSubtitle: "Meet our team of animal-loving professionals",
            teamMember1Name: "Ahmed Mohammed",
            teamMember1Position: "General Manager",
            teamMember1Desc: "Over 15 years of experience in managing animal care facilities",
            teamMember1Skills: ["Management", "Planning", "Care"],
            teamMember2Name: "Dr. Sarah Ahmed",
            teamMember2Position: "Veterinarian",
            teamMember2Desc: "Certified veterinarian specializing in dog care",
            teamMember2Skills: ["Veterinary", "Emergency", "Vaccinations"],
            teamMember3Name: "Khalid Ali",
            teamMember3Position: "Behavioral Trainer",
            teamMember3Desc: "Expert in dog training and behavior modification",
            teamMember3Skills: ["Training", "Behavior", "Communication"],
            teamMember4Name: "Mona Hassan",
            teamMember4Position: "Professional Groomer",
            teamMember4Desc: "Expert in dog grooming and care",
            teamMember4Skills: ["Grooming", "Care", "Health"],
            teamMember5Name: "Fatima Salem",
            teamMember5Position: "Care Specialist",
            teamMember5Desc: "Specialized in daily care and monitoring",
            teamMember5Skills: ["Care", "Monitoring", "Nutrition"],
            teamMember6Name: "Omar Khalid",
            teamMember6Position: "Transport Driver",
            teamMember6Desc: "Responsible for safe and comfortable dog transportation",
            teamMember6Skills: ["Transport", "Safety", "Comfort"],
            teamCTAText: "Join our animal-loving team",
            teamCTABtn: "Contact Us",
            galleryTitle: "Gallery",
            gallerySubtitle: "Happy moments for our furry friends",
            gallery1Title: "Comfortable Rooms",
            gallery1Desc: "Clean and comfortable spaces for rest and sleep",
            gallery2Title: "Care Team",
            gallery2Desc: "Animal-loving professionals",
            gallery3Title: "Grooming Sessions",
            gallery3Desc: "Complete care in our integrated grooming salon",
            gallery4Title: "Fun Play Moments",
            gallery4Desc: "Dogs enjoying their time in our outdoor garden",
            contactTitle: "Contact Us",
            contactSubtitle: "We are here to answer all your inquiries",
            contactAddressTitle: "Our Address",
            contactAddress: "Palm Street, Tsim Sha Tsui Area<br>Hong Kong",
            contactPhoneTitle: "Call Us",
            contactEmailTitle: "Email",
            contactHoursTitle: "Working Hours",
            contactHours1: "Sunday - Thursday: 8:00 AM - 8:00 PM",
            contactHours2: "Friday - Saturday: 8:00 AM - 10:00 PM",
            formName: "Full Name",
            formEmail: "Email",
            formPhone: "Phone Number",
            formPackage: "Required Package",
            formPackagePlaceholder: "Select Package",
            formCheckin: "Check-in Date",
            formCheckout: "Check-out Date",
            formDogName: "Dog's Name",
            formDogBreed: "Dog's Breed",
            formDogAge: "Dog's Age",
            formDogAgePlaceholder: "e.g., 2 years",
            formMessage: "Additional Notes",
            formMessagePlaceholder: "Any additional information about your dog or special requirements...",
            formTerms: "I agree to the terms and conditions and confirm the accuracy of the provided information",
            formSubmit: "Send Booking Request",
            footerAbout: "We provide the best care and boarding services for dogs in Hong Kong with a specialized team and integrated facilities.",
            footerQuickLinks: "Quick Links",
            footerServices: "Our Services",
            footerNewsletter: "Newsletter",
            footerNewsletterDesc: "Subscribe to get the latest offers and news",
            footerNewsletterPlaceholder: "Your email",
            footerCopyright: "© 2024 Lofing Homes. All rights reserved.",
            footerDesigned: "Designed with ❤️ in Hong Kong",
            // Additional texts
            loadingText: "Loading...",
            logoText: "Lofing Homes",
            selectPackage: "Select Package",
            classicPackage: "Classic - HKD 150/day",
            premiumPackage: "Premium - HKD 250/day",
            vipPackage: "VIP - HKD 400/day",
            backToTop: "Back to Top",
            currency: "HKD",
            phone1: "+852 1234 5678",
            phone2: "+852 8765 4321",
            email1: "info@lofinghomes.hk",
            email2: "booking@lofinghomes.hk"
        }
    };
    
    const content = translations[lang];
    if (content) {
        // Update loading screen
        document.querySelector('.loading-screen p').textContent = content.loadingText;
        
        // Update logo
        document.querySelector('.logo-text').textContent = content.logoText;
        
        // Update navigation
        document.querySelector('[href="#home"]').textContent = content.home;
        document.querySelector('[href="#about"]').textContent = content.about;
        document.querySelector('[href="#services"]').textContent = content.services;
        document.querySelector('[href="#facilities"]').textContent = content.facilities;
        document.querySelector('[href="#packages"]').textContent = content.packages;
        document.querySelector('[href="#gallery"]').textContent = content.gallery;
        document.querySelector('[href="#team"]').textContent = content.team;
        document.querySelector('[href="#contact"]').textContent = content.contact;
        
        // Update hero section
        document.querySelector('.title-highlight').textContent = content.heroTitle;
        document.querySelector('.hero-subtitle').innerHTML = content.heroSubtitle;
        
        // Update buttons
        document.querySelector('.btn-primary .btn-text').textContent = content.exploreBtn;
        document.querySelector('.btn-secondary .btn-text').textContent = content.bookBtn;
        
        // Update section titles
        document.querySelector('#about .section-title').textContent = content.aboutTitle;
        document.querySelector('#about .section-subtitle').textContent = content.aboutSubtitle;
        document.querySelector('#services .section-title').textContent = content.servicesTitle;
        document.querySelector('#services .section-subtitle').textContent = content.servicesSubtitle;
        document.querySelector('#facilities .section-title').textContent = content.facilitiesTitle;
        document.querySelector('#facilities .section-subtitle').textContent = content.facilitiesSubtitle;
        document.querySelector('#packages .section-title').textContent = content.packagesTitle;
        document.querySelector('#packages .section-subtitle').textContent = content.packagesSubtitle;
        document.querySelector('#gallery .section-title').textContent = content.galleryTitle;
        document.querySelector('#gallery .section-subtitle').textContent = content.gallerySubtitle;
        document.querySelector('#team .section-title').textContent = content.teamTitle;
        document.querySelector('#team .section-subtitle').textContent = content.teamSubtitle;
        document.querySelector('#contact .section-title').textContent = content.contactTitle;
        document.querySelector('#contact .section-subtitle').textContent = content.contactSubtitle;
        
        // Update about section
        document.querySelector('#about h3').textContent = content.aboutText;
        document.querySelector('#about p').textContent = content.aboutDescription;
        document.querySelector('.feature-item:nth-child(1) span').textContent = content.aboutFeature1;
        document.querySelector('.feature-item:nth-child(2) span').textContent = content.aboutFeature2;
        document.querySelector('.feature-item:nth-child(3) span').textContent = content.aboutFeature3;
        
        // Update about stats
        document.querySelector('.stat-item:nth-child(1) .stat-label').textContent = content.aboutStat1;
        document.querySelector('.stat-item:nth-child(2) .stat-label').textContent = content.aboutStat2;
        document.querySelector('.stat-item:nth-child(3) .stat-label').textContent = content.aboutStat3;
        
        // Update services section
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards[0].querySelector('h3').textContent = content.service1Title;
        serviceCards[0].querySelector('p').textContent = content.service1Desc;
        serviceCards[0].querySelectorAll('.service-features li')[0].innerHTML = `<i class="fas fa-check"></i> ${content.service1Feature1}`;
        serviceCards[0].querySelectorAll('.service-features li')[1].innerHTML = `<i class="fas fa-check"></i> ${content.service1Feature2}`;
        serviceCards[0].querySelectorAll('.service-features li')[2].innerHTML = `<i class="fas fa-check"></i> ${content.service1Feature3}`;
        
        serviceCards[1].querySelector('h3').textContent = content.service2Title;
        serviceCards[1].querySelector('p').textContent = content.service2Desc;
        serviceCards[1].querySelectorAll('.service-features li')[0].innerHTML = `<i class="fas fa-check"></i> ${content.service2Feature1}`;
        serviceCards[1].querySelectorAll('.service-features li')[1].innerHTML = `<i class="fas fa-check"></i> ${content.service2Feature2}`;
        serviceCards[1].querySelectorAll('.service-features li')[2].innerHTML = `<i class="fas fa-check"></i> ${content.service2Feature3}`;
        
        serviceCards[2].querySelector('h3').textContent = content.service3Title;
        serviceCards[2].querySelector('p').textContent = content.service3Desc;
        serviceCards[2].querySelectorAll('.service-features li')[0].innerHTML = `<i class="fas fa-check"></i> ${content.service3Feature1}`;
        serviceCards[2].querySelectorAll('.service-features li')[1].innerHTML = `<i class="fas fa-check"></i> ${content.service3Feature2}`;
        serviceCards[2].querySelectorAll('.service-features li')[2].innerHTML = `<i class="fas fa-check"></i> ${content.service3Feature3}`;
        
        serviceCards[3].querySelector('h3').textContent = content.service4Title;
        serviceCards[3].querySelector('p').textContent = content.service4Desc;
        serviceCards[3].querySelectorAll('.service-features li')[0].innerHTML = `<i class="fas fa-check"></i> ${content.service4Feature1}`;
        serviceCards[3].querySelectorAll('.service-features li')[1].innerHTML = `<i class="fas fa-check"></i> ${content.service4Feature2}`;
        serviceCards[3].querySelectorAll('.service-features li')[2].innerHTML = `<i class="fas fa-check"></i> ${content.service4Feature3}`;
        
        serviceCards[4].querySelector('h3').textContent = content.service5Title;
        serviceCards[4].querySelector('p').textContent = content.service5Desc;
        serviceCards[4].querySelectorAll('.service-features li')[0].innerHTML = `<i class="fas fa-check"></i> ${content.service5Feature1}`;
        serviceCards[4].querySelectorAll('.service-features li')[1].innerHTML = `<i class="fas fa-check"></i> ${content.service5Feature2}`;
        serviceCards[4].querySelectorAll('.service-features li')[2].innerHTML = `<i class="fas fa-check"></i> ${content.service5Feature3}`;
        
        serviceCards[5].querySelector('h3').textContent = content.service6Title;
        serviceCards[5].querySelector('p').textContent = content.service6Desc;
        serviceCards[5].querySelectorAll('.service-features li')[0].innerHTML = `<i class="fas fa-check"></i> ${content.service6Feature1}`;
        serviceCards[5].querySelectorAll('.service-features li')[1].innerHTML = `<i class="fas fa-check"></i> ${content.service6Feature2}`;
        serviceCards[5].querySelectorAll('.service-features li')[2].innerHTML = `<i class="fas fa-check"></i> ${content.service6Feature3}`;
        
        // Update facilities section
        const facilityItems = document.querySelectorAll('.facility-item');
        facilityItems[0].querySelector('h3').textContent = content.facility1Title;
        facilityItems[0].querySelector('p').textContent = content.facility1Desc;
        facilityItems[1].querySelector('h3').textContent = content.facility2Title;
        facilityItems[1].querySelector('p').textContent = content.facility2Desc;
        facilityItems[2].querySelector('h3').textContent = content.facility3Title;
        facilityItems[2].querySelector('p').textContent = content.facility3Desc;
        facilityItems[3].querySelector('h3').textContent = content.facility4Title;
        facilityItems[3].querySelector('p').textContent = content.facility4Desc;
        
        // Update packages section
        const packageCards = document.querySelectorAll('.package-card');
        packageCards[0].querySelector('h3').textContent = content.package1Title;
        packageCards[0].querySelector('.amount').textContent = content.package1Price;
        packageCards[0].querySelector('.period').textContent = content.package1Period;
        packageCards[0].querySelectorAll('.package-features li')[0].innerHTML = `<i class="fas fa-check"></i> ${content.package1Feature1}`;
        packageCards[0].querySelectorAll('.package-features li')[1].innerHTML = `<i class="fas fa-check"></i> ${content.package1Feature2}`;
        packageCards[0].querySelectorAll('.package-features li')[2].innerHTML = `<i class="fas fa-check"></i> ${content.package1Feature3}`;
        packageCards[0].querySelectorAll('.package-features li')[3].innerHTML = `<i class="fas fa-check"></i> ${content.package1Feature4}`;
        packageCards[0].querySelectorAll('.package-features li')[4].innerHTML = `<i class="fas fa-check"></i> ${content.package1Feature5}`;
        packageCards[0].querySelectorAll('.package-features li')[5].innerHTML = `<i class="fas fa-times"></i> ${content.package1Feature6}`;
        packageCards[0].querySelectorAll('.package-features li')[6].innerHTML = `<i class="fas fa-times"></i> ${content.package1Feature7}`;
        
        packageCards[1].querySelector('h3').textContent = content.package2Title;
        packageCards[1].querySelector('.amount').textContent = content.package2Price;
        packageCards[1].querySelector('.period').textContent = content.package2Period;
        packageCards[1].querySelector('.package-badge').textContent = content.package2Badge;
        packageCards[1].querySelectorAll('.package-features li')[0].innerHTML = `<i class="fas fa-check"></i> ${content.package2Feature1}`;
        packageCards[1].querySelectorAll('.package-features li')[1].innerHTML = `<i class="fas fa-check"></i> ${content.package2Feature2}`;
        packageCards[1].querySelectorAll('.package-features li')[2].innerHTML = `<i class="fas fa-check"></i> ${content.package2Feature3}`;
        packageCards[1].querySelectorAll('.package-features li')[3].innerHTML = `<i class="fas fa-check"></i> ${content.package2Feature4}`;
        packageCards[1].querySelectorAll('.package-features li')[4].innerHTML = `<i class="fas fa-check"></i> ${content.package2Feature5}`;
        packageCards[1].querySelectorAll('.package-features li')[5].innerHTML = `<i class="fas fa-check"></i> ${content.package2Feature6}`;
        packageCards[1].querySelectorAll('.package-features li')[6].innerHTML = `<i class="fas fa-times"></i> ${content.package2Feature7}`;
        
        packageCards[2].querySelector('h3').textContent = content.package3Title;
        packageCards[2].querySelector('.amount').textContent = content.package3Price;
        packageCards[2].querySelector('.period').textContent = content.package3Period;
        packageCards[2].querySelectorAll('.package-features li')[0].innerHTML = `<i class="fas fa-check"></i> ${content.package3Feature1}`;
        packageCards[2].querySelectorAll('.package-features li')[1].innerHTML = `<i class="fas fa-check"></i> ${content.package3Feature2}`;
        packageCards[2].querySelectorAll('.package-features li')[2].innerHTML = `<i class="fas fa-check"></i> ${content.package3Feature3}`;
        packageCards[2].querySelectorAll('.package-features li')[3].innerHTML = `<i class="fas fa-check"></i> ${content.package3Feature4}`;
        packageCards[2].querySelectorAll('.package-features li')[4].innerHTML = `<i class="fas fa-check"></i> ${content.package3Feature5}`;
        packageCards[2].querySelectorAll('.package-features li')[5].innerHTML = `<i class="fas fa-check"></i> ${content.package3Feature6}`;
        packageCards[2].querySelectorAll('.package-features li')[6].innerHTML = `<i class="fas fa-check"></i> ${content.package3Feature7}`;
        
        // Update team section
        const teamMembers = document.querySelectorAll('.team-member');
        teamMembers[0].querySelector('h3').textContent = content.teamMember1Name;
        teamMembers[0].querySelector('.member-position').textContent = content.teamMember1Position;
        teamMembers[0].querySelector('.member-description').textContent = content.teamMember1Desc;
        teamMembers[0].querySelectorAll('.skill-tag')[0].textContent = content.teamMember1Skills[0];
        teamMembers[0].querySelectorAll('.skill-tag')[1].textContent = content.teamMember1Skills[1];
        teamMembers[0].querySelectorAll('.skill-tag')[2].textContent = content.teamMember1Skills[2];
        
        teamMembers[1].querySelector('h3').textContent = content.teamMember2Name;
        teamMembers[1].querySelector('.member-position').textContent = content.teamMember2Position;
        teamMembers[1].querySelector('.member-description').textContent = content.teamMember2Desc;
        teamMembers[1].querySelectorAll('.skill-tag')[0].textContent = content.teamMember2Skills[0];
        teamMembers[1].querySelectorAll('.skill-tag')[1].textContent = content.teamMember2Skills[1];
        teamMembers[1].querySelectorAll('.skill-tag')[2].textContent = content.teamMember2Skills[2];
        
        teamMembers[2].querySelector('h3').textContent = content.teamMember3Name;
        teamMembers[2].querySelector('.member-position').textContent = content.teamMember3Position;
        teamMembers[2].querySelector('.member-description').textContent = content.teamMember3Desc;
        teamMembers[2].querySelectorAll('.skill-tag')[0].textContent = content.teamMember3Skills[0];
        teamMembers[2].querySelectorAll('.skill-tag')[1].textContent = content.teamMember3Skills[1];
        teamMembers[2].querySelectorAll('.skill-tag')[2].textContent = content.teamMember3Skills[2];
        
        teamMembers[3].querySelector('h3').textContent = content.teamMember4Name;
        teamMembers[3].querySelector('.member-position').textContent = content.teamMember4Position;
        teamMembers[3].querySelector('.member-description').textContent = content.teamMember4Desc;
        teamMembers[3].querySelectorAll('.skill-tag')[0].textContent = content.teamMember4Skills[0];
        teamMembers[3].querySelectorAll('.skill-tag')[1].textContent = content.teamMember4Skills[1];
        teamMembers[3].querySelectorAll('.skill-tag')[2].textContent = content.teamMember4Skills[2];
        
        teamMembers[4].querySelector('h3').textContent = content.teamMember5Name;
        teamMembers[4].querySelector('.member-position').textContent = content.teamMember5Position;
        teamMembers[4].querySelector('.member-description').textContent = content.teamMember5Desc;
        teamMembers[4].querySelectorAll('.skill-tag')[0].textContent = content.teamMember5Skills[0];
        teamMembers[4].querySelectorAll('.skill-tag')[1].textContent = content.teamMember5Skills[1];
        teamMembers[4].querySelectorAll('.skill-tag')[2].textContent = content.teamMember5Skills[2];
        
        teamMembers[5].querySelector('h3').textContent = content.teamMember6Name;
        teamMembers[5].querySelector('.member-position').textContent = content.teamMember6Position;
        teamMembers[5].querySelector('.member-description').textContent = content.teamMember6Desc;
        teamMembers[5].querySelectorAll('.skill-tag')[0].textContent = content.teamMember6Skills[0];
        teamMembers[5].querySelectorAll('.skill-tag')[1].textContent = content.teamMember6Skills[1];
        teamMembers[5].querySelectorAll('.skill-tag')[2].textContent = content.teamMember6Skills[2];
        
        // Update team CTA
        document.querySelector('.team-cta p').textContent = content.teamCTAText;
        document.querySelector('.team-cta .btn-text').textContent = content.teamCTABtn;
        
        // Update gallery section
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems[0].querySelector('h4').textContent = content.gallery1Title;
        galleryItems[0].querySelector('p').textContent = content.gallery1Desc;
        galleryItems[1].querySelector('h4').textContent = content.gallery2Title;
        galleryItems[1].querySelector('p').textContent = content.gallery2Desc;
        galleryItems[2].querySelector('h4').textContent = content.gallery3Title;
        galleryItems[2].querySelector('p').textContent = content.gallery3Desc;
        galleryItems[3].querySelector('h4').textContent = content.gallery4Title;
        galleryItems[3].querySelector('p').textContent = content.gallery4Desc;
        
        // Update contact section
        document.querySelector('.contact-item:nth-child(1) h4').textContent = content.contactAddressTitle;
        document.querySelector('.contact-item:nth-child(1) p').innerHTML = content.contactAddress;
        document.querySelector('.contact-item:nth-child(2) h4').textContent = content.contactPhoneTitle;
        document.querySelector('.contact-item:nth-child(2) p').innerHTML = content.phone1 + '<br>' + content.phone2;
        document.querySelector('.contact-item:nth-child(3) h4').textContent = content.contactEmailTitle;
        document.querySelector('.contact-item:nth-child(3) p').innerHTML = content.email1 + '<br>' + content.email2;
        document.querySelector('.contact-item:nth-child(4) h4').textContent = content.contactHoursTitle;
        document.querySelector('.contact-item:nth-child(4) p').innerHTML = content.contactHours1 + '<br>' + content.contactHours2;
        
        // Update form labels
        document.querySelector('label[for="name"]').textContent = content.formName;
        document.querySelector('label[for="email"]').textContent = content.formEmail;
        document.querySelector('label[for="phone"]').textContent = content.formPhone;
        document.querySelector('label[for="package"]').textContent = content.formPackage;
        document.querySelector('#package option[value=""]').textContent = content.formPackagePlaceholder;
        document.querySelector('#package option[value="classic"]').textContent = content.classicPackage;
        document.querySelector('#package option[value="premium"]').textContent = content.premiumPackage;
        document.querySelector('#package option[value="vip"]').textContent = content.vipPackage;
        document.querySelector('label[for="checkin"]').textContent = content.formCheckin;
        document.querySelector('label[for="checkout"]').textContent = content.formCheckout;
        document.querySelector('label[for="dogName"]').textContent = content.formDogName;
        document.querySelector('label[for="dogBreed"]').textContent = content.formDogBreed;
        document.querySelector('label[for="dogAge"]').textContent = content.formDogAge;
        document.querySelector('#dogAge').placeholder = content.formDogAgePlaceholder;
        document.querySelector('label[for="message"]').textContent = content.formMessage;
        document.querySelector('#message').placeholder = content.formMessagePlaceholder;
        document.querySelector('label[for="terms"]').textContent = content.formTerms;
        document.querySelector('#bookingForm button[type="submit"]').innerHTML = `<i class="fas fa-calendar-check"></i> ${content.formSubmit}`;
        
        // Update footer
        document.querySelector('.footer-section p').textContent = content.footerAbout;
        document.querySelector('.footer-section:nth-child(2) h4').textContent = content.footerQuickLinks;
        document.querySelector('.footer-section:nth-child(3) h4').textContent = content.footerServices;
        document.querySelector('.footer-section:nth-child(4) h4').textContent = content.footerNewsletter;
        document.querySelector('.footer-section:nth-child(4) p').textContent = content.footerNewsletterDesc;
        document.querySelector('.newsletter-form input').placeholder = content.footerNewsletterPlaceholder;
        document.querySelector('.footer-bottom p').textContent = content.footerCopyright;
        document.querySelector('.footer-bottom p:last-child').innerHTML = content.footerDesigned;
        
        // Update back to top button
        document.querySelector('.back-to-top').setAttribute('aria-label', content.backToTop);
        
        // Change direction and update layout
        document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = lang;
        
        // Update CSS for RTL/LTR
        if (lang === 'en') {
            document.body.classList.add('ltr-mode');
            document.body.classList.remove('rtl-mode');
        } else {
            document.body.classList.add('rtl-mode');
            document.body.classList.remove('ltr-mode');
        }
    }
    
    showNotification(lang === 'en' ? 'Language changed to English' : 'تم تغيير اللغة إلى العربية', 'success');
}

// ===== Floating Elements =====
function initializeFloatingElements() {
    // Add interactive hover effects to floating elements
    const floatingElements = document.querySelectorAll('.floating-paw, .floating-bone, .floating-heart');
    
    floatingElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.5) rotate(180deg)';
            this.style.opacity = '1';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.opacity = '0.7';
        });
    });
    
    // Add click interaction
    floatingElements.forEach(element => {
        element.addEventListener('click', function() {
            // Create burst effect
            createBurstEffect(this);
        });
    });
}

function createBurstEffect(element) {
    const burst = document.createElement('div');
    burst.className = 'burst-effect';
    burst.innerHTML = element.innerHTML;
    burst.style.cssText = `
        position: fixed;
        top: ${element.offsetTop}px;
        left: ${element.offsetLeft}px;
        font-size: 3rem;
        z-index: 9999;
        pointer-events: none;
        animation: burst 1s ease-out forwards;
    `;
    
    document.body.appendChild(burst);
    
    setTimeout(() => {
        document.body.removeChild(burst);
    }, 1000);
}

// ===== Enhanced Animations =====
function initializeEnhancedAnimations() {
    // Add particle effects on mouse move
    document.addEventListener('mousemove', createParticleEffect);
    
    // Add sparkle effects to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', createSparkles);
    });
}

function createParticleEffect(e) {
    if (Math.random() > 0.98) { // Only create particles occasionally
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.innerHTML = ['🐾', '🦴', '❤️', '✨'][Math.floor(Math.random() * 4)];
        particle.style.cssText = `
            position: fixed;
            top: ${e.clientY}px;
            left: ${e.clientX}px;
            font-size: 1rem;
            pointer-events: none;
            z-index: 9998;
            animation: particleFade 2s ease-out forwards;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                document.body.removeChild(particle);
            }
        }, 2000);
    }
}

function createSparkles(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'card-sparkle';
            sparkle.innerHTML = '✨';
            sparkle.style.cssText = `
                position: absolute;
                top: ${Math.random() * rect.height}px;
                left: ${Math.random() * rect.width}px;
                font-size: 1.2rem;
                pointer-events: none;
                z-index: 10;
                animation: sparkleFloat 1s ease-out forwards;
            `;
            
            card.appendChild(sparkle);
            
            setTimeout(() => {
                if (sparkle.parentNode) {
                    card.removeChild(sparkle);
                }
            }, 1000);
        }, i * 100);
    }
}

// ===== Loading Screen =====
function initializeLoader() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    // Hide loading screen after page loads
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1500);
}

// ===== Navigation =====
function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Change navbar style on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Active navigation link based on scroll position
    updateActiveNavLink();
    window.addEventListener('scroll', updateActiveNavLink);
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ===== Scroll Effects =====
function initializeScrollEffects() {
    // Add scroll animations to elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                
                // Add stagger effect for grid items
                if (entry.target.classList.contains('service-card') || 
                    entry.target.classList.contains('package-card') ||
                    entry.target.classList.contains('gallery-item')) {
                    const siblings = entry.target.parentElement.children;
                    Array.from(siblings).forEach((sibling, index) => {
                        setTimeout(() => {
                            sibling.classList.add('animate-slide-up');
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observe elements
    const elementsToObserve = document.querySelectorAll('.service-card, .package-card, .gallery-item, .facility-item, .stat-item, .about-video-section, .video-description');
    elementsToObserve.forEach(element => {
        observer.observe(element);
    });
}

// ===== Animations =====
function initializeAnimations() {
    // Mouse move parallax effect for hero section
    const hero = document.querySelector('.hero');
    const heroImage = document.querySelector('.hero-image');
    
    if (hero && heroImage) {
        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { offsetWidth, offsetHeight } = hero;
            
            const xPos = (clientX / offsetWidth - 0.5) * 20;
            const yPos = (clientY / offsetHeight - 0.5) * 20;
            
            heroImage.style.transform = `translate(${xPos}px, ${yPos}px)`;
        });
        
        hero.addEventListener('mouseleave', () => {
            heroImage.style.transform = 'translate(0, 0)';
        });
    }
    
    // Add hover effects to cards
    const cards = document.querySelectorAll('.service-card, .package-card, .gallery-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Initialize video-specific interactions (fallback in case called earlier)
    initializeVideoEffects();

}

// ===== Video Effects =====
function initializeVideoEffects() {
    const videoContainer = document.querySelector('.about-video-section .video-container');
    const description = document.querySelector('.about-video-section .video-description');
    
    if (videoContainer && description) {
        // highlight description when hovering over video area
        videoContainer.addEventListener('mouseenter', () => description.classList.add('highlight'));
        videoContainer.addEventListener('mouseleave', () => description.classList.remove('highlight'));
        
        // add glow effect when video is playing
        const video = videoContainer.querySelector('video');
        if (video) {
            video.addEventListener('play', () => description.classList.add('playing'));
            video.addEventListener('pause', () => description.classList.remove('playing'));
        }
    }
}

// ===== Form Handling =====
function initializeFormHandling() {
    const bookingForm = document.getElementById('bookingForm');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', handleFormSubmit);
        
        // Add real-time validation
        const inputs = bookingForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Validate all fields
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showNotification('يرجى ملء جميع الحقول المطلوبة بشكل صحيح', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual endpoint)
    setTimeout(() => {
        // Here you would normally send the data to your server
        console.log('Form submitted with data:', Object.fromEntries(formData));
        
        // Show success message
        showNotification('تم إرسال طلب الحجز بنجاح! سنتواصل معك قريباً.', 'success');
        
        // Reset form
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Scroll to top of contact section
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    }, 2000);
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Check if required field is empty
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'هذا الحقل مطلوب';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value)) {
            isValid = false;
            errorMessage = 'يرجى إدخال بريد إلكتروني صحيح';
        }
    }
    
    // Phone validation (basic pattern for Hong Kong numbers)
    if (field.type === 'tel' && value) {
        const phonePattern = /^(\+852\s?)?[0-9]{8}$/;
        if (!phonePattern.test(value.replace(/\s/g, ''))) {
            isValid = false;
            errorMessage = 'يرجى إدخال رقم هاتف صحيح (مثال: +852 12345678)';
        }
    }
    
    // Date validation
    if (field.type === 'date') {
        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            isValid = false;
            errorMessage = 'لا يمكن اختيار تاريخ في الماضي';
        }
    }
    
    // Checkout date validation
    if (field.id === 'checkout' && value) {
        const checkinDate = new Date(document.getElementById('checkin').value);
        const checkoutDate = new Date(value);
        
        if (checkoutDate <= checkinDate) {
            isValid = false;
            errorMessage = 'يجب أن يكون تاريخ المغادرة بعد تاريخ الوصول';
        }
    }
    
    // Show or hide error message
    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        clearFieldError(field);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    field.classList.add('error');
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.color = 'var(--error-color)';
    errorDiv.style.fontSize = '0.875rem';
    errorDiv.style.marginTop = '0.25rem';
    
    field.parentNode.appendChild(errorDiv);
}

function clearFieldError(field) {
    field.classList.remove('error');
    const errorMessage = field.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

// ===== Gallery =====
function initializeGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            // Create lightbox effect
            createLightbox(this);
        });
    });
}

function createLightbox(item) {
    // Create lightbox elements
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        cursor: pointer;
    `;
    
    const content = item.querySelector('.gallery-overlay').innerHTML;
    const image = item.querySelector('.gallery-image i').cloneNode(true);
    
    image.style.cssText = `
        font-size: 8rem;
        color: white;
        margin-bottom: 2rem;
    `;
    
    const contentDiv = document.createElement('div');
    contentDiv.innerHTML = content;
    contentDiv.style.cssText = `
        color: white;
        text-align: center;
        max-width: 500px;
        padding: 2rem;
    `;
    
    lightbox.appendChild(image);
    lightbox.appendChild(contentDiv);
    
    // Add close button
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.style.cssText = `
        position: absolute;
        top: 20px;
        right: 20px;
        background: none;
        border: none;
        color: white;
        font-size: 2rem;
        cursor: pointer;
        transition: transform 0.3s ease;
    `;
    
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.transform = 'rotate(90deg)';
    });
    
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.transform = 'rotate(0deg)';
    });
    
    lightbox.appendChild(closeBtn);
    
    // Add to body and handle close
    document.body.appendChild(lightbox);
    
    const closeLightbox = () => {
        lightbox.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(lightbox);
        }, 300);
    };
    
    lightbox.addEventListener('click', closeLightbox);
    closeBtn.addEventListener('click', closeLightbox);
    
    // Animate in
    setTimeout(() => {
        lightbox.style.opacity = '1';
        lightbox.style.transition = 'opacity 0.3s ease';
    }, 10);
}

// ===== Stats Counter =====
function initializeStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    
    const countUp = (stat) => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCount = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.ceil(current);
                requestAnimationFrame(updateCount);
            } else {
                stat.textContent = target;
            }
        };
        
        updateCount();
    };
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                countUp(entry.target);
            }
        });
    }, observerOptions);
    
    stats.forEach(stat => observer.observe(stat));
}

// ===== Back to Top Button =====
function initializeBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== Newsletter Form =====
function initializeNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = newsletterForm.querySelector('input').value;
            
            if (!email) {
                showNotification('يرجى إدخال بريدك الإلكتروني', 'error');
                return;
            }
            
            // Show loading state
            const button = newsletterForm.querySelector('button');
            const originalHTML = button.innerHTML;
            button.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            button.disabled = true;
            
            // Simulate subscription
            setTimeout(() => {
                showNotification('تم الاشتراك في النشرة البريدية بنجاح!', 'success');
                newsletterForm.reset();
                button.innerHTML = originalHTML;
                button.disabled = false;
            }, 1000);
        });
    }
}

// ===== Package Selection =====
function initializePackageSelection() {
    // This function is called from HTML onclick
    window.selectPackage = function(packageType) {
        const form = document.getElementById('bookingForm');
        const packageSelect = document.getElementById('package');
        
        if (form && packageSelect) {
            packageSelect.value = packageType;
            
            // Scroll to contact form
            document.getElementById('contact').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
            
            // Highlight the form
            form.style.animation = 'pulse 1s ease-in-out';
            setTimeout(() => {
                form.style.animation = '';
            }, 1000);
            
            showNotification(`تم اختيار باقة ${getPackageName(packageType)}`, 'success');
        }
    };
}

function getPackageName(packageType) {
    const names = {
        'classic': 'كلاسيك',
        'premium': 'مميزة',
        'vip': 'VIP'
    };
    return names[packageType] || packageType;
}

// ===== Date Validation =====
function initializeDateValidation() {
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput && checkoutInput) {
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        checkinInput.min = today;
        checkoutInput.min = today;
        
        // Update checkout minimum date when checkin changes
        checkinInput.addEventListener('change', function() {
            const checkinDate = new Date(this.value);
            const nextDay = new Date(checkinDate);
            nextDay.setDate(nextDay.getDate() + 1);
            checkoutInput.min = nextDay.toISOString().split('T')[0];
            
            // Clear checkout if it's before new minimum
            if (checkoutInput.value && new Date(checkoutInput.value) <= checkinDate) {
                checkoutInput.value = '';
            }
        });
    }
}

// ===== Smooth Scrolling =====
function initializeSmoothScrolling() {
    // Add smooth scrolling to all anchor links
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ===== Accessibility =====
function initializeAccessibility() {
    // Add keyboard navigation for gallery
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach((item, index) => {
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', `صورة معرض ${index + 1}`);
        
        item.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                item.click();
            }
        });
    });
    
    // Add ARIA labels for form validation
    const requiredFields = document.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        field.setAttribute('aria-required', 'true');
    });
    
    // Add skip to content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'تخطي إلى المحتوى الرئيسي';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--primary-color);
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 10000;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });
    
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
}

// ===== Notification System =====
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        opacity: 0;
        transition: opacity 0.3s ease, transform 0.3s ease;
        font-weight: 500;
        max-width: 90%;
        text-align: center;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(-50%) translateY(-20px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

function getNotificationColor(type) {
    const colors = {
        'success': 'var(--success-color)',
        'error': 'var(--error-color)',
        'warning': 'var(--warning-color)',
        'info': 'var(--accent-color)'
    };
    return colors[type] || colors.info;
}

// ===== Utility Functions =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== Performance Optimization =====
// Lazy loading for images (when actual images are added)
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        img.classList.add('lazy');
        imageObserver.observe(img);
    });
}

// ===== Error Handling =====
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // You could send this to an error tracking service
});

// Add CSS for error states
const errorStyles = document.createElement('style');
errorStyles.textContent = `
    .error {
        border-color: var(--error-color) !important;
        box-shadow: 0 0 0 3px rgba(225, 112, 85, 0.1) !important;
    }
    
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
    }
    
    .skip-link:focus {
        top: 6px;
    }
`;
document.head.appendChild(errorStyles);
