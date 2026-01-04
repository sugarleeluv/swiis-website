// Navbar scroll effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.9)';
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observe pricing cards
document.querySelectorAll('.pricing-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// 3D Interactive Effects for Service Cards
document.querySelectorAll('.service-card').forEach(card => {
    const service3d = card.querySelector('.service-3d');
    const container = service3d.querySelector('div[class*="container"]');

    if (container) {
        card.addEventListener('mouseenter', () => {
            container.style.animationPlayState = 'paused';
        });

        card.addEventListener('mouseleave', () => {
            container.style.animationPlayState = 'running';
        });

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            container.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
    }
});

// Enhanced Smart Bin Animation
const smartBin = document.querySelector('.smart-bin');
const wasteItems = document.querySelectorAll('.waste-item');
const compartments = document.querySelectorAll('.compartment');

// Animate waste items falling into compartments
function animateWasteSorting() {
    wasteItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.animation = 'none';
            item.style.transform = 'translateY(200px)';
            item.style.opacity = '0';

            setTimeout(() => {
                item.style.animation = '';
                item.style.transform = '';
                item.style.opacity = '1';
            }, 1000);
        }, index * 700);
    });
}

// Repeat animation every 3 seconds
setInterval(animateWasteSorting, 3000);

// Add glow effect to compartments when waste is sorted
wasteItems.forEach((item, index) => {
    item.addEventListener('animationiteration', () => {
        if (compartments[index]) {
            compartments[index].style.boxShadow = '0 0 20px rgba(107, 159, 107, 0.6)';
            setTimeout(() => {
                compartments[index].style.boxShadow = '';
            }, 500);
        }
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroAnimation = document.querySelector('.hero-animation');

    if (heroAnimation && scrolled < window.innerHeight) {
        heroAnimation.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroAnimation.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
    }
});

// Dynamic particle generation
function createParticle() {
    const particlesContainer = document.querySelector('.particles');
    if (!particlesContainer) return;

    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 2 + 's';
    particle.style.animationDuration = (Math.random() * 2 + 3) + 's';

    particlesContainer.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 5000);
}

// Create particles periodically
setInterval(createParticle, 2000);

// Pricing card hover effect enhancement
document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transition = 'all 0.3s ease';
    });
});

// Add click effect to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple effect styles dynamically
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Counter animation for pricing
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Animate counters when pricing section is visible
const pricingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const priceElements = entry.target.querySelectorAll('.amount');
            priceElements.forEach(el => {
                const text = el.textContent;
                if (!isNaN(text)) {
                    const target = parseInt(text);
                    el.textContent = '0';
                    animateCounter(el, target);
                }
            });
            pricingObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const pricingSection = document.querySelector('.pricing');
