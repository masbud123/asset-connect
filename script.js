// script.js - JavaScript untuk Formulir Online IAIDU Kandangan
// GitHub: https://github.com/username/repository-name/blob/main/script.js

document.addEventListener('DOMContentLoaded', function() {
    console.log('IAIDU Form System Initialized');
    
    // Set tahun saat ini di footer
    updateCurrentYear();
    
    // Inisialisasi semua komponen
    initFormButtons();
    initSpreadsheet();
    initLogoFallback();
    initAnimations();
    initTooltips();
    initFormValidation();
    initPerformanceMonitoring();
});

/**
 * Update tahun saat ini di footer
 */
function updateCurrentYear() {
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
}

/**
 * Inisialisasi efek hover untuk semua tombol
 */
function initFormButtons() {
    const buttons = document.querySelectorAll('.form-button, .real-time-link');
    
    buttons.forEach(button => {
        // Efek hover
        button.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.2s ease';
        });
        
        // Efek ripple pada klik
        button.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });
    
    // Form submission tracking
    const form = document.querySelector('form[action*="google.com/forms"]');
    if (form) {
        form.addEventListener('submit', function() {
            console.log('Form submission initiated');
            trackFormSubmission();
        });
    }
}

/**
 * Inisialisasi spreadsheet iframe
 */
function initSpreadsheet() {
    const iframe = document.querySelector('iframe');
    if (iframe) {
        // Tambahkan event listener untuk load
        iframe.addEventListener('load', function() {
            console.log('Spreadsheet loaded successfully');
            showLoadingComplete();
        });
        
        // Tambahkan event listener untuk error
        iframe.addEventListener('error', function() {
            console.error('Failed to load spreadsheet');
            showLoadingError();
        });
        
        // Tampilkan indikator loading
        showLoadingIndicator();
    }
}

/**
 * Inisialisasi fallback untuk logo
 */
function initLogoFallback() {
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('error', function() {
            console.log('Logo failed to load, using placeholder');
            this.src = 'https://via.placeholder.com/140x140/1a3a8f/ffffff?text=IAIDU';
            this.alt = 'Logo Placeholder - Institut Agama Islam Darul Ulum Kandangan';
        });
    }
}

/**
 * Inisialisasi animasi halaman
 */
function initAnimations() {
    // Animate elements on scroll
    const animatedElements = document.querySelectorAll('.form-section, .link-section, .spreadsheet-section');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

/**
 * Inisialisasi tooltips
 */
function initTooltips() {
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            showTooltip(this);
        });
        
        element.addEventListener('mouseleave', function() {
            hideTooltip();
        });
    });
}

/**
 * Inisialisasi validasi form sederhana
 */
function initFormValidation() {
    // Jika ada form input di halaman (untuk ekspansi fitur)
    const inputs = document.querySelectorAll('input[type="text"], input[type="email"], textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
    });
}

/**
 * Inisialisasi monitoring performa
 */
function initPerformanceMonitoring() {
    // Log waktu loading halaman
    window.addEventListener('load', function() {
        const loadTime = window.performance.timing.domContentLoadedEventEnd - 
                        window.performance.timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
    });
}

/**
 * Membuat efek ripple pada tombol
 */
function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.7);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        width: ${size}px;
        height: ${size}px;
        top: ${y}px;
        left: ${x}px;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    // Hapus ripple setelah animasi selesai
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

/**
 * Menampilkan indikator loading
 */
function showLoadingIndicator() {
    const container = document.querySelector('.spreadsheet-container');
    if (container) {
        const loader = document.createElement('div');
        loader.className = 'spreadsheet-loader';
        loader.innerHTML = `
            <div class="loader-spinner"></div>
            <p>Memuat data spreadsheet...</p>
        `;
        loader.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(255, 255, 255, 0.9);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            z-index: 10;
        `;
        
        const spinner = document.createElement('style');
        spinner.textContent = `
            .loader-spinner {
                border: 4px solid #f3f3f3;
                border-top: 4px solid #1a3a8f;
                border-radius: 50%;
                width: 40px;
                height: 40px;
                animation: spin 1s linear infinite;
                margin-bottom: 10px;
            }
            
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        
        document.head.appendChild(spinner);
        container.style.position = 'relative';
        container.appendChild(loader);
    }
}

