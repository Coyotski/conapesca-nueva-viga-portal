// JavaScript principal para la Landing Page
document.addEventListener('DOMContentLoaded', function() {
    
    // Inicializar componentes
    initializeNavigation();
    initializeStats();
    initializeSmoothScrolling();
    initializeAnimations();
    
    console.log('Landing Page de Oficina de Pesca inicializada correctamente');
});

/**
 * Configurar navegación activa y efectos
 */
function initializeNavigation() {
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    // Marcar enlace activo
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && (currentPage.endsWith(href) || (currentPage.endsWith('/') && href === 'index.html'))) {
            link.classList.add('active');
        }
    });
    
    // Efecto de cambio de navbar en scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(33, 37, 41, 0.98)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.backgroundColor = 'rgba(33, 37, 41, 0.95)';
            navbar.style.backdropFilter = 'blur(5px)';
        }
    });
}

/**
 * Inicializar y actualizar estadísticas del mercado
 */
function initializeStats() {
    // Simular carga de estadísticas (en producción vendría de APIs)
    const stats = {
        totalBodegas: 150,
        especiesComercializadas: 50,
        vedasActivas: 12,
        ultimaActualizacion: new Date().toLocaleDateString('es-ES')
    };
    
    // Actualizar elementos del DOM
    updateStatsDisplay(stats);
    
    // Actualizar cada 5 minutos (simulado)
    setInterval(() => {
        // En producción, aquí haríamos fetch a APIs reales
        updateStatsDisplay(stats);
    }, 300000);
}

/**
 * Actualizar display de estadísticas
 */
function updateStatsDisplay(stats) {
    const elements = {
        totalBodegas: document.getElementById('totalBodegas'),
        especiesComercializadas: document.getElementById('especiesComercializadas'),
        vedasActivas: document.getElementById('vedasActivas'),
        ultimaActualizacion: document.getElementById('ultimaActualizacion')
    };
    
    // Animación de contador
    if (elements.totalBodegas) {
        animateCounter(elements.totalBodegas, stats.totalBodegas, '+');
    }
    if (elements.especiesComercializadas) {
        animateCounter(elements.especiesComercializadas, stats.especiesComercializadas, '+');
    }
    if (elements.vedasActivas) {
        animateCounter(elements.vedasActivas, stats.vedasActivas);
    }
    if (elements.ultimaActualizacion) {
        elements.ultimaActualizacion.textContent = 'Hoy';
    }
}

/**
 * Animar contador numérico
 */
function animateCounter(element, targetValue, suffix = '') {
    const startValue = 0;
    const duration = 2000; // 2 segundos
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (easeOutCubic)
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        
        const currentValue = Math.floor(startValue + (targetValue - startValue) * easeProgress);
        element.textContent = currentValue + suffix;
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = targetValue + suffix;
        }
    }
    
    requestAnimationFrame(updateCounter);
}

/**
 * Configurar scroll suave para enlaces internos
 */
