/**
 * El Move - Main JavaScript
 * Global utilities and common functions
 */

// ========================================
// Global Variables
// ========================================

let recentSearches = [];

// ========================================
// DOM Content Loaded
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// ========================================
// Initialize Application
// ========================================

// ========================================
// Enhanced Interactive Features
// ========================================

// Counter Animation
function animateCounters() {
    console.log('🎯 Starting counter animation...');
    const counters = document.querySelectorAll('.counter');
    console.log(`Found ${counters.length} counters to animate`);
    
    counters.forEach((counter, index) => {
        const target = parseInt(counter.getAttribute('data-target'));
        console.log(`Counter ${index + 1}: target = ${target}`);
        
        if (isNaN(target) || target === 0) {
            console.warn(`Counter ${index + 1}: Invalid target value`);
            return;
        }
        
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        // Start animation immediately
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
                counter.classList.remove('animating');
                console.log(`Counter ${index + 1}: Animation completed`);
            }
            
            // Add animating class for visual feedback
            if (!counter.classList.contains('animating')) {
                counter.classList.add('animating');
            }
            
            // Format numbers with commas for large numbers
            if (target >= 1000) {
                counter.textContent = Math.floor(current).toLocaleString();
            } else {
                counter.textContent = Math.floor(current);
            }
        }, 16);
        
        // Fallback: if animation doesn't start, set final value after 3 seconds
        setTimeout(() => {
            if (counter.textContent === '0') {
                console.log(`Counter ${index + 1}: Applying fallback`);
                if (target >= 1000) {
                    counter.textContent = target.toLocaleString();
                } else {
                    counter.textContent = target;
                }
            }
        }, 3000);
    });
}

// Enhanced counter initialization with multiple attempts
function initializeCounters() {
    console.log('🚀 Initializing counters...');
    
    // First attempt
    setTimeout(() => {
        animateCounters();
    }, 500);
    
    // Second attempt (fallback)
    setTimeout(() => {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            if (counter.textContent === '0') {
                const target = parseInt(counter.getAttribute('data-target'));
                if (!isNaN(target) && target > 0) {
                    console.log('Applying fallback counter value:', target);
                    if (target >= 1000) {
                        counter.textContent = target.toLocaleString();
                    } else {
                        counter.textContent = target;
                    }
                }
            }
        });
    }, 2000);
    
    // Third attempt (final fallback)
    setTimeout(() => {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            if (counter.textContent === '0') {
                const target = parseInt(counter.getAttribute('data-target'));
                if (!isNaN(target) && target > 0) {
                    console.log('Applying final fallback counter value:', target);
                    if (target >= 1000) {
                        counter.textContent = target.toLocaleString();
                    } else {
                        counter.textContent = target;
                    }
                }
            }
        });
    }, 4000);
}

// Search Suggestions
function initializeSearchSuggestions() {
    const trackingInput = document.getElementById('trackingNumber');
    const suggestionsContainer = document.getElementById('searchSuggestions');
    
    if (!trackingInput || !suggestionsContainer) return;
    
    const suggestions = [
        'TEST123', 'DEMO456', 'AB123456789ID', 'CD987654321ID', 
        'EF456789123ID', 'GH789123456ID', 'IJ321654987ID'
    ];
    
    trackingInput.addEventListener('input', function() {
        const value = this.value.toLowerCase();
        
        if (value.length < 2) {
            suggestionsContainer.style.display = 'none';
            return;
        }
        
        const filteredSuggestions = suggestions.filter(suggestion => 
            suggestion.toLowerCase().includes(value)
        );
        
        if (filteredSuggestions.length > 0) {
            suggestionsContainer.innerHTML = filteredSuggestions.map(suggestion => 
                `<div class="suggestion-item" onclick="selectSuggestion('${suggestion}')">${suggestion}</div>`
            ).join('');
            suggestionsContainer.style.display = 'block';
        } else {
            suggestionsContainer.style.display = 'none';
        }
    });
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!trackingInput.contains(e.target) && !suggestionsContainer.contains(e.target)) {
            suggestionsContainer.style.display = 'none';
        }
    });
}

function selectSuggestion(suggestion) {
    document.getElementById('trackingNumber').value = suggestion;
    document.getElementById('searchSuggestions').style.display = 'none';
}

