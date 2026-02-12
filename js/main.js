/**
 * RHR International Theme - Main JavaScript
 */

// DOM Ready
document.addEventListener('DOMContentLoaded', function () {
    console.log('RHR International Theme loaded');

    // Initialize components
    initMobileMenu();
    initSearch();
    initDropdowns();
    initForms();
    initAnimations();
    initSmoothScroll();
});

/**
 * Initialize Mobile Menu Toggle
 */
function initMobileMenu() {
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const header = document.querySelector('.global-header');

    if (menuToggle && header) {
        menuToggle.addEventListener('click', function (e) {
            e.stopPropagation();
            header.classList.toggle('mobile-open');
            document.body.classList.toggle('menu-open');

            // Update aria-expanded
            const expanded = header.classList.contains('mobile-open');
            menuToggle.setAttribute('aria-expanded', expanded);
        });

        // Close menu when clicking outside
        document.addEventListener('click', function (e) {
            if (!header.contains(e.target)) {
                header.classList.remove('mobile-open');
                document.body.classList.remove('menu-open');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                header.classList.remove('mobile-open');
                document.body.classList.remove('menu-open');
                menuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

/**
 * Initialize Search Functionality
 */
function initSearch() {
    const searchToggle = document.querySelector('.search-toggle');
    const searchContainer = document.querySelector('.search-container');

    if (searchToggle && searchContainer) {
        searchToggle.addEventListener('click', function (e) {
            e.stopPropagation();
            searchContainer.classList.toggle('active');

            // Focus on search input when opened
            if (searchContainer.classList.contains('active')) {
                const searchInput = searchContainer.querySelector('input[type="search"]');
                if (searchInput) {
                    setTimeout(() => searchInput.focus(), 100);
                }
            }
        });

        // Close search when clicking outside
        document.addEventListener('click', function (e) {
            if (!searchContainer.contains(e.target)) {
                searchContainer.classList.remove('active');
            }
        });

        // Close on escape key
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                searchContainer.classList.remove('active');
            }
        });
    }
}

/**
 * Initialize Dropdown Menus
 */
function initDropdowns() {
    const dropdowns = document.querySelectorAll('.has-dropdown');

    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('.nav-link');
        const menu = dropdown.querySelector('.dropdown-menu');

        if (link && menu) {
            // Mouse events
            dropdown.addEventListener('mouseenter', function () {
                if (window.innerWidth >= 768) {
                    this.classList.add('dropdown-open');
                }
            });

            dropdown.addEventListener('mouseleave', function () {
                if (window.innerWidth >= 768) {
                    this.classList.remove('dropdown-open');
                }
            });

            // Touch/click events for mobile
            link.addEventListener('click', function (e) {
                if (window.innerWidth < 768) {
                    e.preventDefault();
                    dropdown.classList.toggle('dropdown-open');

                    // Close other dropdowns
                    dropdowns.forEach(other => {
                        if (other !== dropdown) {
                            other.classList.remove('dropdown-open');
                        }
                    });
                }
            });
        }
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.has-dropdown')) {
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove('dropdown-open');
            });
        }
    });
}

/**
 * Initialize Form Enhancements
 */
function initForms() {
    // Add focus classes to form controls
    const formControls = document.querySelectorAll('.form-control, input, textarea, select');

    formControls.forEach(control => {
        control.addEventListener('focus', function () {
            this.parentElement.classList.add('focused');
        });

        control.addEventListener('blur', function () {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });

        // Check initial state
        if (control.value) {
            control.parentElement.classList.add('focused');
        }
    });
}

/**
 * Initialize Animations
 */
function initAnimations() {
    // Intersection Observer for scroll animations
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        // Observe elements with animation classes
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        animatedElements.forEach(el => observer.observe(el));
    }
}