if (pricingSection) {
    pricingObserver.observe(pricingSection);
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Console welcome message
console.log('%cSWIIS - Smart Waste Integrated Intelligence', 'color: #6B9F6B; font-size: 20px; font-weight: bold;');
console.log('%cThank you for visiting our landing page!', 'color: #B0B0B0; font-size: 14px;');



// Scroll Indicator & ScrollSpy
const scrollIndicator = document.querySelector('.scroll-indicator');
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Fade out scroll indicator
    if (scrollIndicator) {
        if (currentScroll > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.transition = 'opacity 0.3s ease';
        } else {
            scrollIndicator.style.opacity = '1';
        }
    }

    // ScrollSpy
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Language Translations
const translations = {
    id: {
        'nav.home': 'Beranda',
        'nav.about': 'Tentang Kami',
        'nav.pricing': 'Harga',
        'nav.pricing': 'Harga',
        'nav.blog': 'Blog',
        'nav.services': 'Layanan',
        'nav.contact': 'Kontak',
        'nav.products': 'Produk',
        'hero.title1': 'Smart Waste Intelligence',
        'hero.title2': 'Integrated System',
        'hero.subtitle': 'Revolusi Pengelolaan Sampah dengan Teknologi AI untuk Masa Depan yang Lebih Bersih',
        'hero.contact': 'Hubungi Kami',
        'hero.learn': 'Pelajari Lebih Lanjut',
        'intelligence.title': 'Kecerdasan Limbah untuk Masa Depan',
        'intelligence.subtitle': 'SWIIS mengubah limbah menjadi data terstruktur melalui sistem berbasis AI dan data real-time yang memungkinkan operasi lebih cerdas dan dampak keberlanjutan yang terukur.',
        'products.title': 'Ekosistem Produk SWIIS',
        'products.subtitle': 'Satu ekosistem terintegrasi. Dibangun untuk operasi dunia nyata.',
        'services.title': 'Layanan Kami',
        'services.subtitle': 'Teknologi Canggih untuk Pengelolaan Sampah yang Lebih Efisien',
        'services.sorting': 'Sortir Berbasis AI',
        'services.sortingDesc': 'Teknologi AI pintar yang mengubah penyortiran sampah menjadi proses yang lebih cepat dan akurat.',
        'services.monitor': 'Pemantauan Real-Time',
        'services.monitorDesc': 'Tetap terkendali dengan wawasan langsung tentang kapasitas sampah dan status sistem.',
        'services.dashboardTitle': 'Dashboard & Laporan',
        'services.dashboard': 'Data yang dapat ditindaklanjuti dan wawasan karbon yang dirancang untuk keputusan berbasis keberlanjutan.',
        'services.mobileTitle': 'Aplikasi SWIIS',
        'services.mobile': 'Kelola smart bin kapan saja, di mana saja melalui antarmuka seluler yang sederhana.',
        'services.design': 'Desain Ramah Lingkungan',
        'services.designDesc': 'Dirancang dengan keberlanjutan sebagai inti menggunakan bahan ramah lingkungan dan efisiensi energi.',
        'services.iot': 'Integrasi IoT',
        'services.iotDesc': 'Konektivitas IoT yang mulus untuk kontrol yang lebih cerdas dan operasi yang dioptimalkan.',
        'pricing.title': 'Harga',
        'pricing.subtitle': 'Harga Transparan dan Sederhana',
        'pricing.unit': 'Per Unit',
        'pricing.million': 'juta',
        'pricing.1unit': '1 Unit Smart Bin',
        'pricing.support': 'Dukungan Teknis',
        'pricing.setup': 'Instalasi & Pengaturan',
        'pricing.select': 'Pesan Sekarang',
        'form.title': 'Formulir Biodata',
        'form.subtitle': 'Silakan lengkapi data berikut untuk melanjutkan pemesanan',
        'form.selected': 'Paket Terpilih:',
        'form.firstName': 'Nama Depan *',
        'form.lastName': 'Nama Belakang *',
        'form.email': 'Email *',
        'form.phone': 'Nomor Telepon *',
        'form.company': 'Nama Perusahaan *',
        'form.position': 'Jabatan *',
        'form.address': 'Alamat Perusahaan *',
        'form.message': 'Pesan/Kebutuhan Tambahan',
        'form.cancel': 'Batal',
        'form.submit': 'Kirim',
        'about.title': 'Tentang SWIIS',
        'about.description1': 'SWIIS (Smart Waste Integrated Intelligence) adalah perusahaan B2B yang berdedikasi untuk merevolusi pengelolaan sampah melalui teknologi AI yang inovatif.',
        'about.description2': 'Produk unggulan kami, Smart Bin, secara otomatis memilah sampah berdasarkan kategori menggunakan kecerdasan buatan canggih, membuat pengelolaan sampah lebih efisien dan berkelanjutan.',
        'about.description3': 'Kami berkomitmen untuk membantu bisnis mencapai tujuan keberlanjutan mereka melalui solusi teknologi cerdas yang mengurangi biaya operasional dan dampak lingkungan.',
        'footer.description': 'Smart Waste Integrated Intelligence - Solusi cerdas untuk pengelolaan sampah yang berkelanjutan.',
        'footer.contact': 'Kontak Bisnis',
        'footer.address': 'Alamat:',
        'footer.company': 'Perusahaan',
        'footer.about': 'Tentang Kami'
    },
    en: {
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.pricing': 'Pricing',
        'nav.pricing': 'Pricing',
        'nav.blog': 'Blog',
        'nav.services': 'Services',
        'nav.contact': 'Contact',
        'nav.products': 'Products',
        'hero.title1': 'Smart Waste Intelligence',
        'hero.title2': 'Integrated System',
        'hero.subtitle': 'Revolutionizing Waste Management with AI Technology for a Cleaner Future',
        'hero.contact': 'Contact Us',
        'hero.learn': 'Learn More',
        'intelligence.title': 'Waste Intelligence for the Future',
        'intelligence.subtitle': 'SWIIS transforms waste into structured intelligence through AI-driven systems and real-time data enabling smarter operations and measurable sustainability impact.',
        'products.title': 'SWIIS Product Ecosystem',
        'products.subtitle': 'One integrated ecosystem. Built for real-world operations.',
        'services.title': 'Our Services',
        'services.subtitle': 'Advanced Technology for Smarter and More Efficient Waste Management',
        'services.sorting': 'AI-Powered Sorting',
        'services.sortingDesc': 'Smart AI technology that transforms waste sorting into a faster and more accurate process.',
        'services.monitor': 'Real-Time Monitoring',
        'services.monitorDesc': 'Stay in control with live insights into waste capacity and system status.',
        'services.dashboardTitle': 'Dashboard & Reports',
        'services.dashboard': 'Actionable data and carbon insights designed for sustainability-driven decisions.',
        'services.mobileTitle': 'SWIIS Mobile App',
        'services.mobile': 'Manage smart bins anytime, anywhere through a simple mobile interface.',
        'services.design': 'Eco-Friendly Design',
        'services.designDesc': 'Designed with sustainability at its core using eco-conscious materials and energy efficiency.',
        'services.iot': 'IoT Integration',
        'services.iotDesc': 'Seamless IoT connectivity for smarter control and optimized operations.',
        'pricing.title': 'Pricing',
        'pricing.subtitle': 'Simple and Transparent Pricing',
        'pricing.unit': 'Per Unit',
        'pricing.million': 'million',
        'pricing.1unit': '1 Smart Bin Unit',
        'pricing.support': 'Technical Support',
        'pricing.setup': 'Setup & Installation',
        'pricing.select': 'Order Now',
        'form.title': 'Biodata Form',
        'form.subtitle': 'Please complete the following information to proceed with your order',
        'form.selected': 'Selected Package:',
        'form.firstName': 'First Name *',
        'form.lastName': 'Last Name *',
        'form.email': 'Email *',
        'form.phone': 'Phone Number *',
        'form.company': 'Company Name *',
        'form.position': 'Position *',
        'form.address': 'Company Address *',
        'form.message': 'Message/Additional Requirements',
        'form.cancel': 'Cancel',
        'form.submit': 'Submit',
        'about.title': 'About SWIIS',
        'about.description1': 'SWIIS (Smart Waste Integrated Intelligence) is a B2B company dedicated to revolutionizing waste management through innovative AI-powered technology.',
        'about.description2': 'Our flagship product, the Smart Bin, automatically sorts waste by category using advanced artificial intelligence, making waste management more efficient and sustainable.',
        'about.description3': 'We are committed to helping businesses achieve their sustainability goals through smart technology solutions that reduce operational costs and environmental impact.',
        'footer.description': 'Smart Waste Integrated Intelligence - Smart solutions for sustainable waste management.',
        'footer.contact': 'Business Contact',
        'footer.address': 'Address:',
        'footer.company': 'Company',
        'footer.about': 'About Us'
    },
    zh: {
        'nav.home': '首页',
        'nav.about': '关于',
        'nav.pricing': '价格',
        'nav.pricing': '价格',
        'nav.blog': '博客',
        'nav.services': '服务',
        'nav.contact': '联系',
        'nav.products': '产品',
        'hero.title1': '智能废物智能',
        'hero.title2': '集成系统',
        'hero.subtitle': '用人工智能技术革新废物管理，共创更清洁的未来',
        'hero.contact': '联系我们',
        'hero.learn': '了解更多',
        'intelligence.title': '未来的废物智能',
        'intelligence.subtitle': 'SWIIS通过AI驱动系统和实时数据将废物转化为结构化智能，实现更智能的运营和可衡量的可持续影响。',
        'products.title': 'SWIIS产品生态系统',
        'products.subtitle': '一个集成的生态系统。专为实际运营而打造。',
        'services.title': '我们的产品优势',
        'services.subtitle': '先进技术，更高效的废物管理',
        'services.sorting': 'AI驱动分类',
        'services.sortingDesc': '智能AI技术将垃圾分类转变为更快、更准确的过程。',
        'services.monitor': '实时监控',
        'services.monitorDesc': '通过实时洞察垃圾容量和系统状态，保持掌控。',
        'services.dashboardTitle': '仪表板和报告',
        'services.dashboard': '专为可持续发展决策设计的可操作数据和碳排放洞察。',
        'services.mobileTitle': 'SWIIS移动应用',
        'services.mobile': '通过简单的移动界面随时随地管理智能垃圾桶。',
        'services.design': '环保设计',
        'services.designDesc': '以可持续性为核心设计，使用环保材料和节能系统。',
        'services.iot': '物联网集成',
        'services.iotDesc': '无缝物联网连接，实现更智能的控制和优化的运营。',
        'pricing.title': '价格',
        'pricing.subtitle': '简单透明的价格',
        'pricing.unit': '每单位',
        'pricing.million': '百万',
        'pricing.1unit': '1台智能垃圾桶',
        'pricing.support': '技术支持',
        'pricing.setup': '安装与设置',
        'pricing.select': '立即订购',
        'form.title': '个人资料表',
        'form.subtitle': '请填写以下信息以继续您的订单',
        'form.selected': '已选方案:',
        'form.firstName': '名 *',
        'form.lastName': '姓 *',
        'form.email': '电子邮件 *',
        'form.phone': '电话号码 *',
        'form.company': '公司名称 *',
        'form.position': '职位 *',
        'form.address': '公司地址 *',
        'form.message': '留言/其他需求',
        'form.cancel': '取消',
        'form.submit': '提交',
        'about.title': '关于SWIIS',
        'about.description1': 'SWIIS（智能废物集成智能）是一家B2B公司，致力于通过创新的AI驱动技术彻底改变废物管理。',
        'about.description2': '我们的旗舰产品智能垃圾桶使用先进的人工智能自动按类别分类废物，使废物管理更加高效和可持续。',
        'about.description3': '我们致力于通过智能技术解决方案帮助企业实现可持续发展目标，降低运营成本和对环境的影响。',
        'footer.description': '智能废物集成智能 - 可持续废物管理的智能解决方案。',
        'footer.contact': '业务联系',
        'footer.address': '地址：',
        'footer.company': '公司',
        'footer.about': '关于我们'
    }
};

// Current language
let currentLang = localStorage.getItem('language') || 'en';

// Language Switcher
const langNames = {
    en: 'EN',
    id: 'ID',
    zh: '中文'
};

function switchLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);

    // Update current language display
    const langCurrent = document.getElementById('langCurrent');
    if (langCurrent) {
        langCurrent.textContent = langNames[lang] || 'EN';
    }

    // Update active option
    document.querySelectorAll('.lang-option').forEach(option => {
        option.classList.remove('active');
        if (option.dataset.lang === lang) {
            option.classList.add('active');
        }
    });

    // Update all text elements
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // Update HTML lang attribute
    document.documentElement.lang = lang;

    // Close dropdown
    const langSwitcher = document.querySelector('.language-switcher');
    if (langSwitcher) {
        langSwitcher.classList.remove('active');
    }
}