// Quick Track Function
function quickTrack(trackingNumber) {
    console.log('Quick tracking:', trackingNumber);
    window.location.href = `tracking.html?resi=${encodeURIComponent(trackingNumber)}`;
}

// Notification Permission
function requestNotificationPermission() {
    if ('Notification' in window) {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                showToast('Notifikasi berhasil diaktifkan!', 'success');
                // Show sample notification
                setTimeout(() => {
                    new Notification('El Move', {
                        body: 'Paket TEST123 telah tiba di hub Bandung',
                        icon: '/assets/img/logo.svg'
                    });
                }, 1000);
            } else {
                showToast('Notifikasi tidak diaktifkan', 'error');
            }
        });
    } else {
        showToast('Browser tidak mendukung notifikasi', 'error');
    }
}

// Email Subscription
function subscribeEmailUpdates() {
    const email = prompt('Masukkan email Anda untuk berlangganan update:');
    if (email && email.includes('@')) {
        showToast('Berhasil berlangganan email updates!', 'success');
        // In real app, this would send to backend
        console.log('Email subscription:', email);
    } else if (email) {
        showToast('Email tidak valid', 'error');
    }
}

// WhatsApp Connection
function connectWhatsApp() {
    const phone = prompt('Masukkan nomor WhatsApp Anda (contoh: 081234567890):');
    if (phone && phone.length >= 10) {
        showToast('WhatsApp berhasil terhubung!', 'success');
        // In real app, this would integrate with WhatsApp API
        console.log('WhatsApp connection:', phone);
    } else if (phone) {
        showToast('Nomor WhatsApp tidak valid', 'error');
    }
}

// Estimation Calculator
function initializeEstimationCalculator() {
    const estimateForm = document.getElementById('estimateForm');
    if (!estimateForm) return;
    
    estimateForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const origin = document.getElementById('originCity').value;
        const destination = document.getElementById('destinationCity').value;
        const serviceType = document.getElementById('serviceType').value;
        
        if (!origin || !destination) {
            showToast('Pilih kota asal dan tujuan', 'error');
            return;
        }
        
        if (origin === destination) {
            showToast('Kota asal dan tujuan tidak boleh sama', 'error');
            return;
        }
        
        // Calculate estimation (dummy logic)
        let days = 3;
        if (serviceType === 'express') days = 1;
        if (serviceType === 'same-day') days = 0;
        
        const estimateText = `Estimasi pengiriman dari ${origin} ke ${destination} dengan layanan ${serviceType}: ${days === 0 ? 'Hari yang sama' : days + ' hari kerja'}`;
        
        document.getElementById('estimateText').textContent = estimateText;
        document.getElementById('estimateResult').style.display = 'block';
        
        showToast('Estimasi berhasil dihitung!', 'success');
    });
}

// QR Code Generator
function initializeQRGenerator() {
    const qrForm = document.getElementById('qrForm');
    if (!qrForm) return;
    
    qrForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const trackingNumber = document.getElementById('qrTrackingNumber').value.trim();
        if (!trackingNumber) {
            showToast('Masukkan nomor resi terlebih dahulu', 'error');
            return;
        }
        
        // Generate QR code (using a simple placeholder)
        const qrDisplay = document.getElementById('qrCodeDisplay');
        qrDisplay.innerHTML = `
            <div class="text-center">
                <i class="bi bi-qr-code fs-1 text-primary mb-2"></i>
                <div class="fw-bold">${trackingNumber}</div>
                <small class="text-muted">QR Code untuk nomor resi</small>
            </div>
        `;
        
        document.getElementById('qrResult').style.display = 'block';
        showToast('QR Code berhasil dibuat!', 'success');
    });
}

function downloadQRCode() {
    showToast('Fitur download akan segera tersedia', 'info');
}

// Scroll to Top
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Live Activity Updates
function initializeLiveActivity() {
    const activities = [
        { id: 'AB123456789ID', status: 'Tiba di hub Bandung', time: '2 menit yang lalu' },
        { id: 'DEMO456', status: 'Berhasil dikirim', time: '5 menit yang lalu' },
        { id: 'TEST123', status: 'Keluar dari gudang', time: '8 menit yang lalu' },
        { id: 'CD987654321ID', status: 'Dalam perjalanan', time: '12 menit yang lalu' }
    ];
    
    // Simulate live updates every 30 seconds
    setInterval(() => {
        const randomActivity = activities[Math.floor(Math.random() * activities.length)];
        console.log('Live update:', randomActivity);
        
        // In real app, this would update the UI
        // For now, just log to console
    }, 30000);
}

