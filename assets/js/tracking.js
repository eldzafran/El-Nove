/**
 * El Move - Tracking Logic
 * Handles shipment tracking functionality and data rendering
 */

// ========================================
// Global Variables
// ========================================

let shipmentData = null;
let currentTrackingNumber = '';
let timelineFilter = 'all';

// ========================================
// DOM Content Loaded
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('tracking.html')) {
        initializeTrackingPage();
    }
});

// ========================================
// Initialize Tracking Page
// ========================================

function initializeTrackingPage() {
    // Get tracking number from URL or localStorage
    const params = window.ShipmentTracker.parseQueryString();
    currentTrackingNumber = params.resi || getLastTrackingNumber();
    
    if (currentTrackingNumber) {
        // Update search form
        const searchInput = document.getElementById('newTrackingNumber');
        if (searchInput) {
            searchInput.value = currentTrackingNumber;
        }
        
        // Load shipment data
        loadShipmentData();
    } else {
        showNotFoundState();
    }
    
    // Initialize timeline filter
    initializeTimelineFilter();
    
    // Initialize copy and share buttons
    initializeActionButtons();
    
    console.log('Tracking page initialized');
}

// ========================================
// Load Shipment Data
// ========================================

async function loadShipmentData() {
    showLoadingState();
    
    try {
        console.log('Loading shipment data for:', currentTrackingNumber);
        const response = await fetch('./assets/data/shipments.json');
        if (!response.ok) {
            throw new Error(`Failed to fetch shipment data: ${response.status}`);
        }
        
        const shipments = await response.json();
        console.log('Loaded shipments:', shipments.length);
        
        const shipment = shipments.find(s => s.tracking_number === currentTrackingNumber);
        console.log('Found shipment:', shipment);
        
        if (shipment) {
            shipmentData = shipment;
            renderTrackingResults();
            hideLoadingState();
        } else {
            console.log('Shipment not found for tracking number:', currentTrackingNumber);
            hideLoadingState();
            showNotFoundState();
        }
    } catch (error) {
        console.error('Error loading shipment data:', error);
        hideLoadingState();
        showNotFoundState();
    }
}

// ========================================
// Render Tracking Results
// ========================================

function renderTrackingResults() {
    if (!shipmentData) return;
    
    // Show results container
    const resultsContainer = document.getElementById('trackingResults');
    if (resultsContainer) {
        resultsContainer.style.display = 'block';
    }
    
    // Render summary
    renderSummary();
    
    // Render status progress
    renderStatusProgress();
    
    // Render shipment details
    renderShipmentDetails();
    
    // Render timeline
    renderTimeline();
    
    // Initialize AOS for new elements
    if (typeof AOS !== 'undefined') {
        AOS.refresh();
    }
}

function renderSummary() {
    // Update tracking number display
    const trackingNumberDisplay = document.getElementById('trackingNumberDisplay');
    if (trackingNumberDisplay) {
        trackingNumberDisplay.textContent = shipmentData.tracking_number;
    }
    
    // Update courier name
    const courierName = document.getElementById('courierName');
    if (courierName) {
        courierName.textContent = shipmentData.courier;
    }
    
    // Update ETA
    const etaDate = document.getElementById('etaDate');
    if (etaDate) {
        etaDate.textContent = window.ShipmentTracker.formatDate(shipmentData.eta);
    }
}

function renderStatusProgress() {
    const statusProgress = document.getElementById('statusProgress');
    if (!statusProgress) return;
    
    const statusSteps = [
        { key: 'Order created', label: 'Pesanan Dibuat', icon: 'bi-file-text' },
        { key: 'Di gudang', label: 'Di Gudang', icon: 'bi-building' },
        { key: 'Dalam perjalanan', label: 'Dalam Perjalanan', icon: 'bi-truck' },
        { key: 'Di kota tujuan', label: 'Di Kota Tujuan', icon: 'bi-geo-alt' },
        { key: 'Out for delivery', label: 'Sedang Dikirim', icon: 'bi-box-seam' },
        { key: 'Delivered', label: 'Terkirim', icon: 'bi-check-circle' }
    ];
    
    const currentStatus = shipmentData.status;
    const currentIndex = statusSteps.findIndex(step => step.key === currentStatus);
    
    const progressHTML = `
        <div class="progress-steps">
            ${statusSteps.map((step, index) => {
                let stepClass = 'upcoming';
                let iconClass = 'upcoming';
                
                if (index < currentIndex) {
                    stepClass = 'completed';
                    iconClass = 'completed';
                } else if (index === currentIndex) {
                    stepClass = 'active';
                    iconClass = 'active';
                }
                
                return `
                    <div class="progress-step">
                        <div class="step-icon ${iconClass}">
                            <i class="${step.icon}"></i>
                        </div>
                        <div class="step-label ${stepClass}">${step.label}</div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
    
    statusProgress.innerHTML = progressHTML;
}

function renderShipmentDetails() {
    // Update sender details
    const senderName = document.getElementById('senderName');
    const senderAddress = document.getElementById('senderAddress');
    
    if (senderName) senderName.textContent = shipmentData.sender;
    if (senderAddress) senderAddress.textContent = shipmentData.sender_address || 'Alamat pengirim tidak tersedia';
    
    // Update receiver details
    const receiverName = document.getElementById('receiverName');
    const receiverAddress = document.getElementById('receiverAddress');
    
    if (receiverName) receiverName.textContent = shipmentData.receiver;
    if (receiverAddress) receiverAddress.textContent = shipmentData.destination;
}