// Initialize language
document.addEventListener('DOMContentLoaded', () => {
    switchLanguage(currentLang);

    // Toggle dropdown
    const langToggle = document.getElementById('langToggle');
    const langSwitcher = document.querySelector('.language-switcher');

    if (langToggle && langSwitcher) {
        langToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            langSwitcher.classList.toggle('active');
        });
    }

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (langSwitcher && !langSwitcher.contains(e.target)) {
            langSwitcher.classList.remove('active');
        }
    });

    // Add click handlers to language options
    document.querySelectorAll('.lang-option').forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            switchLanguage(option.dataset.lang);
        });
    });

    // Ensure language switcher is visible
    if (langSwitcher) {
        langSwitcher.style.display = 'flex';
        langSwitcher.style.visibility = 'visible';
        langSwitcher.style.opacity = '1';
    }
});

// Biodata Form Functions
let selectedPackage = '';

function openBiodataForm(packageName) {
    selectedPackage = packageName;
    document.getElementById('selectedPackage').textContent = packageName;
    document.getElementById('biodataModal').classList.add('active');
    document.body.style.overflow = 'hidden';

    // Scroll to form
    setTimeout(() => {
        document.getElementById('biodataModal').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}

function closeBiodataForm() {
    document.getElementById('biodataModal').classList.remove('active');
    document.body.style.overflow = '';
    document.getElementById('biodataForm').reset();
}

// Close modal when clicking outside
document.getElementById('biodataModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'biodataModal') {
        closeBiodataForm();
    }
});

