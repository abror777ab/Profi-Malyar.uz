// Language translations
const translations = {
    ru: {
        logo: "ПРОФИ МАЛЯР",
        contact: "Связаться",
        "hero-title": "Профессиональные малярные услуги высшего качества",
        "hero-description": "Мы предоставляем качественные малярные услуги с использованием современного оборудования и профессиональных материалов. Гарантируем долговечность и безупречный результат.",
        "hero-btn": "Заказать услугу",
        "about-title": "О нашем мастере",
        "about-text1": "Наш мастер имеет более 15 лет опыта в сфере малярных работ. Специализируется на высококачественной покраске различных поверхностей с использованием современных технологий и материалов.",
        "about-text2": "Мы гарантируем профессиональный подход к каждому проекту, соблюдение сроков и использование только качественных материалов ведущих производителей.",
        projects: "Проектов",
        experience: "Лет опыта",
        guarantee: "Гарантия",
        "services-title": "Наши услуги",
        "service1-title": "Q4 Высший уровень качества подготовки поверхности",
        "service1-desc": "Профессиональная подготовка поверхности по стандарту Q4 обеспечивает идеально гладкую поверхность для последующей покраски.",
        "service2-title": "Безвоздушная покраска",
        "service2-desc": "Современная технология безвоздушного распыления обеспечивает равномерное покрытие и экономию материалов при высокой скорости работы.",
        "service3-title": "Низкозернистое механизированное нанесение",
        "service3-desc": "Специальная технология нанесения обеспечивает идеально гладкую текстуру и профессиональный внешний вид готовой поверхности.",
        order: "Заказать услугу",
        footer: "&copy; 2025 Профи Маляр. Все права защищены.",
        "contact-title": "Контактная информация",
        address: "г. Ташкент, Узбекистан",
        "contact-note": "Звоните в любое время с 8:00 до 20:00"
    },
    uz: {
        logo: "PROFI MALYAR",
        contact: "Bog'lanish",
        "hero-title": "Yuqori sifatli professional bo'yoqchilik xizmatlari",
        "hero-description": "Biz zamonaviy uskunalar va professional materiallar yordamida sifatli bo'yoqchilik xizmatlarini taqdim etamiz. Chidamlilik va mukammal natijaga kafolat beramiz.",
        "hero-btn": "Xizmat buyurtma qilish",
        "about-title": "Bizning ustamiz haqida",
        "about-text1": "Bizning ustamiz bo'yoqchilik sohasida 15 yildan ortiq tajribaga ega. Zamonaviy texnologiyalar va materiallar yordamida turli xil sirtlarni yuqori sifatda bo'yashda ixtisoslashgan.",
        "about-text2": "Har bir loyihaga professional yondashuv, muddatlarni saqlash va faqat yetakchi ishlab chiqaruvchilarning sifatli materiallarini ishlatishga kafolat beramiz.",
        projects: "Loyihalar",
        experience: "Yillik tajriba",
        guarantee: "Kafolat",
        "services-title": "Bizning xizmatlarimiz",
        "service1-title": "Q4 Sirt tayyorlashning eng yuqori sifat darajasi",
        "service1-desc": "Q4 standartiga muvofiq professional sirt tayyorlash keyingi bo'yash uchun mukammal silliq sirtni ta'minlaydi.",
        "service2-title": "Havosiz bo'yash",
        "service2-desc": "Zamonaviy havosiz purkash texnologiyasi yuqori tezlikda ishlashda bir tekis qoplama va material tejashni ta'minlaydi.",
        "service3-title": "Mayda donli mexaniklashtirilgan qo'llash",
        "service3-desc": "Maxsus qo'llash texnologiyasi mukammal silliq tekstura va tayyor sirtning professional ko'rinishini ta'minlaydi.",
        order: "Xizmat buyurtma qilish",
        footer: "&copy; 2025 Profi Malyar. Barcha huquqlar himoyalangan.",
        "contact-title": "Aloqa ma'lumotlari",
        address: "Toshkent sh., O'zbekiston",
        "contact-note": "8:00 dan 20:00 gacha istalgan vaqtda qo'ng'iroq qiling"
    }
};

let currentLang = 'ru';

// Language switcher functionality
function switchLanguage(lang) {
    currentLang = lang;
    
    // Update active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        }
    });
    
    // Update all translatable elements
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.dataset.translate;
        if (translations[lang] && translations[lang][key]) {
            if (element.innerHTML.includes('&copy;')) {
                element.innerHTML = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
    
    // Update document language
    document.documentElement.lang = lang;
    
    // Update page title
    if (lang === 'uz') {
        document.title = "Professional bo'yoqchilik xizmatlari";
    } else {
        document.title = "Профессиональные малярные услуги";
    }
    
    // Save language preference
    localStorage.setItem('preferredLanguage', lang);
}

// Contact modal functionality
function showContact() {
    document.getElementById('contactModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function hideContact() {
    document.getElementById('contactModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Smooth scroll functionality
function smoothScrollTo(targetId) {
    const element = document.getElementById(targetId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.service-card, .about-content, .stat');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('fade-in');
        }
    });
}

// Initialize the website
function init() {
    // Load saved language preference
    const savedLang = localStorage.getItem('preferredLanguage') || 'ru';
    switchLanguage(savedLang);
    
    // Language switcher event listeners
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            switchLanguage(e.target.dataset.lang);
        });
    });
    
    // Contact button event listeners
    document.querySelectorAll('.contact-btn, .hero-btn').forEach(btn => {
        btn.addEventListener('click', showContact);
    });
    
    // Modal close functionality
    const modal = document.getElementById('contactModal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.addEventListener('click', hideContact);
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideContact();
        }
    });
    
    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hideContact();
        }
    });
    
    // Scroll animations
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on load
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            smoothScrollTo(targetId);
        });
    });
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

// Add some interactive effects
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        } else {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        }
    });
});