function renderTimeline() {
    const timelineContainer = document.getElementById('timelineContainer');
    if (!timelineContainer) return;
    
    let filteredHistory = [...shipmentData.history];
    
    // Apply timeline filter
    if (timelineFilter !== 'all') {
        const now = new Date();
        const filterDate = new Date();
        
        if (timelineFilter === 'week') {
            filterDate.setDate(now.getDate() - 7);
        } else if (timelineFilter === 'month') {
            filterDate.setMonth(now.getMonth() - 1);
        }
        
        filteredHistory = filteredHistory.filter(item => {
            const itemDate = new Date(item.datetime);
            return itemDate >= filterDate;
        });
    }
    
    // Sort by date (newest first)
    filteredHistory.sort((a, b) => new Date(b.datetime) - new Date(a.datetime));
    
    if (filteredHistory.length === 0) {
        timelineContainer.innerHTML = `
            <div class="text-center text-muted py-4">
                <i class="bi bi-clock-history fs-1 mb-3"></i>
                <p>Tidak ada riwayat dalam periode yang dipilih.</p>
            </div>
        `;
        return;
    }
    
    const timelineHTML = `
        <div class="timeline">
            ${filteredHistory.map((item, index) => `
                <div class="timeline-item" data-aos="fade-up" data-aos-delay="${index * 100}">
                    <div class="timeline-content">
                        <div class="timeline-date">
                            <i class="bi bi-calendar me-2"></i>
                            ${window.ShipmentTracker.formatDate(item.datetime)}
                        </div>
                        <div class="timeline-location">
                            <i class="bi bi-geo-alt me-2"></i>
                            ${item.location}
                        </div>
                        <div class="timeline-status">
                            ${item.status}
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    timelineContainer.innerHTML = timelineHTML;
}

// ========================================
// Timeline Filter
// ========================================

function initializeTimelineFilter() {
    const filterButtons = document.querySelectorAll('input[name="timelineFilter"]');
    
    filterButtons.forEach(button => {
        button.addEventListener('change', function() {
            timelineFilter = this.value;
            if (shipmentData) {
                renderTimeline();
            }
        });
    });
}

// ========================================
// Action Buttons
// ========================================

function initializeActionButtons() {
    // Copy tracking number button
    const copyBtn = document.getElementById('copyTrackingBtn');
    if (copyBtn) {
        copyBtn.addEventListener('click', function() {
            copyTrackingNumber();
        });
    }
    
    // Share button
    const shareBtn = document.getElementById('shareBtn');
    if (shareBtn) {
        shareBtn.addEventListener('click', function() {
            shareTracking();
        });
    }
}

function copyTrackingNumber() {
    if (currentTrackingNumber) {
        window.ShipmentTracker.copyToClipboard(currentTrackingNumber).then(() => {
            window.ShipmentTracker.showToast('Nomor resi berhasil disalin ke clipboard!');
        }).catch(() => {
            window.ShipmentTracker.showToast('Gagal menyalin nomor resi.', 'error');
        });
    }
}

function shareTracking() {
    if (currentTrackingNumber) {
        window.ShipmentTracker.shareTracking(currentTrackingNumber);
    }
}

// ========================================
// State Management
// ========================================

function showLoadingState() {
    const loadingState = document.getElementById('loadingState');
    const notFoundState = document.getElementById('notFoundState');
    const trackingResults = document.getElementById('trackingResults');
    
    if (loadingState) loadingState.style.display = 'block';
    if (notFoundState) notFoundState.style.display = 'none';
    if (trackingResults) trackingResults.style.display = 'none';
}

function hideLoadingState() {
    const loadingState = document.getElementById('loadingState');
    if (loadingState) loadingState.style.display = 'none';
}

function showNotFoundState() {
    const loadingState = document.getElementById('loadingState');
    const notFoundState = document.getElementById('notFoundState');
    const trackingResults = document.getElementById('trackingResults');
    
    if (loadingState) loadingState.style.display = 'none';
    if (notFoundState) notFoundState.style.display = 'block';
    if (trackingResults) trackingResults.style.display = 'none';
}

// ========================================
// Utility Functions
// ========================================

function getLastTrackingNumber() {
    const recentSearches = JSON.parse(localStorage.getItem('shipmentTrackerRecentSearches') || '[]');
    return recentSearches[0] || '';
}

function getStatusColor(status) {
    const statusColors = {
        'Order created': 'primary',
        'Di gudang': 'info',
        'Dalam perjalanan': 'warning',
        'Di kota tujuan': 'info',
        'Out for delivery': 'warning',
        'Delivered': 'success'
    };
    
    return statusColors[status] || 'secondary';
}

function getStatusIcon(status) {
    const statusIcons = {
        'Order created': 'bi-file-text',
        'Di gudang': 'bi-building',
        'Dalam perjalanan': 'bi-truck',
        'Di kota tujuan': 'bi-geo-alt',
        'Out for delivery': 'bi-box-seam',
        'Delivered': 'bi-check-circle'
    };
    
    return statusIcons[status] || 'bi-question-circle';
}

// ========================================
// Error Handling
// ========================================

function handleTrackingError(error) {
    console.error('Tracking error:', error);
    
    const errorMessage = error.message || 'Terjadi kesalahan saat memuat data tracking';
    window.ShipmentTracker.showToast(errorMessage, 'error');
    
    showNotFoundState();
}

// ========================================
// Export functions for global access
// ========================================

window.TrackingPage = {
    loadShipmentData,
    renderTrackingResults,
    copyTrackingNumber,
    shareTracking,
    getStatusColor,
    getStatusIcon
};