/**
 * Menampilkan pesan loading selesai
 */
function showLoadingComplete() {
    const loader = document.querySelector('.spreadsheet-loader');
    if (loader) {
        loader.innerHTML = `
            <div style="color: #34a853; font-size: 24px; margin-bottom: 10px;">
                <i class="fas fa-check-circle"></i>
            </div>
            <p>Data berhasil dimuat!</p>
        `;
        
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                if (loader.parentNode) {
                    loader.parentNode.removeChild(loader);
                }
            }, 300);
        }, 1000);
    }
}

/**
 * Menampilkan pesan error loading
 */
function showLoadingError() {
    const loader = document.querySelector('.spreadsheet-loader');
    if (loader) {
        loader.innerHTML = `
            <div style="color: #ea4335; font-size: 24px; margin-bottom: 10px;">
                <i class="fas fa-exclamation-triangle"></i>
            </div>
            <p>Gagal memuat data. Coba refresh halaman.</p>
            <button id="retry-load" style="
                background: #1a3a8f;
                color: white;
                border: none;
                padding: 8px 16px;
                border-radius: 4px;
                margin-top: 10px;
                cursor: pointer;
            ">
                <i class="fas fa-redo"></i> Coba Lagi
            </button>
        `;
        
        document.getElementById('retry-load').addEventListener('click', function() {
            location.reload();
        });
    }
}

/**
 * Melacak submission form
 */
function trackFormSubmission() {
    // Simpan timestamp submission
    const submissionTime = new Date().toISOString();
    localStorage.setItem('lastFormSubmission', submissionTime);
    
    // Tampilkan notifikasi (jika diperlukan)
    showNotification('Formulir sedang dibuka di tab baru...', 'info');
}

/**
 * Menampilkan tooltip
 */
function showTooltip(element) {
    const tooltipText = element.getAttribute('data-tooltip');
    if (!tooltipText) return;
    
    const tooltip = document.createElement('div');
    tooltip.className = 'custom-tooltip';
    tooltip.textContent = tooltipText;
    tooltip.style.cssText = `
        position: fixed;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 8px 12px;
        border-radius: 4px;
        font-size: 12px;
        z-index: 1000;
        pointer-events: none;
        white-space: nowrap;
    `;
    
    document.body.appendChild(tooltip);
    
    const updatePosition = (e) => {
        tooltip.style.left = (e.clientX + 10) + 'px';
        tooltip.style.top = (e.clientY + 10) + 'px';
    };
    
    element.addEventListener('mousemove', updatePosition);
    
    // Simpan referensi untuk cleanup
    element._tooltip = tooltip;
    element._updatePosition = updatePosition;
}

/**
 * Menyembunyikan tooltip
 */
function hideTooltip() {
    const tooltip = document.querySelector('.custom-tooltip');
    if (tooltip && tooltip.parentNode) {
        tooltip.parentNode.removeChild(tooltip);
    }
}

/**
 * Validasi field form
 */
function validateField(field) {
    if (!field.value.trim()) {
        field.style.borderColor = '#ea4335';
        return false;
    }
    
    // Validasi email khusus
    if (field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            field.style.borderColor = '#ea4335';
            return false;
        }
    }
    
    field.style.borderColor = '#34a853';
    return true;
}

/**
 * Menampilkan notifikasi
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'info' ? '#1a3a8f' : type === 'success' ? '#34a853' : '#ea4335'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        transform: translateX(120%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(120%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

/**
 * Utility: Debounce function untuk performa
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

// Ekspor fungsi untuk pengujian (jika diperlukan)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        updateCurrentYear,
        initFormButtons,
        initSpreadsheet,
        createRippleEffect,
        validateField
    };
}