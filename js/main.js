/**
 * AI Start 2025 - Main JavaScript
 * Handles all interactive functionality
 */

'use strict';

// ========================================
// State Management
// ========================================
const state = {
    theme: localStorage.getItem('theme') || 'light',
    mobileMenuOpen: false,
    scrollPosition: 0
};

// ========================================
// DOM Elements
// ========================================
const elements = {
    navbar: document.getElementById('navbar'),
    navMenu: document.getElementById('nav-menu'),
    mobileToggle: document.getElementById('mobile-toggle'),
    themeToggle: document.getElementById('theme-toggle'),
    backToTop: document.getElementById('back-to-top'),
    navLinks: document.querySelectorAll('.nav-link')
};

// ========================================
// Theme Management
// ========================================
function initTheme() {
    // Apply saved theme
    document.documentElement.setAttribute('data-theme', state.theme);
    updateThemeIcon();
}

function toggleTheme() {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('theme', state.theme);
    updateThemeIcon();

    // Add animation
    document.documentElement.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    setTimeout(() => {
        document.documentElement.style.transition = '';
    }, 300);
}

function updateThemeIcon() {
    const icon = elements.themeToggle.querySelector('i');
    if (state.theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ========================================
// Mobile Menu
// ========================================
function toggleMobileMenu() {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    elements.navMenu.classList.toggle('active');
    elements.mobileToggle.classList.toggle('active');

    // Prevent body scroll when menu is open
    if (state.mobileMenuOpen) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function closeMobileMenu() {
    state.mobileMenuOpen = false;
    elements.navMenu.classList.remove('active');
    elements.mobileToggle.classList.remove('active');
    document.body.style.overflow = '';
}

// ========================================
// Scroll Handling
// ========================================
function handleScroll() {
    state.scrollPosition = window.pageYOffset;

    // Navbar scroll effect
    if (state.scrollPosition > 50) {
        elements.navbar.classList.add('scrolled');
    } else {
        elements.navbar.classList.remove('scrolled');
    }

    // Back to top button
    if (state.scrollPosition > 300) {
        elements.backToTop.classList.add('visible');
    } else {
        elements.backToTop.classList.remove('visible');
    }

    // Animate elements on scroll
    animateOnScroll();
}

// ========================================
// Smooth Scroll
// ========================================
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        const offsetTop = element.offsetTop - 70; // Account for fixed navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// ========================================
// Scroll Animations
// ========================================
function animateOnScroll() {
    const elements = document.querySelectorAll('.roadmap-item, .tool-card, .trend-card, .resource-category');

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const windowHeight = window.innerHeight;

        // Element is in viewport
        if (elementTop < windowHeight - 100 && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize animation styles
function initAnimations() {
    const elements = document.querySelectorAll('.roadmap-item, .tool-card, .trend-card, .resource-category');

    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
}

// ========================================
// Active Link Highlighting
// ========================================
function updateActiveLink() {
    const sections = document.querySelectorAll('.section, .hero');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (state.scrollPosition >= sectionTop && state.scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    elements.navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href').substring(1);
        if (href === current) {
            link.classList.add('active');
        }
    });
}

// ========================================
// Intersection Observer for Advanced Animations
// ========================================
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');

                // For staggered animations
                if (entry.target.classList.contains('stagger-children')) {
                    const children = entry.target.children;
                    Array.from(children).forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('animate-in');
                        }, index * 100);
                    });
                }
            }
        });
    }, observerOptions);

    // Observe elements
    const observeElements = document.querySelectorAll(
        '.tool-card, .trend-card, .resource-category, .roadmap-item'
    );
    observeElements.forEach(el => observer.observe(el));
}

// ========================================
// Loading State
// ========================================
function handlePageLoad() {
    // Remove loading class if exists
    document.body.classList.remove('loading');

    // Trigger initial animations
    setTimeout(() => {
        animateOnScroll();
    }, 100);
}

// ========================================
// Performance Optimization
// ========================================
// Throttle function for scroll events
function throttle(func, wait) {
    let timeout;
    let previous = 0;

    return function() {
        const now = Date.now();
        const remaining = wait - (now - previous);
        const context = this;
        const args = arguments;

        if (remaining <= 0 || remaining > wait) {
            if (timeout) {
                clearTimeout(timeout);
                timeout = null;
            }
            previous = now;
            func.apply(context, args);
        } else if (!timeout) {
            timeout = setTimeout(() => {
                previous = Date.now();
                timeout = null;
                func.apply(context, args);
            }, remaining);
        }
    };
}