// Enhanced Form Validation
function initializeEnhancedValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField({ target: this });
            });
            
            input.addEventListener('input', function() {
                clearValidation({ target: this });
            });
        });
    });
}

// Loading States
function showLoadingState(element) {
    const btn = element.querySelector('.tracking-btn');
    const loading = element.querySelector('.btn-loading');
    
    if (btn && loading) {
        btn.disabled = true;
        btn.querySelector('i').classList.add('d-none');
        loading.classList.remove('d-none');
    }
}

function hideLoadingState(element) {
    const btn = element.querySelector('.tracking-btn');
    const loading = element.querySelector('.btn-loading');
    
    if (btn && loading) {
        btn.disabled = false;
        btn.querySelector('i').classList.remove('d-none');
        loading.classList.add('d-none');
    }
}

// Enhanced Tracking Form
function initializeEnhancedTrackingForm() {
    const trackingForm = document.getElementById('trackingForm');
    const newTrackingForm = document.getElementById('newTrackingForm');
    
    if (trackingForm) {
        trackingForm.addEventListener('submit', handleEnhancedTrackingSubmit);
        
        // Ensure form is properly initialized
        console.log('Tracking form initialized');
    }
    
    if (newTrackingForm) {
        newTrackingForm.addEventListener('submit', handleEnhancedNewTrackingSubmit);
        console.log('New tracking form initialized');
    }
    
    // Initialize scan button
    const scanBtn = document.getElementById('scanBtn');
    if (scanBtn) {
        scanBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Scan QR button clicked');
            showToast('Fitur scan QR akan segera tersedia', 'info');
        });
    }
    
    // Initialize quick access buttons
    const quickAccessBtns = document.querySelectorAll('.quick-access .btn');
    quickAccessBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const trackingNumber = this.textContent.trim();
            console.log('Quick access clicked:', trackingNumber);
            quickTrack(trackingNumber);
        });
    });
}

function handleEnhancedTrackingSubmit(e) {
    e.preventDefault();
    const trackingNumber = document.getElementById('trackingNumber').value.trim();
    
    console.log('Enhanced tracking form submitted with:', trackingNumber);
    
    if (trackingNumber) {
        showLoadingState(e.target);
        
        // Simulate API call delay
        setTimeout(() => {
            saveToRecentSearches(trackingNumber);
            window.location.href = `tracking.html?resi=${encodeURIComponent(trackingNumber)}`;
        }, 1000);
    } else {
        console.log('No tracking number provided');
        const input = document.getElementById('trackingNumber');
        input.classList.add('is-invalid');
        input.focus();
        showToast('Masukkan nomor resi terlebih dahulu', 'error');
    }
}

function handleEnhancedNewTrackingSubmit(e) {
    e.preventDefault();
    const trackingNumber = document.getElementById('newTrackingNumber').value.trim();
    
    console.log('Enhanced new tracking form submitted with:', trackingNumber);
    
    if (trackingNumber) {
        showLoadingState(e.target);
        
        setTimeout(() => {
            saveToRecentSearches(trackingNumber);
            window.location.href = `tracking.html?resi=${encodeURIComponent(trackingNumber)}`;
        }, 1000);
    } else {
        console.log('No tracking number provided');
        const input = document.getElementById('newTrackingNumber');
        input.classList.add('is-invalid');
        input.focus();
        showToast('Masukkan nomor resi terlebih dahulu', 'error');
    }
}

