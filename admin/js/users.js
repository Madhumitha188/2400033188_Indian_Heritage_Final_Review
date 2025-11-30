let users = [];
let currentEditingId = null;
let selectedUsers = new Set();
let renderTimeout;

// Initialize the page
function initializeUsersPage() {
    checkAdminAccess();
    loadUsers();
    initializeUserForm();
    initializeBulkActions();
}

function loadUsers() {
    // Simulate API call with delay
    setTimeout(() => {
        users = [
            {
                id: 1,
                name: "Sarah Johnson",
                email: "sarah.johnson@email.com",
                username: "sarahj",
                role: "admin",
                status: "active",
                phone: "+1-555-0123",
                location: "New York, USA",
                bio: "Senior admin with 5+ years experience in heritage management.",
                avatar: "SJ",
                joinDate: new Date('2023-01-15'),
                lastActive: new Date('2024-01-20'),
                emailVerified: true,
                verified: true,
                active: true,
                answersCount: 156,
                questionsCount: 23,
                sitesContributed: 12
            },
            {
                id: 2,
                name: "Carlos Rodriguez",
                email: "carlos.r@email.com",
                username: "carlosr",
                role: "expert",
                status: "active",
                phone: "+1-555-0124",
                location: "Madrid, Spain",
                bio: "Archaeology expert specializing in European heritage sites.",
                avatar: "CR",
                joinDate: new Date('2023-03-20'),
                lastActive: new Date('2024-01-19'),
                emailVerified: true,
                verified: true,
                active: true,
                answersCount: 89,
                questionsCount: 15,
                sitesContributed: 8
            },
            {
                id: 3,
                name: "Priya Patel",
                email: "priya.patel@email.com",
                username: "priyap",
                role: "moderator",
                status: "active",
                phone: "+91-9876543210",
                location: "Mumbai, India",
                bio: "Content moderator with focus on South Asian heritage.",
                avatar: "PP",
                joinDate: new Date('2023-05-10'),
                lastActive: new Date('2024-01-18'),
                emailVerified: true,
                verified: true,
                active: true,
                answersCount: 67,
                questionsCount: 8,
                sitesContributed: 5
            },
            {
                id: 4,
                name: "David Kim",
                email: "david.kim@email.com",
                username: "davidk",
                role: "user",
                status: "active",
                phone: "+82-10-1234-5678",
                location: "Seoul, South Korea",
                bio: "Heritage enthusiast and frequent contributor.",
                avatar: "DK",
                joinDate: new Date('2023-07-05'),
                lastActive: new Date('2024-01-17'),
                emailVerified: true,
                verified: false,
                active: true,
                answersCount: 34,
                questionsCount: 12,
                sitesContributed: 3
            },
            {
                id: 5,
                name: "Emma Wilson",
                email: "emma.wilson@email.com",
                username: "emmaw",
                role: "user",
                status: "inactive",
                phone: "+44-7700-123456",
                location: "London, UK",
                bio: "History student and heritage volunteer.",
                avatar: "EW",
                joinDate: new Date('2023-09-12'),
                lastActive: new Date('2023-12-05'),
                emailVerified: true,
                verified: false,
                active: false,
                answersCount: 12,
                questionsCount: 5,
                sitesContributed: 1
            },
            {
                id: 6,
                name: "Marcus Chen",
                email: "marcus.chen@email.com",
                username: "marcusc",
                role: "expert",
                status: "suspended",
                phone: "+86-138-0013-8000",
                location: "Beijing, China",
                bio: "Expert in ancient Chinese architecture.",
                avatar: "MC",
                joinDate: new Date('2023-02-28'),
                lastActive: new Date('2023-11-15'),
                emailVerified: true,
                verified: true,
                active: false,
                answersCount: 45,
                questionsCount: 7,
                sitesContributed: 6
            },
            {
                id: 7,
                name: "Lisa Taylor",
                email: "lisa.taylor@email.com",
                username: "lisat",
                role: "user",
                status: "active",
                phone: "+1-555-0125",
                location: "Toronto, Canada",
                bio: "New member excited about heritage conservation.",
                avatar: "LT",
                joinDate: new Date('2024-01-10'),
                lastActive: new Date('2024-01-20'),
                emailVerified: false,
                verified: false,
                active: true,
                answersCount: 3,
                questionsCount: 2,
                sitesContributed: 0
            }
        ];

        displayUsers();
        updateStats();
    }, 100);
}

