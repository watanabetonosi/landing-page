/**
 * Codigo Centurion Landing Page - Main JavaScript
 * Handles all interactive functionality including:
 * - Mobile menu toggle
 * - Smooth scrolling
 * - Form handling with validation
 * - Lazy loading images
 * - Scroll animations
 * - Dynamic content from configuration
 */

// Configuration object for dynamic content
const CONFIG = {
    pricing: {
        base: {
            name: 'Protocolo de Entrada Base',
            description: 'Para quienes dan el primer paso',
            price: 7,
            currency: '$',
            features: [
                'Guia de Diagnostico de Riesgo Laboral',
                'Checklist de Habilidades Anti-Reemplazo',
                'Acceso a Comunidad Basica',
                '1 Masterclass de Introduccion'
            ],
            cta: 'EJECUTAR PROTOCOLO'
        },
        featured: {
            name: 'Estrategia de Vindicacion Financiera',
            description: 'El camino completo hacia la libertad',
            price: 97,
            currency: '$',
            badge: 'Mas Elegido',
            features: [
                'Todo lo del Protocolo Base +',
                'Curso Completo "Dominio de IA" (12 modulos)',
                'Plantillas de Automatizacion Personal',
                'Guia de Ingresos Diversificados',
                'Acceso VIP a Comunidad Centurion',
                'Sesion Grupal Mensual en Vivo'
            ],
            cta: 'ASEGURAR MI LEGADO'
        },
        elite: {
            name: 'Comando de Elite Patrimonial',
            description: 'Transformacion total y acompanamiento',
            price: 1997,
            currency: '$',
            features: [
                'Todo lo de Vindicacion Financiera +',
                '6 Sesiones de Mentoria 1:1',
                'Plan de Accion Personalizado',
                'Acceso a Red de Inversores',
                'Linea Directa de Soporte Prioritario',
                'Certificacion Gestor de Activos Independiente'
            ],
            cta: 'EJECUTAR PROTOCOLO'
        }
    },
    urgency: {
        baseViewers: 47,
        minViewers: 40,
        maxViewers: 55,
        updateInterval: 5000
    },
    endpoints: {
        subscribe: '/api/subscribe',
        contact: '/api/contact'
    }
};

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initSmoothScroll();
    initScrollAnimations();
    initNavbarScroll();
    initDynamicViewerCount();
    initFormHandling();
    initLazyLoading();
});

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const body = document.body;

    if (!menuToggle) return;

    // Create mobile nav if it doesn't exist
    if (!mobileNav) {
        createMobileNav();
    }

    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        const nav = document.querySelector('.mobile-nav');
        if (nav) {
            nav.classList.toggle('active');
            body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
        }
    });

    // Close menu when clicking on links
    document.querySelectorAll('.mobile-nav a').forEach(link => {
        link.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            const nav = document.querySelector('.mobile-nav');
            if (nav) {
                nav.classList.remove('active');
                body.style.overflow = '';
            }
        });
    });

    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            menuToggle.classList.remove('active');
            const nav = document.querySelector('.mobile-nav');
            if (nav) {
                nav.classList.remove('active');
                body.style.overflow = '';
            }
        }
    });
}

/**
 * Create mobile navigation element
 */
function createMobileNav() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    const mobileNav = document.createElement('nav');
    mobileNav.className = 'mobile-nav';
    mobileNav.innerHTML = `
        <ul>
            <li><a href="#beneficios">Pilares</a></li>
            <li><a href="#problema">La Amenaza</a></li>
            <li><a href="#pricing">Protocolos</a></li>
            <li><a href="#pricing" class="mobile-cta">ACTIVAR PROTOCOLO</a></li>
        </ul>
    `;
    navbar.parentNode.insertBefore(mobileNav, navbar.nextSibling);
}

/**
 * Smooth Scrolling for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Scroll Animations using Intersection Observer
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.benefit-card, .pricing-card').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
}

/**
 * Navbar background change on scroll
 */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 50) {
                    navbar.style.background = 'rgba(11, 11, 11, 0.98)';
                } else {
                    navbar.style.background = 'rgba(11, 11, 11, 0.95)';
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

/**
 * Dynamic Viewer Count for urgency
 */
function initDynamicViewerCount() {
    const { baseViewers, minViewers, maxViewers, updateInterval } = CONFIG.urgency;
    let currentCount = baseViewers;

    const updateViewerCount = () => {
        const randomChange = Math.floor(Math.random() * 5) - 2;
        currentCount = Math.min(Math.max(currentCount + randomChange, minViewers), maxViewers);

        document.querySelectorAll('.urgency-alert p, .urgency-text').forEach(el => {
            el.innerHTML = el.innerHTML.replace(/\d+ personas/, `${currentCount} personas`);
        });
    };

    setInterval(updateViewerCount, updateInterval);
}

/**
 * Form Handling with Validation
 */
function initFormHandling() {
    // Add click handlers to pricing CTA buttons
    document.querySelectorAll('.pricing-cta').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const plan = this.dataset.plan || 'featured';
            openModal('subscribe', plan);
        });
    });

    // Handle form submissions
    document.addEventListener('submit', function(e) {
        if (e.target.matches('.subscribe-form')) {
            e.preventDefault();
            handleFormSubmit(e.target);
        }
    });
}