// Comprehensive Button Fix
function fixAllButtons() {
    console.log('🔧 Fixing all buttons...');
    
    // Get all possible button elements
    const allButtons = document.querySelectorAll(`
        button, 
        .btn, 
        a[role="button"], 
        input[type="button"], 
        input[type="submit"], 
        .tracking-btn, 
        .quick-access .btn,
        .notification-card .btn,
        .tool-card .btn,
        .dashboard-card .btn,
        .cta-section .btn
    `);
    
    console.log(`Found ${allButtons.length} buttons to fix`);
    
    allButtons.forEach((btn, index) => {
        // Force CSS properties
        btn.style.pointerEvents = 'auto';
        btn.style.cursor = 'pointer';
        btn.style.zIndex = '10';
        btn.style.position = 'relative';
        
        // Remove disabled state
        btn.removeAttribute('disabled');
        btn.disabled = false;
        
        // Add click event listener if not present
        if (!btn.hasAttribute('data-click-listener')) {
            btn.setAttribute('data-click-listener', 'true');
            
            btn.addEventListener('click', function(e) {
                console.log(`Button clicked: ${this.textContent.trim().substring(0, 30)}`);
                
                // Prevent default if it's a form button without proper handler
                if (this.type === 'submit' && !this.closest('form')) {
                    e.preventDefault();
                }
                
                // Add visual feedback
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            });
        }
        
        // Log button info
        console.log(`Button ${index + 1}:`, {
            text: btn.textContent.trim().substring(0, 20),
            type: btn.type || 'button',
            className: btn.className,
            id: btn.id
        });
    });
    
    console.log('✅ All buttons fixed!');
    return allButtons.length;
}

// Enhanced button initialization
function initializeAllButtons() {
    console.log('🚀 Initializing all buttons...');
    
    // Fix all buttons first
    const fixedCount = fixAllButtons();
    
    // Initialize specific problematic buttons
    initializeSpecificButtons();
    
    // Initialize specific button types
    initializeTrackingButtons();
    initializeQuickAccessButtons();
    initializeNotificationButtons();
    initializeToolButtons();
    initializeDashboardButtons();
    
    console.log(`✅ Initialized ${fixedCount} buttons`);
}

// Specific Button Handlers
function initializeSpecificButtons() {
    console.log('🎯 Initializing specific problematic buttons...');
    
    // Lacak Sekarang Button
    const trackingBtn = document.getElementById('trackingBtn');
    if (trackingBtn) {
        trackingBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('✅ Lacak Sekarang button clicked');
            
            const trackingNumber = document.getElementById('trackingNumber').value.trim();
            if (trackingNumber) {
                // Show loading state
                showLoadingState(this);
                
                // Simulate processing
                setTimeout(() => {
                    hideLoadingState(this);
                    // Redirect to tracking page
                    window.location.href = `tracking.html?resi=${encodeURIComponent(trackingNumber)}`;
                }, 1000);
            } else {
                showToast('Masukkan nomor resi terlebih dahulu', 'error');
                document.getElementById('trackingNumber').focus();
            }
        });
        console.log('✅ Lacak Sekarang button initialized');
    }
    
    // Scan QR Button
    const scanBtn = document.getElementById('scanBtn');
    if (scanBtn) {
        scanBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('✅ Scan QR button clicked');
            showToast('Fitur scan QR akan segera tersedia', 'info');
        });
        console.log('✅ Scan QR button initialized');
    }
    
    // Mulai Tracking Button
    const mulaiTrackingBtn = document.getElementById('mulaiTrackingBtn');
    if (mulaiTrackingBtn) {
        mulaiTrackingBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('✅ Mulai Tracking button clicked');
            
            // Focus on tracking input
            const trackingInput = document.getElementById('trackingNumber');
            if (trackingInput) {
                trackingInput.focus();
                trackingInput.scrollIntoView({ behavior: 'smooth' });
            } else {
                // Redirect to tracking page if input not found
                window.location.href = 'tracking.html';
            }
        });
        console.log('✅ Mulai Tracking button initialized');
    }
    
    // Ke Atas Button
    const keAtasBtn = document.getElementById('keAtasBtn');
    if (keAtasBtn) {
        keAtasBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('✅ Ke Atas button clicked');
            scrollToTop();
        });
        console.log('✅ Ke Atas button initialized');
    }
    
    console.log('🎯 All specific buttons initialized successfully');
}

