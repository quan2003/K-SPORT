/* ============================================
   KARATEPRO LANDING PAGE — JavaScript
   Smooth scroll, mobile nav, QR popup, 
   scroll animations, active nav highlight
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // --- Elements ---
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const buyButtons = document.querySelectorAll('.btn-buy');
    const qrPopup = document.getElementById('qrPopup');
    const popupClose = document.getElementById('popupClose');
    const packageName = document.getElementById('packageName');
    const packagePrice = document.getElementById('packagePrice');

    // --- Product Screenshot Slider ---
    const sliderTrack = document.getElementById('sliderTrack');
    if (sliderTrack) {
        const slides = sliderTrack.querySelectorAll('.slide');
        const totalSlides = slides.length;
        let currentSlide = 0;

        setInterval(() => {
            currentSlide = (currentSlide + 1) % totalSlides;
            sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        }, 2500);
    }

    // --- Navbar scroll effect ---
    function handleNavScroll() {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', handleNavScroll);
    handleNavScroll();

    // --- Mobile menu toggle ---
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
        });
    });

    // Close mobile menu on outside click
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
        }
    });

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // --- Active nav highlight on scroll ---
    const sections = document.querySelectorAll('section[id]');
    function highlightNav() {
        const scrollY = window.scrollY + 120;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (link) {
                if (scrollY >= top && scrollY < top + height) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            }
        });
    }
    window.addEventListener('scroll', highlightNav);

    // --- QR Payment Popup ---
    const packages = {
        license: {
            name: 'License theo giải',
            price: '400.000 VNĐ'
        },
        support: {
            name: 'Hỗ trợ Online toàn giải',
            price: '800.000 VNĐ'
        }
    };

    buyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const pkg = btn.dataset.package;
            const info = packages[pkg] || packages.license;
            packageName.textContent = info.name;
            packagePrice.textContent = info.price;
            qrPopup.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    function closePopup() {
        qrPopup.classList.remove('active');
        document.body.style.overflow = '';
    }

    popupClose.addEventListener('click', closePopup);
    qrPopup.addEventListener('click', (e) => {
        if (e.target === qrPopup) closePopup();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closePopup();
    });

    // --- Copy to clipboard ---
    const copyBtn = document.querySelector('.copy-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const text = 'KTGIAI + Số điện thoại';
            navigator.clipboard.writeText(text).then(() => {
                const icon = copyBtn.querySelector('i');
                icon.className = 'fas fa-check';
                copyBtn.style.color = '#10b981';
                setTimeout(() => {
                    icon.className = 'fas fa-copy';
                    copyBtn.style.color = '';
                }, 2000);
            });
        });
    }

    // --- Intersection Observer for scroll animations ---
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe animated elements
    const animatedElements = document.querySelectorAll(
        '.feature-card, .match-feature-card, .export-card, .workflow-step'
    );
    animatedElements.forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.08}s`;
        observer.observe(el);
    });

    // --- Stagger animation reset per section ---
    document.querySelectorAll('.features-grid, .match-features, .export-grid, .workflow-steps').forEach(container => {
        const children = container.querySelectorAll('.feature-card, .match-feature-card, .export-card, .workflow-step');
        children.forEach((el, i) => {
            el.style.transitionDelay = `${i * 0.1}s`;
        });
    });

});
