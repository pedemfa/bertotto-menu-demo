/**
 * BERTOTTO BOGLIONE - Menu JavaScript
 * Funcionalidades para el menú mega-dropdown y navegación
 */

(function() {
    'use strict';

    // ========================================
    // HEADER SCROLL EFFECT
    // ========================================
    const header = document.getElementById('mainHeader');
    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateHeader() {
        const scrollY = window.scrollY;
        
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScrollY = scrollY;
        ticking = false;
    }

    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(updateHeader);
            ticking = true;
        }
    }, { passive: true });

    // ========================================
    // MEGA MENU DELAY HANDLING
    // ========================================
    const megaMenuItems = document.querySelectorAll('.has-mega-menu');
    
    megaMenuItems.forEach(item => {
        let menuTimeout;
        const megaMenu = item.querySelector('.mega-menu');
        
        if (megaMenu) {
            // Reset animation when menu opens
            item.addEventListener('mouseenter', function() {
                clearTimeout(menuTimeout);
                
                // Trigger animation for child elements
                const categories = megaMenu.querySelectorAll('.mega-category');
                categories.forEach((cat, index) => {
                    cat.style.animation = 'none';
                    cat.offsetHeight; // Trigger reflow
                    cat.style.animation = `fadeIn 0.3s ease forwards ${index * 0.05}s`;
                });
            });
            
            // Add delay before closing for smoother UX
            item.addEventListener('mouseleave', function(e) {
                menuTimeout = setTimeout(() => {
                    // Menu will close naturally via CSS
                }, 200);
            });
        }
    });

    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // ========================================
    // SEARCH OVERLAY
    // ========================================
    const searchBtn = document.querySelector('.search-btn');
    const searchOverlay = document.querySelector('.search-overlay');
    const closeSearch = document.querySelector('.close-search');
    const searchInput = document.querySelector('.search-input');

    if (searchBtn && searchOverlay) {
        searchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            searchOverlay.classList.add('active');
            searchInput.focus();
            document.body.style.overflow = 'hidden';
        });

        if (closeSearch) {
            closeSearch.addEventListener('click', function() {
                searchOverlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        // Close on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
                searchOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Close on backdrop click
        searchOverlay.addEventListener('click', function(e) {
            if (e.target === searchOverlay) {
                searchOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // ========================================
    // TOUCH DEVICE DETECTION
    // ========================================
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    
    if (isTouchDevice) {
        // Handle touch events for mega menu on mobile
        megaMenuItems.forEach(item => {
            const link = item.querySelector('.nav-link');
            
            link.addEventListener('click', function(e) {
                if (item.classList.contains('has-mega-menu')) {
                    e.preventDefault();
                    item.classList.toggle('touch-active');
                }
            });
        });
    }

    // ========================================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // ========================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, observerOptions);

    // Observe industry cards for scroll animations
    document.querySelectorAll('.industry-card').forEach(card => {
        observer.observe(card);
    });

    // ========================================
    // CONSOLE LOG - MENU READY
    // ========================================
    console.log('%c🔧 Bertotto Boglione Menu', 'color: #1a365d; font-size: 14px; font-weight: bold;');
    console.log('%c✓ Menú inicializado correctamente', 'color: #2c5282;');
    console.log('%c✓ Mega menu con transiciones suaves', 'color: #2c5282;');
    console.log('%c✓ Efectos hover y animaciones activos', 'color: #2c5282;');

})();
