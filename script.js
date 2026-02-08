// Dark Mode Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check localStorage for theme preference
const savedTheme = localStorage.getItem('theme') || 'light';
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.querySelector('.theme-icon').textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDarkMode = body.classList.contains('dark-mode');
    themeToggle.querySelector('.theme-icon').textContent = isDarkMode ? '☀️' : '🌙';
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
});

// Language Toggle
const languageToggle = document.getElementById('languageToggle');
let currentLanguage = localStorage.getItem('language') || 'ar';

// Set initial language
setLanguage(currentLanguage);

languageToggle.addEventListener('click', () => {
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    localStorage.setItem('language', currentLanguage);
    setLanguage(currentLanguage);
});

function setLanguage(lang) {
    const isEnglish = lang === 'en';
    
    // Update HTML direction and language
    document.documentElement.lang = lang;
    document.documentElement.dir = isEnglish ? 'ltr' : 'rtl';
    
    // Update all translatable elements
    document.querySelectorAll('[data-ar][data-en]').forEach(element => {
        const text = isEnglish ? element.getAttribute('data-en') : element.getAttribute('data-ar');
        if (element.tagName === 'BUTTON' || element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            if (element.hasAttribute('placeholder')) {
                element.placeholder = text;
            } else {
                element.textContent = text;
            }
        } else if (element.tagName === 'P' && element.getAttribute('data-ar')) {
            element.textContent = text;
        } else {
            element.textContent = text;
        }
    });

    // Update form placeholders
    document.querySelectorAll('[data-en-placeholder]').forEach(element => {
        const text = isEnglish ? element.getAttribute('data-en-placeholder') : element.getAttribute('placeholder');
        element.placeholder = text;
    });

    // Update language button text
    languageToggle.querySelector('.lang-text').textContent = isEnglish ? 'AR' : 'EN';
}

// Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');

menuToggle.addEventListener('click', function() {
    menuToggle.classList.toggle('active');
    sidebar.classList.toggle('active');
});

// Close sidebar when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        sidebar.classList.remove('active');
    });
});

// Close sidebar when clicking outside
document.addEventListener('click', function(event) {
    const isClickInsideSidebar = sidebar.contains(event.target);
    const isClickOnToggle = menuToggle.contains(event.target);
    
    if (!isClickInsideSidebar && !isClickOnToggle && sidebar.classList.contains('active')) {
        menuToggle.classList.remove('active');
        sidebar.classList.remove('active');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
document.querySelector('.cv-link').addEventListener('click', function () {
    const link = document.createElement('a');
    link.href = 'Ehsan_cv.pdf';
    link.download = 'Ehsan_CV';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
});



// Button click animation
const primaryButtons = document.querySelectorAll('.btn-primary');
if (primaryButtons.length > 0 && primaryButtons[0].type !== 'submit') {
    primaryButtons[0].addEventListener('click', function(e) {
        e.preventDefault();
        const message = currentLanguage === 'ar' 
            ? 'شكراً لك على اهتمامك! تحقق من قسم التواصل لإرسال رسالة.'
            : 'Thank you for your interest! Check the contact section to send a message.';
        alert(message);
    });
}

// Form submission
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const message = currentLanguage === 'ar'
        ? 'شكراً لك على الرسالة! سيتم الرد عليك قريباً.'
        : 'Thank you for your message! We will reply to you soon.';
    alert(message);
    this.reset();
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-card, .stat, .info-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(124, 58, 237, 0.3)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(124, 58, 237, 0.2)';
    }
});
