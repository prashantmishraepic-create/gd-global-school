// Admin Login
const adminLoginForm = document.getElementById('adminLoginForm');
const adminLoginPage = document.getElementById('adminLoginPage');
const adminDashboard = document.getElementById('adminDashboard');

if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('adminUsername').value;
        const password = document.getElementById('adminPassword').value;
        
        // Demo authentication
        if (username && password) {
            adminLoginPage.style.display = 'none';
            adminDashboard.style.display = 'flex';
            initializeAdminDashboard();
        } else {
            alert('Please enter valid credentials');
        }
    });
}

// Password Toggle
const adminTogglePass = document.querySelector('.admin-toggle-pass');
if (adminTogglePass) {
    adminTogglePass.addEventListener('click', function() {
        const passwordInput = document.getElementById('adminPassword');
        const icon = this.querySelector('i');
        
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            passwordInput.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    });
}

// Admin Navigation
const adminNavItems = document.querySelectorAll('.admin-nav-item');
const adminSections = document.querySelectorAll('.admin-section');
const adminPageTitle = document.getElementById('adminPageTitle');

adminNavItems.forEach(item => {
    item.addEventListener('click', (e) => {
        if (item.getAttribute('onclick')) return; // Skip logout link
        
        e.preventDefault();
        const targetSection = item.dataset.section;
        
        if (!targetSection) return;
        
        // Update active nav item
        adminNavItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        // Show target section
        adminSections.forEach(section => section.classList.remove('active'));
        const targetElement = document.getElementById(targetSection);
        if (targetElement) {
            targetElement.classList.add('active');
        }
        
        // Update page title
        const sectionTitle = item.querySelector('span').textContent;
        adminPageTitle.textContent = sectionTitle;
    });
});

// Mobile Menu Toggle
const adminMenuToggle = document.getElementById('adminMenuToggle');
const adminSidebar = document.getElementById('adminSidebar');

if (adminMenuToggle) {
    adminMenuToggle.addEventListener('click', () => {
        adminSidebar.classList.toggle('active');
    });
}

// Admin Logout
function adminLogout() {
    if (confirm('Are you sure you want to logout?')) {
        adminDashboard.style.display = 'none';
        adminLoginPage.style.display = 'flex';
        document.getElementById('adminLoginForm').reset();
    }
}

// Initialize Admin Dashboard
function initializeAdminDashboard() {
    initializeEnrollmentChart();
    initializeFeeChart();
    initializeCounterAnimations();
}

// Enrollment Chart
function initializeEnrollmentChart() {
    const ctx = document.getElementById('enrollmentChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan'],
            datasets: [{
                label: 'Total Students',
                data: [1420, 1445, 1478, 1502, 1518, 1542],
                borderColor: '#7C3AED',
                backgroundColor: 'rgba(124,58,237,0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#7C3AED',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#1F2937',
                    padding: 12,
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#7C3AED',
                    borderWidth: 1
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 1400,
                    max: 1600,
                    grid: {
                        color: 'rgba(0,0,0,0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Fee Chart
function initializeFeeChart() {
    const ctx = document.getElementById('feeChart');
    if (!ctx) return;
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Collected',
                data: [8.5, 11.2, 9.8, 12.5],
                backgroundColor: '#10B981',
                borderRadius: 8
            }, {
                label: 'Pending',
                data: [2.5, 1.8, 3.2, 0.5],
                backgroundColor: '#EF4444',
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 15
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '₹' + value + 'L';
                        }
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Counter Animations
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = formatNumber(target) + (element.dataset.suffix || '');
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(start)) + (element.dataset.suffix || '');
        }
    }, 16);
}

function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function initializeCounterAnimations() {
    const statNumbers = document.querySelectorAll('.stat-box-data h3');
    statNumbers.forEach(stat => {
        const text = stat.textContent;
        
        // Handle different formats
        if (text.includes('₹')) {
            const number = parseFloat(text.replace(/[^0-9.]/g, ''));
            stat.dataset.suffix = text.replace(/[0-9.]/g, '');
            stat.textContent = '0';
            setTimeout(() => animateCounter(stat, number), 300);
        } else if (text.includes('%')) {
            const number = parseFloat(text.replace('%', ''));
            stat.dataset.suffix = '%';
            stat.textContent = '0';
            setTimeout(() => animateCounter(stat, number), 300);
        } else {
            const number = parseInt(text.replace(/[^0-9]/g, ''));
            if (number) {
                stat.textContent = '0';
                setTimeout(() => animateCounter(stat, number), 300);
            }
        }
    });
}

// Quick Action Buttons
const quickActionButtons = document.querySelectorAll('.quick-action-btn');
quickActionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const action = btn.querySelector('span').textContent;
        alert(`${action} feature will be implemented here`);
    });
});

// Action Buttons in Pending Actions
const actionButtons = document.querySelectorAll('.action-btn');
actionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Action will be processed');
    });
});

// Table Action Icons
const tableActions = document.querySelectorAll('.action-icon');
tableActions.forEach(action => {
    action.addEventListener('click', () => {
        const actionType = action.getAttribute('title');
        alert(`${actionType} action will be implemented`);
    });
});

// Animation on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animations
document.querySelectorAll('.admin-stat-box, .admin-chart-card, .admin-list-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(card);
});

// Notification Button
const adminNotification = document.querySelector('.admin-notification');
if (adminNotification) {
    adminNotification.addEventListener('click', () => {
        alert('Notifications: \n- 15 Fee reminders pending\n- 12 New admissions\n- 3 Faculty leave requests\n- 2 System updates');
    });
}

// Primary and Secondary Buttons
const primaryBtns = document.querySelectorAll('.primary-btn');
primaryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('This will open a form to add new records');
    });
});

const secondaryBtns = document.querySelectorAll('.secondary-btn');
secondaryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('Data export functionality will be implemented');
    });
});

// Filter Functionality (Demo)
const filterSelects = document.querySelectorAll('.filter-select');
filterSelects.forEach(select => {
    select.addEventListener('change', () => {
        console.log('Filter applied:', select.value);
    });
});

const filterSearch = document.querySelector('.filter-search');
if (filterSearch) {
    filterSearch.addEventListener('input', (e) => {
        console.log('Searching for:', e.target.value);
    });
}

// Table Checkbox (Select All)
const tableCheckboxes = document.querySelectorAll('.admin-table input[type="checkbox"]');
if (tableCheckboxes.length > 0) {
    const headerCheckbox = document.querySelector('.admin-table thead input[type="checkbox"]');
    const rowCheckboxes = document.querySelectorAll('.admin-table tbody input[type="checkbox"]');
    
    if (headerCheckbox) {
        headerCheckbox.addEventListener('change', (e) => {
            rowCheckboxes.forEach(checkbox => {
                checkbox.checked = e.target.checked;
            });
        });
    }
}
