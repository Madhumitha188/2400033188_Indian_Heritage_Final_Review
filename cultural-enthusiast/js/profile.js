// Profile Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    checkUserAccess();
    
    // Initialize profile functionality
    initializeProfile();
    
    // Load user data
    loadUserData();
});

let editMode = false;
let currentUser = null;

function checkUserAccess() {
    const storedUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (!isLoggedIn || !storedUser) {
        window.location.href = '../../index.html';
        return;
    }
    
    currentUser = storedUser;
}

function initializeProfile() {
    // Initialize form submissions
    document.getElementById('personalForm').addEventListener('submit', savePersonalInfo);
    document.getElementById('settingsForm').addEventListener('submit', saveSettings);
    document.getElementById('passwordForm').addEventListener('submit', changeUserPassword);
    
    // Initialize character count for bio
    const bioTextarea = document.getElementById('bio');
    if (bioTextarea) {
        bioTextarea.addEventListener('input', updateBioCharCount);
    }
    
    // Initialize password strength checker
    const newPasswordInput = document.getElementById('newPassword');
    if (newPasswordInput) {
        newPasswordInput.addEventListener('input', checkPasswordStrength);
    }
    
    // Load tab content
    switchTab('personal');
}

function loadUserData() {
    if (!currentUser) return;
    
    // Load basic profile info
    document.getElementById('profileName').textContent = currentUser.name || 'Cultural Enthusiast';
    document.getElementById('profileBio').textContent = currentUser.bio || 'Cultural heritage enthusiast exploring world monuments';
    
    // Load form data
    document.getElementById('firstName').value = currentUser.firstName || '';
    document.getElementById('lastName').value = currentUser.lastName || '';
    document.getElementById('email').value = currentUser.email || '';
    document.getElementById('phone').value = currentUser.phone || '';
    document.getElementById('bio').value = currentUser.bio || '';
    document.getElementById('country').value = currentUser.country || '';
    document.getElementById('interests').value = currentUser.interests || '';
    
    // Load avatar
    const avatar = document.getElementById('profileAvatar');
    if (currentUser.avatar) {
        avatar.src = currentUser.avatar;
    }
    
    // Update character count
    updateBioCharCount();
    
    // Load statistics
    updateProfileStats();
    
    // Load favorites and visit list
    loadFavorites();
    loadVisitList();
    loadActivity();
}

function updateProfileStats() {
    const favorites = JSON.parse(localStorage.getItem('favoriteSites') || '[]');
    const visitList = JSON.parse(localStorage.getItem('visitList') || '[]');
    const activity = JSON.parse(localStorage.getItem('userActivity') || '[]');
    
    // Calculate visited sites (marked as visited in visit list)
    const visitedSites = visitList.filter(site => site.visited).length;
    
    // Calculate unique countries from visited sites
    const countries = new Set(visitList.filter(site => site.visited).map(site => site.country)).size;
    
    document.getElementById('sitesVisited').textContent = visitedSites;
    document.getElementById('favoritesCount').textContent = favorites.length;
    document.getElementById('countriesCount').textContent = countries;
    document.getElementById('memberSince').textContent = new Date(currentUser.joinDate || Date.now()).getFullYear();
}

