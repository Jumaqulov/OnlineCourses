// DOM Elements
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollIndicator = document.querySelector('.scroll-indicator');
const navbar = document.querySelector('.navbar');

// Initialize Lucide icons
document.addEventListener('DOMContentLoaded', function () {
    lucide.createIcons();
});

// Mobile Navigation Toggle
navToggle.addEventListener('click', function () {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll indicator functionality
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function () {
        const featuresSection = document.querySelector('#features');
        if (featuresSection) {
            featuresSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// Navbar background on scroll
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;

    if (scrolled > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Add fade-in animation to elements
const animateElements = document.querySelectorAll('.feature-card, .process-step, .pricing-card');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Counter animation for stats
function animateCounter(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);

        if (element.textContent.includes('k') || element.textContent.includes('K')) {
            element.textContent = '₽' + current + 'k';
        } else if (element.textContent.includes('%')) {
            element.textContent = current + '%';
        } else {
            element.textContent = current.toLocaleString('ru-RU') + '+';
        }

        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Initialize counter animation when stats come into view
const statsObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                if (text.includes('2,500')) {
                    animateCounter(stat, 0, 2500, 2000);
                } else if (text.includes('120k')) {
                    animateCounter(stat, 0, 120, 1500);
                } else if (text.includes('95%')) {
                    animateCounter(stat, 0, 95, 1800);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// Parallax effect for hero section
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-card');

    parallaxElements.forEach((element, index) => {
        const speed = (index + 1) * 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Button click animations
function addRippleEffect(button) {
    button.addEventListener('click', function (e) {
        const ripple = document.createElement('div');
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
}

// Add ripple effect to buttons
const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline');
buttons.forEach(button => {
    addRippleEffect(button);
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .btn-primary, .btn-secondary, .btn-outline {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);

// Form handling (for CTA buttons)
const mainCta = document.getElementById('mainCta');
const watchDemo = document.getElementById('watchDemo');
const pricingButtons = document.querySelectorAll('.pricing-btn');

if (mainCta) {
    mainCta.addEventListener('click', function (e) {
        e.preventDefault();
        // Add your form/modal logic here
        showNotification('Спасибо за интерес! Мы свяжемся с вами в ближайшее время.', 'success');
    });
}

if (watchDemo) {
    watchDemo.addEventListener('click', function (e) {
        e.preventDefault();
        // Add your demo video logic here
        showNotification('Демо-видео будет доступно в ближайшее время!', 'info');
    });
}

pricingButtons.forEach(button => {
    button.addEventListener('click', function (e) {
        e.preventDefault();
        const planName = this.closest('.pricing-card').querySelector('.pricing-title').textContent;
        showNotification(`Вы выбрали тариф "${planName}". Переходим к оформлению...`, 'success');
    });
});

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

    // Add notification styles
    const notificationStyles = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            z-index: 10000;
            padding: 16px 24px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            backdrop-filter: blur(10px);
            transform: translateX(400px);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            max-width: 400px;
            font-weight: 500;
        }
        
        .notification-success {
            background: rgba(16, 185, 129, 0.95);
            color: white;
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .notification-info {
            background: rgba(79, 70, 229, 0.95);
            color: white;
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .notification-warning {
            background: rgba(245, 158, 11, 0.95);
            color: white;
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: inherit;
            font-size: 24px;
            cursor: pointer;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            transition: background-color 0.2s;
        }
        
        .notification-close:hover {
            background: rgba(255, 255, 255, 0.2);
        }
    `;

    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'notification-styles';
        styleSheet.textContent = notificationStyles;
        document.head.appendChild(styleSheet);
    }

    // Add to DOM
    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    // Auto hide after 5 seconds
    const autoHideTimeout = setTimeout(() => {
        hideNotification(notification);
    }, 5000);

    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        clearTimeout(autoHideTimeout);
        hideNotification(notification);
    });
}

function hideNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// Scroll progress indicator
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.innerHTML = '<div class="scroll-progress-bar"></div>';

    const progressStyles = `
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 4px;
            background: rgba(255, 255, 255, 0.1);
            z-index: 9999;
            backdrop-filter: blur(10px);
        }
        
        .scroll-progress-bar {
            height: 100%;
            background: linear-gradient(90deg, #667eea, #764ba2);
            width: 0%;
            transition: width 0.1s ease;
        }
    `;

    if (!document.querySelector('#scroll-progress-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'scroll-progress-styles';
        styleSheet.textContent = progressStyles;
        document.head.appendChild(styleSheet);
    }

    document.body.appendChild(progressBar);

    // Update progress on scroll
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;

        const progressBarElement = document.querySelector('.scroll-progress-bar');
        if (progressBarElement) {
            progressBarElement.style.width = Math.min(scrollPercent, 100) + '%';
        }
    });
}

// Initialize scroll progress
createScrollProgress();

// Typing animation for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Advanced scroll animations
const advancedObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const element = entry.target;

            // Add stagger delay for grid items
            if (element.classList.contains('feature-card') || element.classList.contains('pricing-card')) {
                const siblings = [...element.parentNode.children];
                const index = siblings.indexOf(element);
                const delay = index * 100;

                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0) scale(1)';
                }, delay);
            } else {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }

            advancedObserver.unobserve(element);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Initialize advanced animations
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.feature-card, .pricing-card, .process-step');

    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px) scale(0.9)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        advancedObserver.observe(el);
    });
});

// Dynamic gradient animation
function animateGradients() {
    const gradientElements = document.querySelectorAll('.gradient-blob');

    gradientElements.forEach((blob, index) => {
        setInterval(() => {
            const hue = (Date.now() * 0.01 + index * 120) % 360;
            const color1 = `hsl(${hue}, 70%, 60%)`;
            const color2 = `hsl(${(hue + 60) % 360}, 70%, 70%)`;
            blob.style.background = `linear-gradient(45deg, ${color1}, ${color2})`;
        }, 100);
    });
}

// Initialize gradient animation
animateGradients();

// Mouse follow effect for hero section
let mouseX = 0;
let mouseY = 0;
let ballX = 0;
let ballY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateMouseFollower() {
    const distX = mouseX - ballX;
    const distY = mouseY - ballY;

    ballX += distX * 0.1;
    ballY += distY * 0.1;

    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach((card, index) => {
        const speed = (index + 1) * 0.02;
        const x = (ballX - window.innerWidth / 2) * speed;
        const y = (ballY - window.innerHeight / 2) * speed;

        card.style.transform += ` translate3d(${x}px, ${y}px, 0)`;
    });

    requestAnimationFrame(animateMouseFollower);
}

// Start mouse follower animation
animateMouseFollower();

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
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

// Throttled scroll handler
const throttledScrollHandler = throttle(() => {
    const scrolled = window.pageYOffset;

    // Parallax effect for floating cards
    const floatingCards = document.querySelectorAll('.floating-card');
    floatingCards.forEach((card, index) => {
        const speed = (index + 1) * 0.3;
        const yPos = -(scrolled * speed);
        card.style.transform = `translateY(${yPos}px)`;
    });

    // Update navbar
    if (scrolled > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, 16); // ~60fps

window.addEventListener('scroll', throttledScrollHandler);

// Add navbar scrolled styles
const navbarScrollStyles = `
    .navbar.scrolled {
        background: rgba(255, 255, 255, 0.98) !important;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1) !important;
    }
`;

if (!document.querySelector('#navbar-scroll-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'navbar-scroll-styles';
    styleSheet.textContent = navbarScrollStyles;
    document.head.appendChild(styleSheet);
}

// Load animations
window.addEventListener('load', () => {
    // Hide loading screen if exists
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }

    // Start hero animations
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.animation = 'fadeInUp 1s ease 0.2s both';
    }

    const heroDescription = document.querySelector('.hero-description');
    if (heroDescription) {
        heroDescription.style.animation = 'fadeInUp 1s ease 0.4s both';
    }

    const heroCta = document.querySelector('.hero-cta');
    if (heroCta) {
        heroCta.style.animation = 'fadeInUp 1s ease 0.6s both';
    }
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
});

// Console message for developers
console.log('%c🚀 DigitalPro Landing Page', 'color: #667eea; font-size: 24px; font-weight: bold;');
console.log('%cДобро пожаловать в консоль разработчика!', 'color: #764ba2; font-size: 16px;');
console.log('%cЕсли вы видите это сообщение, значит вы разбираетесь в веб-разработке. Мы всегда ищем талантливых разработчиков!', 'color: #666; font-size: 14px;');