// Submit form
function submitForm(event) {
    event.preventDefault();

    // Get form values
    const formData = {
        package: selectedPackage,
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        company: document.getElementById('company').value,
        position: document.getElementById('position').value,
        address: document.getElementById('address').value,
        message: document.getElementById('message').value
    };

    // Format message (kept for reference but not using WhatsApp for now)
    const waMessage = `...`;

    // Console Log Data
    console.log('Form Submitted!', formData);

    // Show Alert
    alert(`Terima kasih ${formData.firstName}! Data Anda telah kami terima (Simulasi).`);

    // Close modal
    closeBiodataForm();

    return false;
}


// Waste Intelligence 3D Scroll Effect
const intelligenceSection = document.querySelector('.waste-intelligence');
const intelligenceContent = document.querySelector('.intelligence-content');

if (intelligenceSection && intelligenceContent) {
    window.addEventListener('scroll', () => {
        const rect = intelligenceSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Check if section is in view
        if (rect.top < windowHeight && rect.bottom > 0) {
            // Calculate progress (0 to 1) as it passes through view center
            const centerOffset = (windowHeight / 2) - (rect.top + rect.height / 2);

            // Limit rotation angle
            const rotateX = (centerOffset / windowHeight) * 30; // Max 30 degrees tilt

            // Apply 3D rotation
            intelligenceContent.style.transform = `rotateX(${rotateX}deg) translateZ(0px)`;
        }
    });
}


// Waste Intelligence Animation Trigger
const observerWaste = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const title = entry.target.querySelector('.intelligence-title');
            const subtitle = entry.target.querySelector('.intelligence-subtitle');

            if (title) title.classList.add('animate-glow-flow');
            if (subtitle) {
                // Delay subtitle reveal slightly
                setTimeout(() => {
                    subtitle.classList.add('animate-blur');
                }, 3000); // Wait for typing to nearly finish
            }

            observerWaste.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 }); // Trigger when 50% visible

if (intelligenceSection) {
    observerWaste.observe(intelligenceSection);
}


// Price Counting Animation
const pricingSectionCount = document.getElementById('pricing');
const priceCount = document.getElementById('priceCount');
let hasCounted = false;

const observerPrice = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !hasCounted) {
            hasCounted = true;
            let current = 0;
            const target = 24;
            const duration = 1500; // 1.5 seconds total
            const stepTime = Math.abs(Math.floor(duration / target));

            const timer = setInterval(() => {
                current += 1;
                if (priceCount) priceCount.textContent = current;
                if (current == target) {
                    clearInterval(timer);
                }
            }, stepTime);

            observerPrice.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

if (pricingSectionCount) {
    observerPrice.observe(pricingSectionCount);
}