/**
 * Open modal dialog
 */
function openModal(type, selectedPlan = 'featured') {
    // Remove existing modal if any
    const existingModal = document.querySelector('.modal-overlay');
    if (existingModal) {
        existingModal.remove();
    }

    const planOptions = [
        { value: 'base', label: `Protocolo de Entrada Base - $${CONFIG.pricing.base.price}`, selected: selectedPlan === 'base' },
        { value: 'featured', label: `Estrategia de Vindicacion Financiera - $${CONFIG.pricing.featured.price}`, selected: selectedPlan === 'featured' },
        { value: 'elite', label: `Comando de Elite Patrimonial - $${CONFIG.pricing.elite.price.toLocaleString()}`, selected: selectedPlan === 'elite' }
    ];

    const optionsHTML = planOptions.map(opt =>
        `<option value="${opt.value}"${opt.selected ? ' selected' : ''}>${opt.label}</option>`
    ).join('');

    const modalHTML = `
        <div class="modal-overlay active">
            <div class="modal">
                <div class="modal-header">
                    <h3>Activa Tu Protocolo</h3>
                    <button class="modal-close" aria-label="Cerrar">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div class="modal-body">
                    <form class="subscribe-form" novalidate>
                        <div class="form-group">
                            <label for="name">Nombre completo</label>
                            <input type="text" id="name" name="name" placeholder="Tu nombre" required>
                        </div>
                        <div class="form-group">
                            <label for="email">Correo electronico</label>
                            <input type="email" id="email" name="email" placeholder="tu@email.com" required>
                        </div>
                        <div class="form-group">
                            <label for="plan">Protocolo seleccionado</label>
                            <select id="plan" name="plan" required>
                                <option value="">Selecciona un protocolo</option>
                                ${optionsHTML}
                            </select>
                        </div>
                        <button type="submit" class="form-submit">ACTIVAR CODIGO CENTURION</button>
                        <div class="form-message"></div>
                    </form>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Add close handlers
    const modal = document.querySelector('.modal-overlay');
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });

    // Focus first input
    setTimeout(() => {
        modal.querySelector('input')?.focus();
    }, 100);
}

/**
 * Close modal dialog
 */
function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => modal.remove(), 300);
    }
}

/**
 * Handle form submission
 */
async function handleFormSubmit(form) {
    const submitBtn = form.querySelector('.form-submit');
    const messageEl = form.querySelector('.form-message');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Validate
    if (!validateForm(data)) {
        showMessage(messageEl, 'Por favor, completa todos los campos correctamente.', 'error');
        return;
    }

    // Disable button
    submitBtn.disabled = true;
    submitBtn.textContent = 'PROCESANDO...';

    try {
        // Simulate API call (replace with actual endpoint)
        await simulateApiCall(data);

        showMessage(messageEl, 'Excelente! Te hemos enviado un correo con los siguientes pasos. Revisa tu bandeja de entrada.', 'success');

        // Track conversion (if analytics available)
        if (typeof gtag !== 'undefined') {
            gtag('event', 'conversion', {
                'event_category': 'signup',
                'event_label': data.plan
            });
        }

        // Close modal after success
        setTimeout(closeModal, 3000);
    } catch (error) {
        showMessage(messageEl, 'Hubo un error. Por favor, intentalo de nuevo.', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'ACTIVAR CODIGO CENTURION';
    }
}

/**
 * Form validation
 */
function validateForm(data) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!data.name || data.name.trim().length < 2) {
        return false;
    }

    if (!data.email || !emailRegex.test(data.email)) {
        return false;
    }

    if (!data.plan) {
        return false;
    }

    return true;
}

/**
 * Show form message
 */
function showMessage(element, message, type) {
    element.textContent = message;
    element.className = `form-message ${type}`;
}

/**
 * Simulate API call (replace with actual implementation)
 */
function simulateApiCall(data) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate 90% success rate
            if (Math.random() > 0.1) {
                console.log('Form submitted:', data);
                resolve({ success: true });
            } else {
                reject(new Error('Network error'));
            }
        }, 1500);
    });
}

/**
 * Lazy Loading for images
 */
function initLazyLoading() {
    // Check for native lazy loading support
    if ('loading' in HTMLImageElement.prototype) {
        document.querySelectorAll('img[data-src]').forEach(img => {
            img.src = img.dataset.src;
            img.classList.add('lazy-image');
            img.onload = () => img.classList.add('loaded');
        });
    } else {
        // Fallback for browsers without native lazy loading
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('lazy-image');
                    img.onload = () => img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

/**
 * Utility: Debounce function
 */
function debounce(func, wait) {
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

/**
 * Utility: Throttle function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CONFIG, validateForm };
}