// EMERGENCY INLINE HANDLERS - BACKUP FOR BUTTON CLICKS
function handleTrackingClick(event) {
    event.preventDefault();
    event.stopPropagation();
    console.log('🚨 EMERGENCY: Lacak Sekarang button clicked via inline handler');
    
    const trackingNumber = document.getElementById('trackingNumber').value.trim();
    if (trackingNumber) {
        showToast(`Tracking nomor: ${trackingNumber}`, 'success');
        setTimeout(() => {
            window.location.href = `tracking.html?resi=${encodeURIComponent(trackingNumber)}`;
        }, 1000);
    } else {
        showToast('Masukkan nomor resi terlebih dahulu', 'error');
        document.getElementById('trackingNumber').focus();
    }
}

function handleScanClick(event) {
    event.preventDefault();
    event.stopPropagation();
    console.log('🚨 EMERGENCY: Scan QR button clicked via inline handler');
    showToast('Fitur scan QR akan segera tersedia', 'info');
}

function handleMulaiTrackingClick(event) {
    event.preventDefault();
    event.stopPropagation();
    console.log('🚨 EMERGENCY: Mulai Tracking button clicked via inline handler');
    
    const trackingInput = document.getElementById('trackingNumber');
    if (trackingInput) {
        trackingInput.focus();
        trackingInput.scrollIntoView({ behavior: 'smooth' });
        showToast('Fokus ke input tracking', 'info');
    } else {
        window.location.href = 'tracking.html';
    }
}

function handleKeAtasClick(event) {
    event.preventDefault();
    event.stopPropagation();
    console.log('🚨 EMERGENCY: Ke Atas button clicked via inline handler');
    
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
    showToast('Scroll ke atas', 'info');
}

// EMERGENCY BUTTON FORCE FUNCTION
function emergencyButtonFix() {
    console.log('🚨 EMERGENCY: Applying ultra-aggressive button fix...');
    
    const allButtons = document.querySelectorAll('button, .btn, a[role="button"], input[type="button"], input[type="submit"]');
    
    allButtons.forEach((btn, index) => {
        // Force all CSS properties
        btn.style.setProperty('cursor', 'pointer', 'important');
        btn.style.setProperty('pointer-events', 'auto', 'important');
        btn.style.setProperty('z-index', '9999', 'important');
        btn.style.setProperty('position', 'relative', 'important');
        btn.style.setProperty('display', 'inline-block', 'important');
        btn.style.setProperty('visibility', 'visible', 'important');
        btn.style.setProperty('opacity', '1', 'important');
        btn.style.setProperty('user-select', 'none', 'important');
        btn.style.setProperty('touch-action', 'manipulation', 'important');
        
        // Remove disabled state
        btn.removeAttribute('disabled');
        btn.disabled = false;
        
        // Add emergency click handler if not present
        if (!btn.hasAttribute('data-emergency-handler')) {
            btn.setAttribute('data-emergency-handler', 'true');
            
            // Multiple event types for maximum compatibility
            ['click', 'mousedown', 'touchstart'].forEach(eventType => {
                btn.addEventListener(eventType, function(e) {
                    console.log(`🚨 EMERGENCY: Button clicked via ${eventType}:`, this.textContent.trim().substring(0, 20));
                    
                    // Add visual feedback
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = '';
                    }, 150);
                    
                    // Handle specific buttons
                    if (this.id === 'trackingBtn') {
                        handleTrackingClick(e);
                    } else if (this.id === 'scanBtn') {
                        handleScanClick(e);
                    } else if (this.id === 'mulaiTrackingBtn') {
                        handleMulaiTrackingClick(e);
                    } else if (this.id === 'keAtasBtn') {
                        handleKeAtasClick(e);
                    }
                }, { capture: true, passive: false });
            });
        }
        
        console.log(`🚨 EMERGENCY: Fixed button ${index + 1}: ${btn.textContent.trim().substring(0, 20)}`);
    });
    
    console.log(`🚨 EMERGENCY: Fixed ${allButtons.length} buttons with ultra-aggressive approach`);
    return allButtons.length;
}

function initializeQuickAccessButtons() {
    const quickAccessBtns = document.querySelectorAll('.quick-access .btn');
    quickAccessBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const trackingNumber = this.textContent.trim();
            console.log('✅ Quick access clicked:', trackingNumber);
            quickTrack(trackingNumber);
        });
    });
    console.log(`✅ ${quickAccessBtns.length} quick access buttons initialized`);
}