function initializeSmoothScrolling() {
    // Enlaces de navegación interna
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Inicializar animaciones de entrada
 */
function initializeAnimations() {
    // Intersection Observer para animaciones
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos animables
    const animatableElements = document.querySelectorAll('.card, .stats-item');
    animatableElements.forEach(el => {
        observer.observe(el);
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // CSS para animación
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Utilidades para manejo de errores y estados de carga
 */
class UIUtils {
    /**
     * Mostrar notificación toast
     */
    static showToast(message, type = 'info', duration = 3000) {
        // Crear contenedor de toasts si no existe
        let toastContainer = document.getElementById('toast-container');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.id = 'toast-container';
            toastContainer.className = 'position-fixed top-0 end-0 p-3';
            toastContainer.style.zIndex = '9999';
            document.body.appendChild(toastContainer);
        }
        
        // Crear toast
        const toastId = 'toast-' + Date.now();
        const toastHTML = `
            <div class="toast align-items-center text-bg-${type} border-0" role="alert" id="${toastId}">
                <div class="d-flex">
                    <div class="toast-body">
                        ${message}
                    </div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                </div>
            </div>
        `;
        
        toastContainer.insertAdjacentHTML('beforeend', toastHTML);
        
        // Mostrar toast
        const toastElement = document.getElementById(toastId);
        const toast = new bootstrap.Toast(toastElement, {
            autohide: true,
            delay: duration
        });
        
        toast.show();
        
        // Limpiar después de ocultar
        toastElement.addEventListener('hidden.bs.toast', function() {
            this.remove();
        });
    }
    
    /**
     * Mostrar/ocultar indicador de carga
     */
    static toggleLoading(element, show = true) {
        if (show) {
            element.classList.add('loading');
            element.style.pointerEvents = 'none';
            element.style.opacity = '0.6';
        } else {
            element.classList.remove('loading');
            element.style.pointerEvents = '';
            element.style.opacity = '';
        }
    }
    
    /**
     * Validar conectividad de servicios
     */
    static async checkServiceHealth() {
        const services = [
            { name: 'Mapa Interactivo', url: 'mapa/index.html' },
            { name: 'Sistema de Vedas', url: 'vedas/index.html' },
            { name: 'Directorio', url: 'directorio/index.html' }
        ];
        
        const results = [];
        
        for (const service of services) {
            try {
                const response = await fetch(service.url, { method: 'HEAD' });
                results.push({
                    name: service.name,
                    status: response.ok ? 'online' : 'offline',
                    url: service.url
                });
            } catch (error) {
                results.push({
                    name: service.name,
                    status: 'offline',
                    url: service.url,
                    error: error.message
                });
            }
        }
        
        return results;
    }
}

/**
 * Dashboard de monitoreo de servicios
 */
class ServiceDashboard {
    constructor() {
        this.services = [];
        this.updateInterval = 300000; // 5 minutos
    }
    
    async initialize() {
        await this.updateServiceStatus();
        setInterval(() => {
            this.updateServiceStatus();
        }, this.updateInterval);
    }
    
    async updateServiceStatus() {
        try {
            this.services = await UIUtils.checkServiceHealth();
            this.updateUI();
        } catch (error) {
            console.error('Error updating service status:', error);
        }
    }
    
    updateUI() {
        // Actualizar indicadores visuales si es necesario
        const serviceCards = document.querySelectorAll('.service-card');
        
        serviceCards.forEach((card, index) => {
            const service = this.services[index];
            if (service) {
                const statusIndicator = card.querySelector('.service-status') || this.createStatusIndicator();
                
                if (!card.querySelector('.service-status')) {
                    card.querySelector('.card-body').appendChild(statusIndicator);
                }
                
                statusIndicator.className = `service-status position-absolute top-0 end-0 m-2 badge ${
                    service.status === 'online' ? 'bg-success' : 'bg-danger'
                }`;
                statusIndicator.textContent = service.status === 'online' ? 'En línea' : 'Fuera de línea';
            }
        });
    }
    
    createStatusIndicator() {
        const indicator = document.createElement('span');
        indicator.className = 'service-status';
        return indicator;
    }
}

/**
 * Inicializar dashboard de servicios
 */
const dashboard = new ServiceDashboard();
dashboard.initialize();

/**
 * Manejo de eventos globales
 */
window.addEventListener('beforeunload', function() {
    // Cleanup si es necesario
    console.log('Cerrando aplicación...');
});

// Manejo de errores globales
window.addEventListener('error', function(event) {
    console.error('Error global:', event.error);
    UIUtils.showToast('Ha ocurrido un error inesperado. Por favor, recarga la página.', 'danger');
});

// Exposar utilidades globalmente para uso en otras páginas
window.UIUtils = UIUtils;
window.ServiceDashboard = ServiceDashboard;