function displayUsers(filteredUsers = users) {
    clearTimeout(renderTimeout);
    
    renderTimeout = setTimeout(() => {
        const container = document.getElementById('usersTableBody');
        
        if (!container) {
            console.error('usersTableBody container not found');
            return;
        }

        if (filteredUsers.length === 0) {
            container.innerHTML = `
                <tr>
                    <td colspan="7">
                        <div class="empty-state">
                            <div>👥</div>
                            <h3>No users found</h3>
                            <p>There are no users matching your criteria.</p>
                        </div>
                    </td>
                </tr>
            `;
            return;
        }

        container.innerHTML = filteredUsers.map(user => `
            <tr class="${!user.active ? 'inactive-user' : ''}">
                <td>
                    <input type="checkbox" class="user-checkbox" value="${user.id}" 
                           onchange="toggleUserSelection(${user.id})" 
                           ${selectedUsers.has(user.id) ? 'checked' : ''}>
                </td>
                <td>
                    <div class="user-info">
                        <div class="user-avatar">${user.avatar}</div>
                        <div class="user-details">
                            <div class="user-name">${user.name}</div>
                            <div class="user-email">${user.email}</div>
                        </div>
                    </div>
                </td>
                <td>
                    <span class="role-badge role-${user.role}">${formatRole(user.role)}</span>
                </td>
                <td>
                    <span class="status-badge status-${user.status}">${formatStatus(user.status)}</span>
                </td>
                <td>${formatDate(user.joinDate)}</td>
                <td>${formatLastActive(user.lastActive)}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-action btn-view" onclick="viewUser(${user.id})" title="View Details">👁️</button>
                        <button class="btn-action btn-edit" onclick="editUser(${user.id})" title="Edit User">✏️</button>
                        ${user.status === 'suspended' ? 
                            `<button class="btn-action btn-edit" onclick="unsuspendUser(${user.id})" title="Unsuspend User">🔓</button>` :
                            `<button class="btn-action btn-suspend" onclick="suspendUser(${user.id})" title="Suspend User">⏸️</button>`
                        }
                        <button class="btn-action btn-delete" onclick="deleteUser(${user.id})" title="Delete User">🗑️</button>
                    </div>
                </td>
            </tr>
        `).join('');

        updateBulkActionsBar();
    }, 50);
}

function updateStats() {
    const total = users.length;
    const active = users.filter(u => u.status === 'active').length;
    const admins = users.filter(u => u.role === 'admin').length;
    const thisMonth = users.filter(u => {
        const joinDate = new Date(u.joinDate);
        const now = new Date();
        return joinDate.getMonth() === now.getMonth() && joinDate.getFullYear() === now.getFullYear();
    }).length;

    document.getElementById('totalUsers').textContent = total;
    document.getElementById('activeUsers').textContent = active;
    document.getElementById('adminUsers').textContent = admins;
    document.getElementById('newUsers').textContent = thisMonth;
}

function filterUsers() {
    const role = document.getElementById('roleFilter').value;
    const status = document.getElementById('statusFilter').value;
    
    let filtered = users;
    
    if (role !== 'all') {
        filtered = filtered.filter(u => u.role === role);
    }
    
    if (status !== 'all') {
        filtered = filtered.filter(u => u.status === status);
    }
    
    displayUsers(filtered);
}

function searchUsers() {
    const searchTerm = document.getElementById('searchUsers').value.toLowerCase();
    const filtered = users.filter(u => 
        u.name.toLowerCase().includes(searchTerm) || 
        u.email.toLowerCase().includes(searchTerm) ||
        u.username.toLowerCase().includes(searchTerm) ||
        u.location.toLowerCase().includes(searchTerm)
    );
    displayUsers(filtered);
}

// User Form Management
function initializeUserForm() {
    const form = document.getElementById('userForm');
    if (form) {
        form.addEventListener('submit', saveUser);
    }
}