function initializeNotificationButtons() {
    const notificationBtns = document.querySelectorAll('.notification-card .btn');
    notificationBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.textContent.trim();
            console.log('✅ Notification button clicked:', action);
            
            if (action.includes('Notifikasi')) {
                requestNotificationPermission();
            } else if (action.includes('Email')) {
                subscribeEmailUpdates();
            } else if (action.includes('WhatsApp')) {
                connectWhatsApp();
            }
        });
    });
    console.log(`✅ ${notificationBtns.length} notification buttons initialized`);
}

function initializeToolButtons() {
    const toolBtns = document.querySelectorAll('.tool-card .btn');
    toolBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.textContent.trim();
            console.log('✅ Tool button clicked:', action);
            
            if (action.includes('Kalkulator')) {
                // Initialize calculator
                console.log('Calculator tool activated');
            } else if (action.includes('QR')) {
                // Initialize QR generator
                console.log('QR generator tool activated');
            }
        });
    });
    console.log(`✅ ${toolBtns.length} tool buttons initialized`);
}

function initializeDashboardButtons() {
    const dashboardBtns = document.querySelectorAll('.dashboard-card .btn, .cta-section .btn');
    dashboardBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.textContent.trim();
            console.log('✅ Dashboard button clicked:', action);
            
            // Handle different dashboard actions
            if (action.includes('Mulai')) {
                document.getElementById('trackingNumber')?.focus();
            } else if (action.includes('Pelajari')) {
                window.location.href = 'about.html';
            }
        });
    });
    console.log(`✅ ${dashboardBtns.length} dashboard buttons initialized`);
}

// Debug function to check element states
function debugElementStates() {
    const trackingForm = document.getElementById('trackingForm');
    const trackingBtn = document.querySelector('.tracking-btn');
    const scanBtn = document.getElementById('scanBtn');
    const quickBtns = document.querySelectorAll('.quick-access .btn');
    
    console.log('Element states:');
    console.log('Tracking form:', trackingForm ? 'Found' : 'Not found');
    console.log('Tracking button:', trackingBtn ? 'Found' : 'Not found');
    console.log('Scan button:', scanBtn ? 'Found' : 'Not found');
    console.log('Quick access buttons:', quickBtns.length);
    
    if (trackingBtn) {
        console.log('Tracking button styles:', {
            pointerEvents: getComputedStyle(trackingBtn).pointerEvents,
            cursor: getComputedStyle(trackingBtn).cursor,
            zIndex: getComputedStyle(trackingBtn).zIndex
        });
    }
}

function initializeBootstrapComponents() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Initialize popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
}

// ========================================
// Contact Form
// ========================================

function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearValidation);
        });
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Validate form
    if (validateForm(form)) {
        // Show success modal (demo)
        const modal = new bootstrap.Modal(document.getElementById('contactSuccessModal'));
        modal.show();
        
        // Reset form
        form.reset();
        form.classList.remove('was-validated');
    } else {
        form.classList.add('was-validated');
    }
}

function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!validateField({ target: field })) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    // Remove previous validation classes
    field.classList.remove('is-valid', 'is-invalid');
    
    // Check if field is required and empty
    if (field.hasAttribute('required') && !value) {
        field.classList.add('is-invalid');
        return false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            field.classList.add('is-invalid');
            return false;
        }
    }
    
    // If we get here, field is valid
    if (value) {
        field.classList.add('is-valid');
    }
    
    return true;
}

function clearValidation(e) {
    const field = e.target;
    field.classList.remove('is-valid', 'is-invalid');
}

// ========================================
// Recent Searches Management
// ========================================

function loadRecentSearches() {
    const saved = localStorage.getItem('shipmentTrackerRecentSearches');
    if (saved) {
        recentSearches = JSON.parse(saved);
        renderRecentSearches();
    }
}

function saveToRecentSearches(trackingNumber) {
    // Remove if already exists
    recentSearches = recentSearches.filter(item => item !== trackingNumber);
    
    // Add to beginning
    recentSearches.unshift(trackingNumber);
    
    // Keep only last 5
    recentSearches = recentSearches.slice(0, 5);
    
    // Save to localStorage
    localStorage.setItem('shipmentTrackerRecentSearches', JSON.stringify(recentSearches));
    
    // Update UI
    renderRecentSearches();
}

