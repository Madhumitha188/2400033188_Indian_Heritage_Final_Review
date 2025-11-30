let healthData = {};
let refreshInterval;

// Initialize the page
function initializeHealthPage() {
    checkAdminAccess();
    loadHealthData();
    startAutoRefresh();
    initializeEventListeners();
}

function loadHealthData() {
    // Simulate API call for health data
    setTimeout(() => {
        healthData = {
            systemStatus: 'optimal',
            uptime: '99.98%',
            activeUsers: 1247,
            responseTime: 128,
            server: {
                cpu: 45,
                memory: 68,
                disk: 82,
                status: 'healthy'
            },
            database: {
                connections: '24/50',
                querySpeed: 12,
                backupStatus: 'success',
                status: 'healthy'
            },
            api: {
                successRate: 99.7,
                avgResponse: 89,
                requestsPerMin: 1248,
                status: 'healthy'
            },
            security: {
                firewall: true,
                sslDays: 45,
                lastScan: '2 hours ago',
                status: 'secure'
            },
            incidents: [
                {
                    title: 'High API latency detected',
                    time: '10 minutes ago',
                    status: 'resolved',
                    severity: 'low'
                },
                {
                    title: 'Database connection spike',
                    time: '3 hours ago',
                    status: 'monitoring',
                    severity: 'medium'
                },
                {
                    title: 'CDN cache miss increase',
                    time: 'Yesterday',
                    status: 'resolved',
                    severity: 'low'
                }
            ],
            logs: [
                { time: '14:32:05', level: 'info', message: 'User session cleanup completed' },
                { time: '14:30:12', level: 'warning', message: 'High memory usage detected on server-02' },
                { time: '14:28:45', level: 'success', message: 'Backup completed successfully' },
                { time: '14:25:33', level: 'error', message: 'Failed to connect to external API' }
            ]
        };

        updateHealthDisplay();
        updateHealthStats();
    }, 500);
}

function updateHealthDisplay() {
    // Update overview cards
    document.querySelector('.status-text').textContent = 'All Systems Operational';
    document.querySelector('.uptime-text').textContent = healthData.uptime;
    document.querySelector('.users-text').textContent = healthData.activeUsers.toLocaleString();
    document.querySelector('.response-text').textContent = `${healthData.responseTime}ms`;

    // Update metric cards
    updateMetricDisplays();
    updateIncidentsList();
    updateLogsDisplay();
}

function updateMetricDisplays() {
    // Server metrics
    document.querySelector('.metric-progress[style*="CPU"]').style.width = `${healthData.server.cpu}%`;
    document.querySelector('.metric-progress[style*="Memory"]').style.width = `${healthData.server.memory}%`;
    document.querySelector('.metric-progress[style*="Disk"]').style.width = `${healthData.server.disk}%`;

    // Update values
    const metricValues = document.querySelectorAll('.metric-value');
    metricValues[0].textContent = `${healthData.server.cpu}%`;
    metricValues[1].textContent = `${healthData.server.memory}%`;
    metricValues[2].textContent = `${healthData.server.disk}%`;
    metricValues[3].textContent = healthData.database.connections;
    metricValues[4].textContent = `${healthData.database.querySpeed}ms`;
    metricValues[5].textContent = `${healthData.api.successRate}%`;
    metricValues[6].textContent = `${healthData.api.avgResponse}ms`;
    metricValues[7].textContent = healthData.api.requestsPerMin.toLocaleString();
}

function updateIncidentsList() {
    const incidentsList = document.getElementById('incidentsList');
    incidentsList.innerHTML = healthData.incidents.map(incident => `
        <div class="incident-item">
            <div class="incident-severity ${incident.severity}"></div>
            <div class="incident-content">
                <span class="incident-title">${incident.title}</span>
                <span class="incident-time">${incident.time} • ${incident.status.charAt(0).toUpperCase() + incident.status.slice(1)}</span>
            </div>
        </div>
    `).join('');
}

function updateLogsDisplay() {
    const logsContainer = document.querySelector('.logs-container');
    logsContainer.innerHTML = healthData.logs.map(log => `
        <div class="log-entry">
            <span class="log-time">${log.time}</span>
            <span class="log-level ${log.level}">${log.level.toUpperCase()}</span>
            <span class="log-message">${log.message}</span>
        </div>
    `).join('');
}

function updateHealthStats() {
    // Update status indicators based on data
    updateStatusIndicators();
}

function updateStatusIndicators() {
    const statusIndicators = document.querySelectorAll('.metric-status');
    
    statusIndicators[0].textContent = healthData.server.status === 'healthy' ? 'Healthy' : 'Issues';
    statusIndicators[0].className = `metric-status status-${healthData.server.status}`;
    
    statusIndicators[1].textContent = healthData.database.status === 'healthy' ? 'Healthy' : 'Issues';
    statusIndicators[1].className = `metric-status status-${healthData.database.status}`;
    
    statusIndicators[2].textContent = healthData.api.status === 'healthy' ? 'Healthy' : 'Issues';
    statusIndicators[2].className = `metric-status status-${healthData.api.status}`;
    
    statusIndicators[3].textContent = healthData.security.status === 'secure' ? 'Secure' : 'Risk';
    statusIndicators[3].className = `metric-status status-${healthData.security.status === 'secure' ? 'healthy' : 'warning'}`;
}