function showUserForm(userId = null) {
    const modal = document.getElementById('userModal');
    const title = document.getElementById('modalTitle');
    
    if (userId) {
        title.textContent = 'Edit User';
        currentEditingId = userId;
        loadUserData(userId);
    } else {
        title.textContent = 'Add New User';
        currentEditingId = null;
        document.getElementById('userForm').reset();
        // Hide password fields for new users (they'll be required)
        document.getElementById('userPassword').closest('.form-group').style.display = 'block';
        document.getElementById('userConfirmPassword').closest('.form-group').style.display = 'block';
    }
    
    modal.style.display = 'flex';
}

function closeUserForm() {
    document.getElementById('userModal').style.display = 'none';
    currentEditingId = null;
}

function loadUserData(userId) {
    const user = users.find(u => u.id === userId);
    if (!user) return;
    
    document.getElementById('userId').value = user.id;
    document.getElementById('userName').value = user.name;
    document.getElementById('userEmail').value = user.email;
    document.getElementById('userUsername').value = user.username;
    document.getElementById('userRole').value = user.role;
    document.getElementById('userPhone').value = user.phone || '';
    document.getElementById('userLocation').value = user.location || '';
    document.getElementById('userBio').value = user.bio || '';
    document.getElementById('userActive').checked = user.active;
    document.getElementById('userVerified').checked = user.verified;
    document.getElementById('userEmailVerified').checked = user.emailVerified;
    
    // Hide password fields for editing existing users
    document.getElementById('userPassword').closest('.form-group').style.display = 'none';
    document.getElementById('userConfirmPassword').closest('.form-group').style.display = 'none';
}

function saveUser(e) {
    e.preventDefault();
    
    const formData = new FormData(document.getElementById('userForm'));
    const userData = {
        name: formData.get('name'),
        email: formData.get('email'),
        username: formData.get('username'),
        role: formData.get('role'),
        phone: formData.get('phone') || '',
        location: formData.get('location') || '',
        bio: formData.get('bio') || '',
        active: formData.get('active') === 'on',
        verified: formData.get('verified') === 'on',
        emailVerified: formData.get('emailVerified') === 'on',
        status: 'active',
        lastActive: new Date(),
        avatar: generateAvatar(formData.get('name'))
    };
    
    // Only include password if it's a new user or password was changed
    if (!currentEditingId) {
        const password = formData.get('password');
        const confirmPassword = formData.get('confirmPassword');
        
        if (password !== confirmPassword) {
            showNotification('Passwords do not match!', 'error');
            return;
        }
        
        if (password.length < 6) {
            showNotification('Password must be at least 6 characters long!', 'error');
            return;
        }
        
        userData.password = password; // In real app, hash this
    }
    
    if (currentEditingId) {
        // Update existing user
        const index = users.findIndex(u => u.id === currentEditingId);
        users[index] = { ...users[index], ...userData };
        showNotification('User updated successfully!', 'success');
    } else {
        // Add new user
        userData.id = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
        userData.joinDate = new Date();
        userData.answersCount = 0;
        userData.questionsCount = 0;
        userData.sitesContributed = 0;
        users.push(userData);
        showNotification('User added successfully!', 'success');
    }
    
    closeUserForm();
    displayUsers();
    updateStats();
    
    addActivity('Users', `${currentEditingId ? 'Updated' : 'Added'} user: ${userData.name}`, 'moderation');
}