// Debounce function for resize events
function debounce(func, wait) {
    let timeout;

    return function() {
        const context = this;
        const args = arguments;

        clearTimeout(timeout);
        timeout = setTimeout(() => {
            func.apply(context, args);
        }, wait);
    };
}

// ========================================
// Keyboard Navigation
// ========================================
function handleKeyboard(e) {
    // Close mobile menu on Escape
    if (e.key === 'Escape' && state.mobileMenuOpen) {
        closeMobileMenu();
    }

    // Theme toggle with keyboard shortcut (Ctrl/Cmd + Shift + T)
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        toggleTheme();
    }
}

// ========================================
// Analytics & Tracking (Placeholder)
// ========================================
function trackEvent(category, action, label) {
    // Placeholder for analytics tracking
    // Replace with actual analytics code (GA4, Plausible, etc.)
    if (window.gtag) {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }

    console.log('Event:', category, action, label);
}

// ========================================
// Event Listeners
// ========================================
function initEventListeners() {
    // Theme toggle
    elements.themeToggle.addEventListener('click', toggleTheme);

    // Mobile menu toggle
    elements.mobileToggle.addEventListener('click', toggleMobileMenu);

    // Navigation links
    elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href');
            smoothScroll(target);
            closeMobileMenu();

            // Track navigation
            trackEvent('Navigation', 'Click', target);
        });
    });

    // Back to top button
    elements.backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        trackEvent('Navigation', 'Back to Top', 'Button Click');
    });

    // Scroll events (throttled)
    window.addEventListener('scroll', throttle(() => {
        handleScroll();
        updateActiveLink();
    }, 100));

    // Resize events (debounced)
    window.addEventListener('resize', debounce(() => {
        // Close mobile menu on resize to desktop
        if (window.innerWidth > 768 && state.mobileMenuOpen) {
            closeMobileMenu();
        }
    }, 250));

    // Keyboard events
    document.addEventListener('keydown', handleKeyboard);

    // Page load
    window.addEventListener('load', handlePageLoad);

    // Track external links
    document.querySelectorAll('a[target="_blank"]').forEach(link => {
        link.addEventListener('click', () => {
            trackEvent('External Link', 'Click', link.href);
        });
    });
}

// ========================================
// Easter Egg
// ========================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

function checkKonamiCode(e) {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join('') === konamiSequence.join('')) {
        activateEasterEgg();
    }
}

function activateEasterEgg() {
    // Fun easter egg animation
    document.body.style.animation = 'rainbow 2s linear infinite';

    // Create style for rainbow animation
    if (!document.getElementById('easter-egg-style')) {
        const style = document.createElement('style');
        style.id = 'easter-egg-style';
        style.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }

    setTimeout(() => {
        document.body.style.animation = '';
    }, 5000);

    console.log('🎉 Easter egg activated! You found the secret!');
}

document.addEventListener('keydown', checkKonamiCode);

// ========================================
// Initialization
// ========================================
function init() {
    console.log('🚀 AI Start 2025 initialized');

    // Initialize theme
    initTheme();

    // Initialize animations
    initAnimations();

    // Initialize Intersection Observer
    if ('IntersectionObserver' in window) {
        initIntersectionObserver();
    }

    // Initialize event listeners
    initEventListeners();

    // Initial scroll check
    handleScroll();

    // Performance monitoring
    if (window.performance && window.performance.timing) {
        window.addEventListener('load', () => {
            const loadTime = window.performance.timing.domContentLoadedEventEnd -
                           window.performance.timing.navigationStart;
            console.log(`⚡ Page loaded in ${loadTime}ms`);
            trackEvent('Performance', 'Load Time', loadTime);
        });
    }
}

// Start the application when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ========================================
// Utility Functions for External Use
// ========================================
window.AIStart = {
    theme: {
        toggle: toggleTheme,
        get: () => state.theme
    },
    scrollTo: smoothScroll,
    track: trackEvent
};

// Service Worker Registration (for PWA - optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('✅ Service Worker registered'))
        //     .catch(err => console.log('❌ Service Worker registration failed'));
    });
}
