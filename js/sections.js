// Section Management and Scroll Handling

let currentSection = 'hero';
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Initialize section visibility
function initSections() {
    // Check initial visibility
    checkSectionVisibility();
    
    // Set up scroll listener
    window.addEventListener('scroll', throttle(handleScroll, 100));
    
    // Set up navigation click handlers
    setupNavigation();
    
    // Set up mobile menu
    setupMobileMenu();
}

// Handle scroll events
function handleScroll() {
    checkSectionVisibility();
    updateActiveNavLink();
    updateCameraPosition();
}

// Check which sections are visible
function checkSectionVisibility() {
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight * 0.75 && rect.bottom > 0;
        
        if (isVisible && !section.classList.contains('visible')) {
            section.classList.add('visible');
        }
    });
}

// Update active navigation link
function updateActiveNavLink() {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    if (current !== currentSection) {
        currentSection = current;
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
}

// Setup navigation click handlers
function setupNavigation() {
    // Handle navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            handleSectionNavigation(targetId);
            
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Handle all anchor links to sections (including buttons)
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        // Skip if already handled by nav links
        if (!link.classList.contains('nav-link')) {
            link.addEventListener('click', (e) => {
                const targetId = link.getAttribute('href');
                // Only handle if it's a section link
                if (targetId && document.querySelector(targetId)) {
                    e.preventDefault();
                    handleSectionNavigation(targetId);
                }
            });
        }
    });
    
    // Handle browser back/forward buttons
    window.addEventListener('popstate', (e) => {
        const hash = window.location.hash;
        if (hash) {
            const targetSection = document.querySelector(hash);
            if (targetSection) {
                scrollToElement(targetSection, 80);
                currentSection = hash.substring(1);
                updateActiveNavLink();
            }
        }
    });
    
    // Handle initial page load with hash
    if (window.location.hash) {
        const hash = window.location.hash;
        const targetSection = document.querySelector(hash);
        if (targetSection) {
            setTimeout(() => {
                scrollToElement(targetSection, 80);
                currentSection = hash.substring(1);
                updateActiveNavLink();
            }, 100);
        }
    }
}

// Handle section navigation and URL update
function handleSectionNavigation(targetId) {
    if (!targetId || !targetId.startsWith('#')) return;
    
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
        scrollToElement(targetSection, 80);
        
        // Update URL without page reload
        const hash = targetId.substring(1);
        history.pushState(null, null, targetId);
        currentSection = hash;
        
        // Update active nav link
        updateActiveNavLink();
    }
}

// Setup mobile menu
function setupMobileMenu() {
    if (!hamburger || !navMenu) return;

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

// Update camera position based on scroll
function updateCameraPosition() {
    // This is handled in main.js animate function
    // But we can add additional scroll-based effects here if needed
}

// Add intersection observer for better performance
function setupIntersectionObserver() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initSections();
        setupIntersectionObserver();
    });
} else {
    initSections();
    setupIntersectionObserver();
}