// User Actions
function viewUser(userId) {
    const user = users.find(u => u.id === userId);
    if (user) {
        const modal = document.getElementById('userDetailsModal');
        const content = document.getElementById('userDetailsContent');
        
        content.innerHTML = `
            <div class="user-details-content">
                <div class="user-profile-header">
                    <div class="user-profile-avatar">${user.avatar}</div>
                    <div class="user-profile-info">
                        <h3>${user.name}</h3>
                        <p>${user.email} • @${user.username}</p>
                        <div style="margin-top: 10px;">
                            <span class="role-badge role-${user.role}">${formatRole(user.role)}</span>
                            <span class="status-badge status-${user.status}">${formatStatus(user.status)}</span>
                        </div>
                    </div>
                </div>
                
                <div class="user-stats">
                    <div class="user-stat">
                        <span class="user-stat-number">${user.answersCount}</span>
                        <span class="user-stat-label">Answers</span>
                    </div>
                    <div class="user-stat">
                        <span class="user-stat-number">${user.questionsCount}</span>
                        <span class="user-stat-label">Questions</span>
                    </div>
                    <div class="user-stat">
                        <span class="user-stat-number">${user.sitesContributed}</span>
                        <span class="user-stat-label">Sites Contributed</span>
                    </div>
                </div>
                
                <div class="user-details-grid">
                    <div>
                        <div class="detail-group">
                            <div class="detail-label">Phone</div>
                            <div class="detail-value">${user.phone || 'Not provided'}</div>
                        </div>
                        <div class="detail-group">
                            <div class="detail-label">Location</div>
                            <div class="detail-value">${user.location || 'Not provided'}</div>
                        </div>
                        <div class="detail-group">
                            <div class="detail-label">Join Date</div>
                            <div class="detail-value">${formatDate(user.joinDate)}</div>
                        </div>
                    </div>
                    <div>
                        <div class="detail-group">
                            <div class="detail-label">Last Active</div>
                            <div class="detail-value">${formatLastActive(user.lastActive)}</div>
                        </div>
                        <div class="detail-group">
                            <div class="detail-label">Account Status</div>
                            <div class="detail-value">
                                ${user.active ? 'Active' : 'Inactive'} • 
                                ${user.verified ? 'Verified' : 'Not Verified'} • 
                                ${user.emailVerified ? 'Email Verified' : 'Email Not Verified'}
                            </div>
                        </div>
                        <div class="detail-group">
                            <div class="detail-label">Bio</div>
                            <div class="detail-value">${user.bio || 'No bio provided'}</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        modal.style.display = 'flex';
    }
}

function closeUserDetails() {
    document.getElementById('userDetailsModal').style.display = 'none';
}

function editUser(userId) {
    showUserForm(userId);
}

function suspendUser(userId) {
    const user = users.find(u => u.id === userId);
    if (user && confirm(`Suspend user ${user.name}? They will not be able to access their account.`)) {
        user.status = 'suspended';
        user.active = false;
        user.lastActive = new Date();
        displayUsers();
        updateStats();
        showNotification('User suspended successfully!', 'success');
        addActivity('Users', `Suspended user: ${user.name}`, 'moderation');
    }
}

function unsuspendUser(userId) {
    const user = users.find(u => u.id === userId);
    if (user && confirm(`Unsuspend user ${user.name}?`)) {
        user.status = 'active';
        user.active = true;
        user.lastActive = new Date();
        displayUsers();
        updateStats();
        showNotification('User unsuspended successfully!', 'success');
        addActivity('Users', `Unsuspended user: ${user.name}`, 'moderation');
    }
}

function deleteUser(userId) {
    const user = users.find(u => u.id === userId);
    if (user && confirm(`Permanently delete user ${user.name}? This action cannot be undone.`)) {
        const userIndex = users.findIndex(u => u.id === userId);
        users.splice(userIndex, 1);
        displayUsers();
        updateStats();
        showNotification('User deleted successfully!', 'success');
        addActivity('Users', `Deleted user: ${user.name}`, 'moderation');
    }
}

// Bulk Actions
function initializeBulkActions() {
    // Initialize bulk actions bar
    const bulkBar = document.createElement('div');
    bulkBar.className = 'bulk-actions-bar';
    bulkBar.innerHTML = `
        <span><strong id="selectedUsersCount">0</strong> users selected</span>
        <button class="btn-action" onclick="showBulkModal()">Bulk Actions</button>
        <button class="btn-secondary" onclick="clearSelection()">Clear Selection</button>
    `;
    
    const usersContainer = document.querySelector('.users-container');
    usersContainer.parentNode.insertBefore(bulkBar, usersContainer);
}

function toggleSelectAll() {
    const selectAll = document.getElementById('selectAll');
    const checkboxes = document.querySelectorAll('.user-checkbox');
    
    if (selectAll.checked) {
        checkboxes.forEach(checkbox => {
            checkbox.checked = true;
            selectedUsers.add(parseInt(checkbox.value));
        });
    } else {
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
        selectedUsers.clear();
    }
    
    updateBulkActionsBar();
}

function toggleUserSelection(userId) {
    if (selectedUsers.has(userId)) {
        selectedUsers.delete(userId);
    } else {
        selectedUsers.add(userId);
    }
    
    // Update select all checkbox
    const checkboxes = document.querySelectorAll('.user-checkbox');
    const allChecked = checkboxes.length > 0 && Array.from(checkboxes).every(cb => cb.checked);
    document.getElementById('selectAll').checked = allChecked;
    
    updateBulkActionsBar();
}

function updateBulkActionsBar() {
    const bulkBar = document.querySelector('.bulk-actions-bar');
    const countElement = document.getElementById('selectedUsersCount');
    
    if (countElement) {
        countElement.textContent = selectedUsers.size;
    }
    
    if (selectedUsers.size > 0) {
        bulkBar.classList.add('show');
    } else {
        bulkBar.classList.remove('show');
    }
}

function clearSelection() {
    selectedUsers.clear();
    document.getElementById('selectAll').checked = false;
    document.querySelectorAll('.user-checkbox').forEach(cb => cb.checked = false);
    updateBulkActionsBar();
}

function showBulkModal() {
    if (selectedUsers.size === 0) return;
    
    document.getElementById('selectedCount').textContent = selectedUsers.size;
    document.getElementById('bulkModal').style.display = 'flex';
}

function closeBulkModal() {
    document.getElementById('bulkModal').style.display = 'none';
    document.getElementById('bulkAction').value = '';
}

function applyBulkAction() {
    const action = document.getElementById('bulkAction').value;
    if (!action) {
        showNotification('Please select an action!', 'error');
        return;
    }
    
    const selectedIds = Array.from(selectedUsers);
    
    selectedIds.forEach(userId => {
        const user = users.find(u => u.id === userId);
        if (user) {
            switch (action) {
                case 'activate':
                    user.active = true;
                    user.status = 'active';
                    break;
                case 'deactivate':
                    user.active = false;
                    user.status = 'inactive';
                    break;
                case 'makeAdmin':
                    user.role = 'admin';
                    break;
                case 'makeUser':
                    user.role = 'user';
                    break;
                case 'delete':
                    const userIndex = users.findIndex(u => u.id === userId);
                    if (userIndex > -1) {
                        users.splice(userIndex, 1);
                    }
                    break;
            }
        }
    });
    
    if (action === 'delete') {
        selectedUsers.clear();
    }
    
    closeBulkModal();
    displayUsers();
    updateStats();
    updateBulkActionsBar();
    
    showNotification(`Bulk action "${action}" applied to ${selectedIds.length} users!`, 'success');
    addActivity('Users', `Applied bulk action "${action}" to ${selectedIds.length} users`, 'moderation');
}

// Utility Functions
function formatRole(role) {
    const roles = {
        'admin': 'Admin',
        'moderator': 'Moderator',
        'expert': 'Expert',
        'user': 'User'
    };
    return roles[role] || role;
}

function formatStatus(status) {
    const statuses = {
        'active': 'Active',
        'inactive': 'Inactive',
        'suspended': 'Suspended'
    };
    return statuses[status] || status;
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function formatLastActive(date) {
    const now = new Date();
    const lastActive = new Date(date);
    const diffTime = Math.abs(now - lastActive);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    if (diffDays <= 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return formatDate(date);
}

function generateAvatar(name) {
    return name.split(' ').map(word => word[0]).join('').toUpperCase().substring(0, 2);
}

function addActivity(action, description, type) {
    console.log('Activity:', { action, description, type, timestamp: new Date() });
}

function showNotification(message, type) {
    // Implementation from your main.js
    console.log('Notification:', message, type);
}

function checkAdminAccess() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (!isLoggedIn || !currentUser || currentUser.role !== 'admin') {
        window.location.href = '../../index.html';
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('isLoggedIn');
        window.location.href = '../../index.html';
    }
}

// Close modals when clicking outside
window.onclick = function(event) {
    const modals = ['userModal', 'userDetailsModal', 'bulkModal'];
    modals.forEach(modalId => {
        const modal = document.getElementById(modalId);
        if (event.target === modal) {
            if (modalId === 'userModal') closeUserForm();
            if (modalId === 'userDetailsModal') closeUserDetails();
            if (modalId === 'bulkModal') closeBulkModal();
        }
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeUsersPage);