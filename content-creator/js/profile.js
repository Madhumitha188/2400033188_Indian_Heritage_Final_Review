// Profile Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeProfilePage();
});

function initializeProfilePage() {
    loadProfileData();
    setupEventListeners();
    loadActivityData();
    initializeChart();
}

// Load Profile Data
function loadProfileData() {
    const profileData = JSON.parse(localStorage.getItem('creatorProfile')) || getDefaultProfile();
    
    // Personal Info
    document.getElementById('firstName').value = profileData.firstName || '';
    document.getElementById('lastName').value = profileData.lastName || '';
    document.getElementById('displayName').value = profileData.displayName || 'Content Creator';
    document.getElementById('bio').value = profileData.bio || '';
    document.getElementById('location').value = profileData.location || '';
    document.getElementById('website').value = profileData.website || '';
    document.getElementById('currentEmail').value = profileData.email || 'creator@example.com';
    
    // Load expertise tags
    loadExpertiseTags(profileData.expertise || []);
    
    // Account Settings
    document.getElementById('twoFactor').checked = profileData.twoFactor || false;
    
    // Preferences
    document.getElementById('emailNotifications').checked = profileData.emailNotifications !== false;
    document.getElementById('pushNotifications').checked = profileData.pushNotifications !== false;
    document.getElementById('newsletter').checked = profileData.newsletter !== false;
    document.getElementById('language').value = profileData.language || 'en';
    document.getElementById('timezone').value = profileData.timezone || '0';
    document.getElementById('contentVisibility').value = profileData.contentVisibility || 'public';
    document.getElementById('autoSave').checked = profileData.autoSave !== false;
    
    // Update profile header
    updateProfileHeader(profileData);
}

function getDefaultProfile() {
    return {
        firstName: 'Content',
        lastName: 'Creator',
        displayName: 'Content Creator',
        email: 'creator@example.com',
        role: 'Content Creator',
        memberSince: new Date().getFullYear(),
        expertise: ['Cultural Heritage', 'Photography', 'Video Production'],
        bio: 'Passionate content creator sharing cultural heritage through multimedia.',
        location: '',
        website: '',
        twoFactor: false,
        emailNotifications: true,
        pushNotifications: true,
        newsletter: true,
        language: 'en',
        timezone: '0',
        contentVisibility: 'public',
        autoSave: true
    };
}

// Update Profile Header
function updateProfileHeader(profileData) {
    document.getElementById('profileName').textContent = profileData.displayName;
    document.getElementById('profileRole').textContent = profileData.role;
    document.getElementById('profileEmail').textContent = profileData.email;
    document.getElementById('username').textContent = profileData.displayName;
    document.getElementById('memberSince').textContent = profileData.memberSince;
    
    // Update stats from uploaded content
    const uploads = JSON.parse(localStorage.getItem('contentUploads')) || [];
    const tours = JSON.parse(localStorage.getItem('virtualTours')) || [];
    
    document.getElementById('contentCount').textContent = uploads.length;
    document.getElementById('tourCount').textContent = tours.length;
}

// Expertise Tags Management
function loadExpertiseTags(tags) {
    const tagsContainer = document.getElementById('expertiseTags');
    tagsContainer.innerHTML = '';
    
    tags.forEach(tag => {
        const tagElement = document.createElement('div');
        tagElement.className = 'expertise-tag';
        tagElement.innerHTML = `
            ${tag}
            <button class="remove-tag" onclick="removeExpertiseTag('${tag}')">&times;</button>
        `;
        tagsContainer.appendChild(tagElement);
    });
}

function addExpertiseTag() {
    const input = document.getElementById('expertiseInput');
    const tag = input.value.trim();
    
    if (tag && tag.length > 0) {
        const profileData = JSON.parse(localStorage.getItem('creatorProfile')) || getDefaultProfile();
        if (!profileData.expertise) profileData.expertise = [];
        
        if (!profileData.expertise.includes(tag)) {
            profileData.expertise.push(tag);
            localStorage.setItem('creatorProfile', JSON.stringify(profileData));
            loadExpertiseTags(profileData.expertise);
        }
        
        input.value = '';
    }
}

function removeExpertiseTag(tag) {
    const profileData = JSON.parse(localStorage.getItem('creatorProfile')) || getDefaultProfile();
    profileData.expertise = profileData.expertise.filter(t => t !== tag);
    localStorage.setItem('creatorProfile', JSON.stringify(profileData));
    loadExpertiseTags(profileData.expertise);
}

// Tab Switching
function switchProfileTab(tabName) {
    // Update tabs
    document.querySelectorAll('.profile-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    // Update content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${tabName}-tab`).classList.add('active');
}

// Setup Event Listeners
function setupEventListeners() {
    // Expertise input
    const expertiseInput = document.getElementById('expertiseInput');
    expertiseInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            addExpertiseTag();
        }
    });
    
    // Delete confirmation
    const deleteConfirm = document.getElementById('deleteConfirm');
    const deleteBtn = document.getElementById('deleteAccountBtn');
    
    deleteConfirm.addEventListener('input', function() {
        deleteBtn.disabled = this.value !== 'DELETE';
    });
}

// Save Profile
function saveProfile() {
    const profileData = JSON.parse(localStorage.getItem('creatorProfile')) || getDefaultProfile();
    
    // Personal Info
    profileData.firstName = document.getElementById('firstName').value;
    profileData.lastName = document.getElementById('lastName').value;
    profileData.displayName = document.getElementById('displayName').value;
    profileData.bio = document.getElementById('bio').value;
    profileData.location = document.getElementById('location').value;
    profileData.website = document.getElementById('website').value;
    
    // Account Settings
    profileData.twoFactor = document.getElementById('twoFactor').checked;
    
    // Preferences
    profileData.emailNotifications = document.getElementById('emailNotifications').checked;
    profileData.pushNotifications = document.getElementById('pushNotifications').checked;
    profileData.newsletter = document.getElementById('newsletter').checked;
    profileData.language = document.getElementById('language').value;
    profileData.timezone = document.getElementById('timezone').value;
    profileData.contentVisibility = document.getElementById('contentVisibility').value;
    profileData.autoSave = document.getElementById('autoSave').checked;
    
    // Save to localStorage
    localStorage.setItem('creatorProfile', JSON.stringify(profileData));
    
    // Update UI
    updateProfileHeader(profileData);
    
    // Show success message
    showSuccessModal();
}

// Change Avatar
function changeAvatar() {
    // In a real application, this would open a file picker
    showNotification('Avatar change functionality would be implemented here', 'info');
}

// Edit Profile
function editProfile() {
    // Enable all form fields for editing
    const inputs = document.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
        if (input.id !== 'currentEmail') { // Keep email readonly
            input.removeAttribute('readonly');
            input.disabled = false;
        }
    });
    
    showNotification('You can now edit your profile information', 'info');
}

// Load Activity Data
function loadActivityData() {
    const uploads = JSON.parse(localStorage.getItem('contentUploads')) || [];
    const activityData = generateActivityData(uploads);
    
    // Update stats
    document.getElementById('totalUploads').textContent = uploads.length;
    document.getElementById('totalViews').textContent = activityData.totalViews;
    document.getElementById('totalLikes').textContent = activityData.totalLikes;
    document.getElementById('totalShares').textContent = activityData.totalShares;
    
    // Load recent activity
    loadRecentActivity(activityData.recentActivity);
}

function generateActivityData(uploads) {
    let totalViews = 0;
    let totalLikes = 0;
    let totalShares = 0;
    const recentActivity = [];
    
    uploads.forEach((upload, index) => {
        const views = Math.floor(Math.random() * 1000) + 100;
        const likes = Math.floor(views * 0.3);
        const shares = Math.floor(views * 0.1);
        
        totalViews += views;
        totalLikes += likes;
        totalShares += shares;
        
        if (index < 5) { // Show last 5 activities
            recentActivity.push({
                type: 'upload',
                title: `Uploaded: ${upload.title}`,
                description: `${upload.files.length} file(s) added`,
                time: new Date(upload.timestamp).toLocaleDateString(),
                icon: 'fas fa-upload'
            });
        }
    });
    
    // Add some sample activities
    recentActivity.unshift(
        {
            type: 'like',
            title: 'Content Liked',
            description: 'Your "Ancient Temples" gallery received 15 likes',
            time: '2 hours ago',
            icon: 'fas fa-heart'
        },
        {
            type: 'comment',
            title: 'New Comment',
            description: 'User commented on your VR tour',
            time: '1 day ago',
            icon: 'fas fa-comment'
        }
    );
    
    return { totalViews, totalLikes, totalShares, recentActivity };
}

function loadRecentActivity(activities) {
    const activityList = document.getElementById('activityList');
    activityList.innerHTML = '';
    
    activities.forEach(activity => {
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <div class="activity-icon">
                <i class="${activity.icon}"></i>
            </div>
            <div class="activity-content">
                <h4>${activity.title}</h4>
                <p>${activity.description}</p>
            </div>
            <div class="activity-time">${activity.time}</div>
        `;
        activityList.appendChild(activityItem);
    });
}

// Initialize Chart
function initializeChart() {
    const ctx = document.getElementById('activityChart').getContext('2d');
    
    // Generate sample data for last 30 days
    const labels = [];
    const data = [];
    const today = new Date();
    
    for (let i = 29; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        labels.push(date.getDate());
        data.push(Math.floor(Math.random() * 10) + 1); // Random uploads per day
    }
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Daily Uploads',
                data: data,
                borderColor: '#3498db',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 2
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// Delete Account Functions
function showDeleteConfirmation() {
    document.getElementById('deleteModal').classList.add('active');
}

function deleteAccount() {
    const confirmText = document.getElementById('deleteConfirm').value;
    
    if (confirmText === 'DELETE') {
        // Clear user data
        localStorage.removeItem('creatorProfile');
        localStorage.removeItem('contentUploads');
        localStorage.removeItem('virtualTours');
        localStorage.removeItem('currentUser');
        localStorage.removeItem('isLoggedIn');
        
        // Show confirmation and redirect
        showNotification('Account deleted successfully', 'success');
        setTimeout(() => {
            window.location.href = '../../index.html';
        }, 2000);
        
        closeModal('deleteModal');
    }
}

// Modal Functions
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    
    if (modalId === 'deleteModal') {
        document.getElementById('deleteConfirm').value = '';
        document.getElementById('deleteAccountBtn').disabled = true;
    }
}

function showSuccessModal() {
    document.getElementById('successModal').classList.add('active');
}

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 15px;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Add CSS for notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    .notification button {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
`;
document.head.appendChild(style);

// Export functions
window.switchProfileTab = switchProfileTab;
window.changeAvatar = changeAvatar;
window.editProfile = editProfile;
window.saveProfile = saveProfile;
window.addExpertiseTag = addExpertiseTag;
window.removeExpertiseTag = removeExpertiseTag;
window.showDeleteConfirmation = showDeleteConfirmation;
window.deleteAccount = deleteAccount;
window.closeModal = closeModal;