function loadFavorites() {
    const favorites = JSON.parse(localStorage.getItem('favoriteSites') || '[]');
    const favoritesGrid = document.getElementById('favoritesGrid');
    const emptyState = document.getElementById('favoritesEmpty');
    
    if (favorites.length === 0) {
        favoritesGrid.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    favoritesGrid.style.display = 'grid';
    
    favoritesGrid.innerHTML = favorites.map(site => `
        <div class="favorite-card">
            <div class="favorite-image">
                <img src="${site.image}" alt="${site.name}" onerror="this.src='https://via.placeholder.com/300x120/4A5568/FFFFFF?text=${encodeURIComponent(site.name)}'">
            </div>
            <div class="favorite-info">
                <h4>${site.name}</h4>
                <p class="favorite-location">${site.location}</p>
                <div class="favorite-actions">
                    <button class="btn-primary" onclick="viewSite(${site.id})">View</button>
                    <button class="btn-secondary" onclick="removeFavorite(${site.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
}

function loadVisitList() {
    const visitList = JSON.parse(localStorage.getItem('visitList') || '[]');
    const visitContainer = document.getElementById('visitListContainer');
    const emptyState = document.getElementById('visitListEmpty');
    
    if (visitList.length === 0) {
        visitContainer.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    visitContainer.style.display = 'block';
    
    visitContainer.innerHTML = visitList.map(site => `
        <div class="visit-item">
            <div class="visit-image">
                <img src="${site.image}" alt="${site.name}" onerror="this.src='https://via.placeholder.com/80x60/4A5568/FFFFFF?text=${encodeURIComponent(site.name)}'">
            </div>
            <div class="visit-content">
                <h4>${site.name}</h4>
                <p class="visit-location">${site.location}</p>
                <small>Added: ${new Date(site.addedDate).toLocaleDateString()}</small>
            </div>
            <div class="visit-actions">
                <span class="visit-status ${site.visited ? 'status-visited' : 'status-planned'}">
                    ${site.visited ? 'Visited' : 'Planned'}
                </span>
                <button class="btn-primary" onclick="toggleVisited(${site.id})">
                    ${site.visited ? 'Undo' : 'Mark Visited'}
                </button>
                <button class="btn-secondary" onclick="removeFromVisitList(${site.id})">Remove</button>
            </div>
        </div>
    `).join('');
}

function loadActivity() {
    const activity = JSON.parse(localStorage.getItem('userActivity') || '[]');
    const timeline = document.getElementById('activityTimeline');
    
    // Calculate activity stats
    const sitesViewed = activity.filter(a => a.type === 'view').length;
    const sitesFavorited = activity.filter(a => a.type === 'favorite').length;
    const commentsMade = activity.filter(a => a.type === 'comment').length;
    const sitesShared = activity.filter(a => a.type === 'share').length;
    
    document.getElementById('sitesViewed').textContent = sitesViewed;
    document.getElementById('sitesFavorited').textContent = sitesFavorited;
    document.getElementById('commentsMade').textContent = commentsMade;
    document.getElementById('sitesShared').textContent = sitesShared;
    
    // Display recent activity
    const recentActivity = activity.slice(-10).reverse();
    
    if (recentActivity.length === 0) {
        timeline.innerHTML = '<p class="empty-state">No recent activity</p>';
        return;
    }
    
    timeline.innerHTML = recentActivity.map(activity => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="fas fa-${getActivityIcon(activity.type)}"></i>
            </div>
            <div class="activity-content">
                <p>${getActivityMessage(activity)}</p>
                <span class="activity-time">${new Date(activity.timestamp).toLocaleString()}</span>
            </div>
        </div>
    `).join('');
}

function getActivityIcon(type) {
    const icons = {
        'view': 'eye',
        'favorite': 'heart',
        'comment': 'comment',
        'share': 'share',
        'visit': 'map-marker-alt'
    };
    return icons[type] || 'star';
}

function getActivityMessage(activity) {
    const messages = {
        'view': `Viewed ${activity.siteName}`,
        'favorite': `Added ${activity.siteName} to favorites`,
        'comment': `Commented on ${activity.siteName}`,
        'share': `Shared ${activity.siteName}`,
        'visit': `Added ${activity.siteName} to visit list`
    };
    return messages[activity.type] || 'Completed an activity';
}

function switchTab(tabName) {
    // Update active tab button
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tabName) {
            btn.classList.add('active');
        }
    });
    
    // Show active tab content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
        if (content.id === `${tabName}-tab`) {
            content.classList.add('active');
        }
    });
}