function updateHealthData() {
    const timeRange = document.getElementById('timeRange').value;
    showNotification(`Updated view for: ${getTimeRangeText(timeRange)}`, 'success');
    loadHealthData();
}

function getTimeRangeText(range) {
    const ranges = {
        'realtime': 'Real-time',
        '1h': 'Last 1 Hour',
        '24h': 'Last 24 Hours',
        '7d': 'Last 7 Days'
    };
    return ranges[range] || range;
}

function refreshHealthData() {
    showNotification('Refreshing health data...', 'info');
    loadHealthData();
}

function startAutoRefresh() {
    // Refresh every 30 seconds
    refreshInterval = setInterval(() => {
        if (document.getElementById('timeRange').value === 'realtime') {
            refreshHealthData();
        }
    }, 30000);
}

function initializeEventListeners() {
    // Add any additional event listeners here
}

// Diagnostic Functions
function runSystemDiagnostic() {
    const modal = document.getElementById('diagnosticModal');
    const progressBar = document.getElementById('diagnosticProgress');
    const progressText = document.getElementById('progressText');
    const resultsContainer = document.getElementById('diagnosticResults');
    
    modal.style.display = 'flex';
    resultsContainer.innerHTML = '';
    
    // Simulate diagnostic process
    const steps = [
        { name: 'Checking server connectivity...', duration: 1000 },
        { name: 'Testing database connections...', duration: 1500 },
        { name: 'Verifying API endpoints...', duration: 1200 },
        { name: 'Scanning security protocols...', duration: 2000 },
        { name: 'Analyzing performance metrics...', duration: 1800 }
    ];
    
    let currentStep = 0;
    
    function runNextStep() {
        if (currentStep < steps.length) {
            const step = steps[currentStep];
            progressText.textContent = step.name;
            progressBar.style.width = `${((currentStep + 1) / steps.length) * 100}%`;
            
            setTimeout(() => {
                // Add result for this step
                const result = Math.random() > 0.2 ? 'pass' : (Math.random() > 0.5 ? 'warning' : 'fail');
                resultsContainer.innerHTML += `
                    <div class="diagnostic-result-item">
                        <div class="result-status ${result}"></div>
                        <span>${step.name.replace('...', '')}</span>
                        <span style="margin-left: auto; color: ${result === 'pass' ? '#27ae60' : result === 'warning' ? '#f39c12' : '#e74c3c'}">
                            ${result.toUpperCase()}
                        </span>
                    </div>
                `;
                resultsContainer.scrollTop = resultsContainer.scrollHeight;
                currentStep++;
                runNextStep();
            }, step.duration);
        } else {
            progressText.textContent = 'Diagnostic complete!';
            progressBar.style.width = '100%';
        }
    }
    
    runNextStep();
}

function closeDiagnosticModal() {
    document.getElementById('diagnosticModal').style.display = 'none';
}

function saveDiagnosticReport() {
    showNotification('Diagnostic report saved successfully!', 'success');
    closeDiagnosticModal();
}

// Quick Actions
function clearCache() {
    if (confirm('Are you sure you want to clear all caches?')) {
        showNotification('Cache cleared successfully!', 'success');
        // Simulate API call
        setTimeout(() => refreshHealthData(), 1000);
    }
}

function restartServices() {
    if (confirm('This will restart all services. Continue?')) {
        showNotification('Services restarting...', 'warning');
        // Simulate API call
        setTimeout(() => {
            showNotification('All services restarted successfully!', 'success');
            refreshHealthData();
        }, 3000);
    }
}

function runBackup() {
    showNotification('Starting backup process...', 'info');
    // Simulate API call
    setTimeout(() => {
        showNotification('Backup completed successfully!', 'success');
        refreshHealthData();
    }, 2000);
}

function viewAnalytics() {
    showNotification('Opening analytics dashboard...', 'info');
    // Redirect or open analytics
    setTimeout(() => {
        window.open('./analytics.html', '_blank');
    }, 500);
}

function viewAllIncidents() {
    showNotification('Opening incidents history...', 'info');
    // Would typically open a detailed incidents page
}

function downloadLogs() {
    showNotification('Preparing log export...', 'info');
    // Simulate download
    setTimeout(() => {
        showNotification('Logs exported successfully!', 'success');
    }, 1500);
}

function clearLogs() {
    if (confirm('Clear all system logs? This action cannot be undone.')) {
        showNotification('Logs cleared successfully!', 'success');
        // Simulate API call
        setTimeout(() => refreshHealthData(), 1000);
    }
}

// Cleanup on page leave
window.addEventListener('beforeunload', () => {
    if (refreshInterval) {
        clearInterval(refreshInterval);
    }
});

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeHealthPage);