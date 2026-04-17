function activateTab(tabId) {
    // Buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        if (btn.dataset.tab === tabId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Panes
    document.querySelectorAll('.tab-pane').forEach(pane => {
        if (pane.id === 'tab-' + tabId) {
            pane.classList.add('active');
        } else {
            pane.classList.remove('active');
        }
    });
}

// Attach event listeners to tab buttons
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
});

// Count up logic
function animateCounters() {
    const counters = document.querySelectorAll('.count-up');
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const isDecimal = target % 1 !== 0;
        const steps = 60;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = isDecimal ? target.toFixed(1) : target;
                clearInterval(timer);
            } else {
                counter.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
            }
        }, 30);
    });
}

// 3D Card Hover Effect (Vanilla Tilt approximation)
const tiltCard = document.getElementById('tiltCard');
if (tiltCard) {
    let bounds;
    
    function updateBounds() {
        bounds = tiltCard.getBoundingClientRect();
    }
    
    document.addEventListener('mousemove', (e) => {
        if (!bounds) updateBounds();
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        // Check if mouse is near the card
        if (
            mouseX > bounds.left - 200 && mouseX < bounds.right + 200 &&
            mouseY > bounds.top - 200 && mouseY < bounds.bottom + 200
        ) {
            const centerX = bounds.left + bounds.width / 2;
            const centerY = bounds.top + bounds.height / 2;
            
            const rotateX = ((mouseY - centerY) / (bounds.height / 2)) * -15; // Max 15deg
            const rotateY = ((mouseX - centerX) / (bounds.width / 2)) * 15;
            
            tiltCard.style.transform = `rotateX(${rotateX + 10}deg) rotateY(${rotateY + 15}deg)`;
        } else {
            tiltCard.style.transform = `rotateX(10deg) rotateY(15deg)`;
        }
    });

    window.addEventListener('scroll', updateBounds);
    window.addEventListener('resize', updateBounds);
}

// Initialize Charts
let revenueChartInstance, crmChartInstance;

function initCharts() {
    // Revenue Chart
    const revCtx = document.getElementById('revenueChart');
    if (revCtx) {
        revenueChartInstance = new Chart(revCtx, {
            type: 'doughnut',
            data: {
                labels: ['Subscription', 'Txn Fee', 'Sales', 'Affiliate', 'Ads'],
                datasets: [{
                    data: [184, 121, 82, 58, 37],
                    backgroundColor: [
                        '#6366f1', // Indigo
                        '#8b5cf6', // Violet
                        '#3b82f6', // Blue
                        '#10b981', // Emerald
                        '#f59e0b'  // Amber
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: { color: '#f0f0f5', font: { family: 'Inter', size: 10 } }
                    }
                },
                cutout: '75%'
            }
        });
    }

    // CRM Chart
    const crmCtx = document.getElementById('crmChart');
    if (crmCtx) {
        crmChartInstance = new Chart(crmCtx, {
            type: 'bar',
            data: {
                labels: ['Positive', 'Neutral', 'Negative (Flagged)'],
                datasets: [{
                    label: 'Report Volume',
                    data: [120, 180, 700],
                    backgroundColor: ['#10b981', '#6366f1', '#f43f5e'],
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { 
                        beginAtZero: true, 
                        grid: { color: 'rgba(255,255,255,0.05)' },
                        ticks: { color: '#9ba0aa' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#9ba0aa' }
                    }
                },
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }
}

// Security Auth Demo
window.handleDemoLogin = function(event) {
    event.preventDefault();
    const msg = document.getElementById('scMsg');
    
    // Simulate validation
    msg.textContent = 'Verifying payload... Negotiating TLS... MFA Authenticated ✅';
    msg.classList.remove('hidden');
    msg.style.color = '#10b981';
    
    setTimeout(() => {
        msg.textContent = 'Demo Successful! Secure token generated (HMAC-SHA256).';
    }, 1200);
}

// On Load Execute
window.addEventListener('DOMContentLoaded', () => {
    animateCounters();
    // setTimeout to ensure chart.js is loaded from CDN
    setTimeout(initCharts, 500);
});