function toggleEditMode() {
    editMode = !editMode;
    const form = document.getElementById('personalForm');
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.disabled = !editMode;
    });
    
    const editBtn = document.querySelector('.header-actions .btn-primary');
    if (editMode) {
        editBtn.innerHTML = '<i class="fas fa-times"></i> Cancel Edit';
        editBtn.onclick = cancelEdit;
    } else {
        editBtn.innerHTML = '<i class="fas fa-edit"></i> Edit Profile';
        editBtn.onclick = toggleEditMode;
    }
}

function cancelEdit() {
    editMode = false;
    loadUserData(); // Reload original data
    toggleEditMode();
}

function savePersonalInfo(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const updatedUser = {
        ...currentUser,
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        bio: formData.get('bio'),
        country: formData.get('country'),
        interests: formData.get('interests'),
        name: `${formData.get('firstName')} ${formData.get('lastName')}`.trim()
    };
    
    // Update current user
    currentUser = updatedUser;
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    
    // Update profile display
    document.getElementById('profileName').textContent = updatedUser.name;
    document.getElementById('profileBio').textContent = updatedUser.bio;
    
    // Exit edit mode
    toggleEditMode();
    
    showNotification('Profile updated successfully!', 'success');
}

function saveSettings(e) {
    e.preventDefault();
    
    const settings = {
        emailNotifications: document.getElementById('emailNotifications').checked,
        pushNotifications: document.getElementById('pushNotifications').checked,
        newsletter: document.getElementById('newsletter').checked,
        publicProfile: document.getElementById('publicProfile').checked
    };
    
    localStorage.setItem('userSettings', JSON.stringify(settings));
    showNotification('Settings saved successfully!', 'success');
}

function updateBioCharCount() {
    const bio = document.getElementById('bio');
    const charCount = document.getElementById('bioCharCount');
    if (bio && charCount) {
        charCount.textContent = bio.value.length;
    }
}

function handleAvatarUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
        showNotification('Please select an image file', 'error');
        return;
    }
    
    if (file.size > 5 * 1024 * 1024) { // 5MB limit
        showNotification('Image size must be less than 5MB', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const avatar = document.getElementById('profileAvatar');
        avatar.src = e.target.result;
        
        // Save to user data
        currentUser.avatar = e.target.result;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        showNotification('Profile picture updated successfully!', 'success');
    };
    reader.readAsDataURL(file);
}

function resetAvatar() {
    const avatar = document.getElementById('profileAvatar');
    avatar.src = 'https://via.placeholder.com/150/3498db/ffffff?text=CE';
    
    // Remove from user data
    delete currentUser.avatar;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    showNotification('Profile picture reset to default', 'info');
}

function removeFavorite(siteId) {
    const favorites = JSON.parse(localStorage.getItem('favoriteSites') || '[]');
    const updatedFavorites = favorites.filter(site => site.id !== siteId);
    
    localStorage.setItem('favoriteSites', JSON.stringify(updatedFavorites));
    loadFavorites();
    updateProfileStats();
    
    showNotification('Site removed from favorites', 'info');
}

function clearFavorites() {
    if (confirm('Are you sure you want to clear all favorites?')) {
        localStorage.setItem('favoriteSites', JSON.stringify([]));
        loadFavorites();
        updateProfileStats();
        showNotification('All favorites cleared', 'info');
    }
}

function toggleVisited(siteId) {
    const visitList = JSON.parse(localStorage.getItem('visitList') || '[]');
    const siteIndex = visitList.findIndex(site => site.id === siteId);
    
    if (siteIndex !== -1) {
        visitList[siteIndex].visited = !visitList[siteIndex].visited;
        visitList[siteIndex].visitedDate = visitList[siteIndex].visited ? new Date().toISOString() : null;
        
        localStorage.setItem('visitList', JSON.stringify(visitList));
        loadVisitList();
        updateProfileStats();
        
        const action = visitList[siteIndex].visited ? 'marked as visited' : 'marked as not visited';
        showNotification(`Site ${action}`, 'success');
    }
}

function removeFromVisitList(siteId) {
    const visitList = JSON.parse(localStorage.getItem('visitList') || '[]');
    const updatedList = visitList.filter(site => site.id !== siteId);
    
    localStorage.setItem('visitList', JSON.stringify(updatedList));
    loadVisitList();
    updateProfileStats();
    
    showNotification('Site removed from visit list', 'info');
}

function clearVisitList() {
    if (confirm('Are you sure you want to clear your visit list?')) {
        localStorage.setItem('visitList', JSON.stringify([]));
        loadVisitList();
        updateProfileStats();
        showNotification('Visit list cleared', 'info');
    }
}

function viewSite(siteId) {
    // In a real application, this would redirect to the site detail page
    showNotification(`Redirecting to site details...`, 'info');
    // window.location.href = `site-detail.html?id=${siteId}`;
}

function changePassword() {
    document.getElementById('passwordModal').style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    document.getElementById(modalId).querySelector('form').reset();
}

function checkPasswordStrength() {
    const password = document.getElementById('newPassword').value;
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    let strength = 0;
    let color = '#e74c3c';
    let text = 'Weak';
    
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;
    if (/[^A-Za-z0-9]/.test(password)) strength += 25;
    
    if (strength >= 75) {
        color = '#27ae60';
        text = 'Strong';
    } else if (strength >= 50) {
        color = '#f39c12';
        text = 'Medium';
    }
    
    strengthBar.style.setProperty('--strength-color', color);
    strengthBar.querySelector('::after').style.width = strength + '%';
    strengthText.textContent = text;
    strengthText.style.color = color;
}

function changeUserPassword(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Basic validation
    if (newPassword !== confirmPassword) {
        showNotification('New passwords do not match', 'error');
        return;
    }
    
    if (newPassword.length < 8) {
        showNotification('Password must be at least 8 characters long', 'error');
        return;
    }
    
    // In a real application, this would verify with the server
    showNotification('Password updated successfully!', 'success');
    closeModal('passwordModal');
}

function exportData() {
    const userData = {
        profile: currentUser,
        favorites: JSON.parse(localStorage.getItem('favoriteSites') || '[]'),
        visitList: JSON.parse(localStorage.getItem('visitList') || '[]'),
        activity: JSON.parse(localStorage.getItem('userActivity') || '[]'),
        exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(userData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `cultural-enthusiast-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    showNotification('Data exported successfully!', 'success');
}

function downloadData() {
    exportData(); // Same functionality for now
}

function enable2FA() {
    showNotification('Two-factor authentication feature coming soon!', 'info');
}

function deactivateAccount() {
    if (confirm('Are you sure you want to deactivate your account? You can reactivate it within 30 days.')) {
        showNotification('Account deactivation feature coming soon!', 'info');
    }
}

function deleteAccount() {
    if (confirm('WARNING: This will permanently delete your account and all associated data. This action cannot be undone. Are you sure?')) {
        if (confirm('This is your final warning. All your data will be lost permanently. Confirm deletion?')) {
            showNotification('Account deletion feature coming soon!', 'info');
        }
    }
}

function filterActivity() {
    const filter = document.getElementById('activityFilter').value;
    // Implementation would filter the activity timeline based on the selected time period
    showNotification(`Showing activity for: ${filter}`, 'info');
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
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
        box-shadow: 0 3px 10px rgba(0,0,0,0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('isLoggedIn');
        window.location.href = '../../index.html';
    }
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    .favorite-card, .visit-item, .activity-item {
        animation: fadeIn 0.5s ease;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .strength-bar::after {
        width: var(--strength-width, 0%);
        background: var(--strength-color, #e74c3c);
    }
`;
document.head.appendChild(style);

// Close modal when clicking outside
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
};

// Load settings when page loads
window.addEventListener('load', function() {
    const settings = JSON.parse(localStorage.getItem('userSettings') || '{}');
    document.getElementById('emailNotifications').checked = settings.emailNotifications !== false;
    document.getElementById('pushNotifications').checked = settings.pushNotifications !== false;
    document.getElementById('newsletter').checked = settings.newsletter !== false;
    document.getElementById('publicProfile').checked = settings.publicProfile || false;
});