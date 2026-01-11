// Skills Section Interactive Features
// 3D Card Tilt and Animated List Effects

(function() {
    'use strict';

    // Initialize skills section when DOM is ready
    document.addEventListener('DOMContentLoaded', function() {
        initSkillsSection();
    });

    function initSkillsSection() {
        const skillCategories = document.querySelectorAll('.skill-category');
        
        // Initialize 3D tilt effect for category cards
        init3DCardTilt(skillCategories);
        
        // Initialize scroll-triggered animations
        initScrollAnimations();
        
        // Initialize list item animations
        initListItemAnimations();
    }

    // 3D Card Tilt Effect
    function init3DCardTilt(cards) {
        cards.forEach(card => {
            card.addEventListener('mousemove', function(e) {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
            
            card.addEventListener('mouseleave', function() {
                card.style.transform = 'perspective(1000px) translateY(0) rotateX(0) rotateY(0)';
            });
        });
    }

    // Scroll-triggered Animations
    function initScrollAnimations() {
        const skillSection = document.querySelector('.skills-section');
        if (!skillSection) return;

        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('skills-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        observer.observe(skillSection);
    }

    // List Item Animations
    function initListItemAnimations() {
        const listItems = document.querySelectorAll('.skill-list-item');
        
        listItems.forEach(item => {
            // Add typing effect on hover
            item.addEventListener('mouseenter', function() {
                const skillText = item.querySelector('.skill-text');
                if (skillText) {
                    skillText.style.animation = 'textGlow 0.5s ease';
                }
            });
            
            // Add ripple effect on click
            item.addEventListener('click', function(e) {
                createRippleEffect(e, item);
            });
        });
    }

    function createRippleEffect(e, element) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(99, 102, 241, 0.3);
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            z-index: 0;
        `;
        
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        ripple.animate([
            {
                transform: 'scale(0)',
                opacity: 1
            },
            {
                transform: 'scale(2)',
                opacity: 0
            }
        ], {
            duration: 600,
            easing: 'ease-out'
        }).onfinish = () => ripple.remove();
    }
})();