function renderRecentSearches() {
    const container = document.getElementById('recentSearches');
    const list = document.getElementById('recentList');
    
    if (container && list && recentSearches.length > 0) {
        container.style.display = 'block';
        
        list.innerHTML = recentSearches.map(trackingNumber => `
            <button class="btn btn-sm btn-outline-secondary me-2 mb-1" 
                    onclick="searchTracking('${trackingNumber}')">
                ${trackingNumber}
            </button>
        `).join('');
    }
}

function searchTracking(trackingNumber) {
    window.location.href = `tracking.html?resi=${encodeURIComponent(trackingNumber)}`;
}

// ========================================
// Smooth Scrolling
// ========================================

function initializeSmoothScrolling() {
    // Handle anchor links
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
}


// ========================================
// AOS Animation Initialization
// ========================================

function initializeAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100,
            delay: 100
        });
    }
}

function initializeApp() {
    // Initialize AOS animations
    initializeAOS();
    
    // Initialize Bootstrap components
    initializeBootstrapComponents();
    
    // Initialize enhanced tracking form
    initializeEnhancedTrackingForm();
    
    // Initialize contact form
    initializeContactForm();
    
    // Load recent searches
    loadRecentSearches();
    
    // Initialize smooth scrolling
    initializeSmoothScrolling();
    
    // Initialize enhanced features
    initializeSearchSuggestions();
    initializeEstimationCalculator();
    initializeQRGenerator();
    initializeLiveActivity();
    initializeEnhancedValidation();
    
    // EMERGENCY: Apply ultra-aggressive button fix
    emergencyButtonFix();
    
    // Initialize all buttons comprehensively
    initializeAllButtons();
    
    // Debug element states
    setTimeout(() => {
        debugElementStates();
    }, 500);
    
    // Animate counters when they come into view
    setTimeout(() => {
        initializeCounters();
    }, 1000);
    
    console.log('El Move initialized successfully with EMERGENCY button fixes');
}

// ========================================
// Bootstrap Components Initialization
// ========================================

function initializeBootstrapComponents() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Initialize popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
}

// ========================================
// Tracking Form
// ========================================

function initializeTrackingForm() {
    const trackingForm = document.getElementById('trackingForm');
    const newTrackingForm = document.getElementById('newTrackingForm');
    
    if (trackingForm) {
        trackingForm.addEventListener('submit', handleTrackingSubmit);
    }
    
    if (newTrackingForm) {
        newTrackingForm.addEventListener('submit', handleNewTrackingSubmit);
    }
}

function handleTrackingSubmit(e) {
    e.preventDefault();
    const trackingNumber = document.getElementById('trackingNumber').value.trim();
    
    console.log('Tracking form submitted with:', trackingNumber);
    
    if (trackingNumber) {
        // Save to recent searches
        saveToRecentSearches(trackingNumber);
        
        // Redirect to tracking page
        window.location.href = `tracking.html?resi=${encodeURIComponent(trackingNumber)}`;
    } else {
        console.log('No tracking number provided');
        // Show error message
        const input = document.getElementById('trackingNumber');
        input.classList.add('is-invalid');
        input.focus();
    }
}

function handleNewTrackingSubmit(e) {
    e.preventDefault();
    const trackingNumber = document.getElementById('newTrackingNumber').value.trim();
    
    console.log('New tracking form submitted with:', trackingNumber);
    
    if (trackingNumber) {
        // Save to recent searches
        saveToRecentSearches(trackingNumber);
        
        // Redirect to tracking page
        window.location.href = `tracking.html?resi=${encodeURIComponent(trackingNumber)}`;
    } else {
        console.log('No tracking number provided');
        // Show error message
        const input = document.getElementById('newTrackingNumber');
        input.classList.add('is-invalid');
        input.focus();
    }
}

// ========================================
// Contact Form
// ========================================

function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearValidation);
        });
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Validate form
    if (validateForm(form)) {
        // Show success modal (demo)
        const modal = new bootstrap.Modal(document.getElementById('contactSuccessModal'));
        modal.show();
        
        // Reset form
        form.reset();
        form.classList.remove('was-validated');
    } else {
        form.classList.add('was-validated');
    }
}

function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!validateField({ target: field })) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    // Remove previous validation classes
    field.classList.remove('is-valid', 'is-invalid');
    
    // Check if field is required and empty
    if (field.hasAttribute('required') && !value) {
        field.classList.add('is-invalid');
        return false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            field.classList.add('is-invalid');
            return false;
        }
    }
    
    // If we get here, field is valid
    if (value) {
        field.classList.add('is-valid');
    }
    
    return true;
}

function clearValidation(e) {
    const field = e.target;
    field.classList.remove('is-valid', 'is-invalid');
}

// ========================================
// Recent Searches Management
// ========================================

function loadRecentSearches() {
    const saved = localStorage.getItem('shipmentTrackerRecentSearches');
    if (saved) {
        recentSearches = JSON.parse(saved);
        renderRecentSearches();
    }
}

function saveToRecentSearches(trackingNumber) {
    // Remove if already exists
    recentSearches = recentSearches.filter(item => item !== trackingNumber);
    
    // Add to beginning
    recentSearches.unshift(trackingNumber);
    
    // Keep only last 5
    recentSearches = recentSearches.slice(0, 5);
    
    // Save to localStorage
    localStorage.setItem('shipmentTrackerRecentSearches', JSON.stringify(recentSearches));
    
    // Update UI
    renderRecentSearches();
}

function renderRecentSearches() {
    const container = document.getElementById('recentSearches');
    const list = document.getElementById('recentList');
    
    if (container && list && recentSearches.length > 0) {
        container.style.display = 'block';
        
        list.innerHTML = recentSearches.map(trackingNumber => `
            <button class="btn btn-sm btn-outline-secondary me-2 mb-1" 
                    onclick="searchTracking('${trackingNumber}')">
                ${trackingNumber}
            </button>
        `).join('');
    }
}

function searchTracking(trackingNumber) {
    window.location.href = `tracking.html?resi=${encodeURIComponent(trackingNumber)}`;
}

// ========================================
// Utility Functions
// ========================================

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function formatDateShort(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text);
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        return new Promise((resolve, reject) => {
            if (document.execCommand('copy')) {
                resolve();
            } else {
                reject();
            }
            document.body.removeChild(textArea);
        });
    }
}

function showToast(message, type = 'success') {
    const toastElement = document.getElementById('trackingToast');
    if (toastElement) {
        const toastBody = toastElement.querySelector('.toast-body');
        const toastIcon = toastElement.querySelector('.toast-header i');
        
        toastBody.textContent = message;
        
        // Update icon based on type
        if (type === 'success') {
            toastIcon.className = 'bi bi-check-circle-fill text-success me-2';
        } else if (type === 'error') {
            toastIcon.className = 'bi bi-exclamation-triangle-fill text-warning me-2';
        }
        
        const toast = new bootstrap.Toast(toastElement);
        toast.show();
    }
}

function parseQueryString() {
    const params = new URLSearchParams(window.location.search);
    const result = {};
    
    for (const [key, value] of params) {
        result[key] = value;
    }
    
    return result;
}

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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ========================================
// Smooth Scrolling
// ========================================

function initializeSmoothScrolling() {
    // Handle anchor links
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
}

// ========================================
// Web Share API
// ========================================

function shareTracking(trackingNumber) {
    if (navigator.share) {
        navigator.share({
            title: 'Shipment Tracking',
            text: `Lacak pengiriman dengan nomor resi: ${trackingNumber}`,
            url: window.location.href
        }).catch(err => {
            console.log('Error sharing:', err);
            fallbackShare(trackingNumber);
        });
    } else {
        fallbackShare(trackingNumber);
    }
}

function fallbackShare(trackingNumber) {
    // Copy URL to clipboard
    copyToClipboard(window.location.href).then(() => {
        showToast('Link tracking berhasil disalin ke clipboard!');
    }).catch(() => {
        showToast('Gagal menyalin link. Silakan salin manual.', 'error');
    });
}

// ========================================
// Error Handling
// ========================================

window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
});

// ========================================
// Export functions for use in other files
// ========================================

window.ShipmentTracker = {
    formatDate,
    formatDateShort,
    copyToClipboard,
    showToast,
    parseQueryString,
    debounce,
    throttle,
    shareTracking,
    saveToRecentSearches,
    loadRecentSearches
};