/**
 * Smooth Scroll to Anchor Links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();

                // Close mobile menu if open
                const header = document.querySelector('.global-header');
                if (header && header.classList.contains('mobile-open')) {
                    header.classList.remove('mobile-open');
                    document.body.classList.remove('menu-open');
                }

                // Scroll to target
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Update URL without page reload
                history.pushState(null, null, href);
            }
        });
    });
}

// ================================================
// EMERGENCY FIX: STOP BROKEN NAVIGATION
// ================================================
(function () {
    // IMMEDIATELY intercept all card link clicks
    document.addEventListener('DOMContentLoaded', function () {
        console.log('[Emergency Fix] Installing click interceptors...');

        // Intercept ALL clicks on card links
        document.addEventListener('click', function (e) {
            // Check if clicked element is or inside a card link
            const cardLink = e.target.closest('.dynamic-card-link, .person-card-link, a[href^="#"]');

            if (cardLink) {
                const href = cardLink.getAttribute('href');

                // If link is still broken (# or wrong path), STOP it
                if (href === '#' || href.includes('/universal/') && !href.includes('/universal/team/')) {
                    e.preventDefault();
                    e.stopPropagation();
                    e.stopImmediatePropagation();

                    console.error('[Emergency Fix] Blocked broken link:', href);

                    // Try to fix it on the fly
                    const slug = cardLink.getAttribute('data-slug') ||
                        cardLink.closest('[data-slug]')?.getAttribute('data-slug');

                    if (slug) {
                        const correctUrl = '/universal/team/' + slug;
                        console.log('[Emergency Fix] Redirecting to:', correctUrl);
                        window.location.href = correctUrl;
                    }

                    return false;
                }
            }
        }, true); // Use capture phase to intercept BEFORE other handlers
    });
})();

// Add country flags to language switcher
document.addEventListener('DOMContentLoaded', function () {
    // Function to add flags to language switcher
    function addCountryFlagsToLanguageSwitcher() {
        // Find all language switcher links
        const langLinks = document.querySelectorAll('.custom-language-switcher a[href*="/language/"]');

        // Country flag mapping (language code -> country code)
        const flagMapping = {
            'en': 'gb',     // English -> UK flag
            'en-us': 'us',  // US English -> US flag
            'es': 'es',     // Spanish -> Spain
            'fr': 'fr',     // French -> France
            'de': 'de',     // German -> Germany
            'zh': 'cn',     // Chinese -> China
            'ja': 'jp',     // Japanese -> Japan
            'ru': 'ru',     // Russian -> Russia
            'ar': 'sa',     // Arabic -> Saudi Arabia
            'pt': 'pt',     // Portuguese -> Portugal
            'it': 'it',     // Italian -> Italy
            'ko': 'kr',     // Korean -> South Korea
            // Add more mappings as needed
        };

        langLinks.forEach(link => {
            // Extract language code from href or text
            const href = link.getAttribute('href');
            const text = link.textContent.toLowerCase().trim();
            let langCode = '';

            // Try to extract language code from URL
            if (href.includes('/language/')) {
                const match = href.match(/\/language\/([a-z]{2}(?:-[a-z]{2})?)/i);
                if (match) {
                    langCode = match[1].toLowerCase();
                }
            }

            // If not found in URL, try from text
            if (!langCode && text) {
                langCode = text.split(' ')[0].toLowerCase();
            }

            // Get country code from mapping
            const countryCode = flagMapping[langCode];

            if (countryCode) {
                // Create flag element
                const flag = document.createElement('span');
                flag.className = 'country-flag';
                flag.style.backgroundImage = `url(https://flagcdn.com/w20/${countryCode}.png)`;

                // Insert flag before text
                const textNode = link.childNodes[0];
                if (textNode) {
                    link.insertBefore(flag, textNode);
                    link.insertBefore(document.createTextNode(' '), textNode);
                }
            }
        });
    }

    // Run the function
    addCountryFlagsToLanguageSwitcher();

    // Also run after any dynamic content loads
    const observer = new MutationObserver(function (mutations) {
        mutations.forEach(function (mutation) {
            if (mutation.addedNodes.length) {
                addCountryFlagsToLanguageSwitcher();
            }
        });
    });

    // Start observing
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
});

// Export for use in other modules
window.RHR = window.RHR || {};
window.RHR.initMobileMenu = initMobileMenu;
window.RHR.initSearch = initSearch;
window.RHR.initDropdowns = initDropdowns;
window.RHR.initSmoothScroll = initSmoothScroll;
