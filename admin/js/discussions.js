let discussions = [];
let selectedDiscussions = new Set();

document.addEventListener('DOMContentLoaded', function() {
    checkAdminAccess();
    loadDiscussions();
});

function loadDiscussions() {
    // Simulate API call
    discussions = [
        {
            id: 1,
            title: "Best time to visit Taj Mahal?",
            content: "I'm planning a trip to Agra and want to know the ideal time to visit Taj Mahal to avoid crowds and get the best experience.",
            author: "Priya Patel",
            role: "cultural_enthusiast",
            type: "question",
            status: "approved",
            timestamp: new Date('2024-01-15T14:30:00'),
            replies: [
                {
                    id: 1,
                    author: "Amit Sharma",
                    role: "tour_guide",
                    content: "Early morning around sunrise is the best time. The light is beautiful and crowds are minimal.",
                    timestamp: new Date('2024-01-15T16:45:00')
                }
            ],
            likes: 12,
            views: 145
        },
        {
            id: 2,
            title: "Historical significance of Hampi",
            content: "Can someone explain the historical importance of Hampi and why it's considered a UNESCO World Heritage site?",
            author: "Rajesh Kumar",
            role: "content_creator",
            type: "discussion",
            status: "pending",
            timestamp: new Date('2024-01-14T11:20:00'),
            replies: [],
            likes: 5,
            views: 89
        },
        {
            id: 3,
            title: "Photography tips for ancient monuments",
            content: "Share your best photography tips for capturing the beauty of ancient Indian monuments.",
            author: "Neha Singh",
            role: "cultural_enthusiast",
            type: "tip",
            status: "reported",
            timestamp: new Date('2024-01-13T09:15:00'),
            reports: [
                {
                    reason: "Inappropriate content",
                    reportedBy: "User123",
                    timestamp: new Date('2024-01-13T14:20:00')
                },
                {
                    reason: "Spam",
                    reportedBy: "User456",
                    timestamp: new Date('2024-01-13T15:30:00')
                }
            ],
            replies: [
                {
                    id: 1,
                    author: "Suresh Nair",
                    role: "tour_guide",
                    content: "Use golden hour lighting and try different angles to capture unique perspectives.",
                    timestamp: new Date('2024-01-13T10:30:00')
                }
            ],
            likes: 8,
            views: 112
        },
        {
            id: 4,
            title: "Preservation efforts for Konark Sun Temple",
            content: "Discussion about the current preservation efforts and challenges faced at Konark Sun Temple.",
            author: "Dr. Sharma",
            role: "content_creator",
            type: "discussion",
            status: "archived",
            timestamp: new Date('2024-01-10T16:45:00'),
            replies: [
                {
                    id: 1,
                    author: "Expert123",
                    role: "tour_guide",
                    content: "The temple faces challenges from weathering and requires continuous maintenance.",
                    timestamp: new Date('2024-01-11T09:20:00')
                }
            ],
            likes: 15,
            views: 234
        }
    ];

    displayDiscussions();
    updateStats();
}

function displayDiscussions(filteredDiscussions = discussions) {
    const container = document.getElementById('discussionsList');
    
    if (filteredDiscussions.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div>💬</div>
                <h3>No discussions found</h3>
                <p>There are no discussions matching your criteria.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="bulk-actions">
            <div class="bulk-select">
                <input type="checkbox" id="selectAll" onchange="toggleSelectAll(this.checked)">
                <label for="selectAll">Select All</label>
                <span id="selectedCount">0 selected</span>
            </div>
            <div class="bulk-buttons">
                <button class="btn-small btn-approve" onclick="bulkApprove()">Approve Selected</button>
                <button class="btn-small btn-reject" onclick="bulkReject()">Reject Selected</button>
                <button class="btn-small btn-archive" onclick="bulkArchive()">Archive Selected</button>
                <button class="btn-small btn-delete" onclick="bulkDelete()">Delete Selected</button>
            </div>
        </div>
    ` + filteredDiscussions.map(discussion => `
        <div class="discussion-card ${discussion.status} ${discussion.reports ? 'reported' : ''}">
            <div class="discussion-header">
                <div class="discussion-meta">
                    <div class="discussion-title">${discussion.title}</div>
                    <div class="discussion-info">
                        <span>By ${discussion.author} (${formatRole(discussion.role)})</span>
                        <span class="discussion-type type-${discussion.type}">
                            ${discussion.type.charAt(0).toUpperCase() + discussion.type.slice(1)}
                        </span>
                        <span>${formatDate(discussion.timestamp)}</span>
                        <span>👁️ ${discussion.views} views</span>
                        <span>❤️ ${discussion.likes} likes</span>
                        <span>💬 ${discussion.replies ? discussion.replies.length : 0} replies</span>
                    </div>
                </div>
                <span class="discussion-status status-${discussion.status}">
                    ${discussion.status.charAt(0).toUpperCase() + discussion.status.slice(1)}
                </span>
            </div>
            
            <div class="discussion-content">
                ${discussion.content}
            </div>

            ${discussion.reports && discussion.reports.length > 0 ? `
                <div class="discussion-reports">
                    <div class="reports-title">⚠️ Reported Content</div>
                    ${discussion.reports.map(report => `
                        <div class="report-item">
                            <div class="report-reason">${report.reason}</div>
                            <div class="report-info">
                                Reported by ${report.reportedBy} • ${formatDate(report.timestamp)}
                            </div>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            ${discussion.replies && discussion.replies.length > 0 ? `
                <div class="discussion-replies">
                    <div style="font-weight: 600; margin-bottom: 10px; color: #2c3e50;">Replies:</div>
                    ${discussion.replies.map(reply => `
                        <div class="reply-item">
                            <div class="reply-author">${reply.author} (${formatRole(reply.role)})</div>
                            <div class="reply-content">${reply.content}</div>
                            <div class="reply-info" style="font-size: 0.8rem; color: #7f8c8d;">
                                ${formatDate(reply.timestamp)}
                            </div>
                        </div>
                    `).join('')}
                </div>
            ` : ''}

            <div class="discussion-actions">
                <input type="checkbox" class="checkbox-item" value="${discussion.id}" 
                       onchange="toggleDiscussionSelection(${discussion.id}, this.checked)">
                <button class="btn-small btn-view" onclick="viewDiscussion(${discussion.id})">View</button>
                ${discussion.status === 'pending' ? `
                    <button class="btn-small btn-approve" onclick="approveDiscussion(${discussion.id})">Approve</button>
                    <button class="btn-small btn-reject" onclick="rejectDiscussion(${discussion.id})">Reject</button>
                ` : ''}
                ${discussion.status === 'reported' ? `
                    <button class="btn-small btn-approve" onclick="resolveReport(${discussion.id})">Resolve</button>
                ` : ''}
                <button class="btn-small btn-edit" onclick="editDiscussion(${discussion.id})">Edit</button>
                <button class="btn-small btn-archive" onclick="archiveDiscussion(${discussion.id})">Archive</button>
                <button class="btn-small btn-delete" onclick="deleteDiscussion(${discussion.id})">Delete</button>
            </div>
        </div>
    `).join('');

    updateSelectedCount();
}

function updateStats() {
    const total = discussions.length;
    const pending = discussions.filter(d => d.status === 'pending').length;
    const reported = discussions.filter(d => d.status === 'reported').length;
    const active = discussions.filter(d => 
        new Date(d.timestamp).toDateString() === new Date().toDateString()
    ).length;

    document.getElementById('totalDiscussions').textContent = total;
    document.getElementById('pendingDiscussions').textContent = pending;
    document.getElementById('reportedDiscussions').textContent = reported;
    document.getElementById('activeDiscussions').textContent = active;
}

function filterDiscussions() {
    const status = document.getElementById('statusFilter').value;
    const type = document.getElementById('typeFilter').value;
    
    let filtered = discussions;
    
    if (status !== 'all') {
        filtered = filtered.filter(d => d.status === status);
    }
    
    if (type !== 'all') {
        filtered = filtered.filter(d => d.type === type);
    }
    
    displayDiscussions(filtered);
}

function searchDiscussions() {
    const searchTerm = document.getElementById('searchDiscussions').value.toLowerCase();
    const filtered = discussions.filter(d => 
        d.title.toLowerCase().includes(searchTerm) || 
        d.content.toLowerCase().includes(searchTerm) ||
        d.author.toLowerCase().includes(searchTerm)
    );
    displayDiscussions(filtered);
}

// Selection functions
function toggleDiscussionSelection(id, checked) {
    if (checked) {
        selectedDiscussions.add(id);
    } else {
        selectedDiscussions.delete(id);
    }
    updateSelectedCount();
}

function toggleSelectAll(checked) {
    const checkboxes = document.querySelectorAll('.checkbox-item');
    selectedDiscussions.clear();
    
    checkboxes.forEach(checkbox => {
        checkbox.checked = checked;
        if (checked) {
            selectedDiscussions.add(parseInt(checkbox.value));
        }
    });
    
    updateSelectedCount();
}

function updateSelectedCount() {
    document.getElementById('selectedCount').textContent = `${selectedDiscussions.size} selected`;
    document.getElementById('selectAll').checked = selectedDiscussions.size > 0 && 
        selectedDiscussions.size === document.querySelectorAll('.checkbox-item').length;
}

// Bulk actions
function bulkApprove() {
    if (selectedDiscussions.size === 0) {
        alert('Please select discussions to approve.');
        return;
    }
    
    if (confirm(`Approve ${selectedDiscussions.size} discussion(s)?`)) {
        discussions.forEach(d => {
            if (selectedDiscussions.has(d.id)) {
                d.status = 'approved';
            }
        });
        selectedDiscussions.clear();
        displayDiscussions();
        updateStats();
        showNotification(`${selectedDiscussions.size} discussions approved!`, 'success');
    }
}

function bulkReject() {
    if (selectedDiscussions.size === 0) {
        alert('Please select discussions to reject.');
        return;
    }
    
    const reason = prompt('Reason for rejection:');
    if (reason) {
        discussions.forEach(d => {
            if (selectedDiscussions.has(d.id)) {
                d.status = 'rejected';
                d.rejectionReason = reason;
            }
        });
        selectedDiscussions.clear();
        displayDiscussions();
        updateStats();
        showNotification('Discussions rejected.', 'warning');
    }
}

function bulkArchive() {
    if (selectedDiscussions.size === 0) return;
    
    discussions.forEach(d => {
        if (selectedDiscussions.has(d.id)) {
            d.status = 'archived';
        }
    });
    selectedDiscussions.clear();
    displayDiscussions();
    updateStats();
    showNotification('Discussions archived.', 'info');
}

function bulkDelete() {
    if (selectedDiscussions.size === 0) return;
    
    if (confirm(`Permanently delete ${selectedDiscussions.size} discussion(s)?`)) {
        discussions = discussions.filter(d => !selectedDiscussions.has(d.id));
        selectedDiscussions.clear();
        displayDiscussions();
        updateStats();
        showNotification('Discussions deleted.', 'error');
    }
}

// Individual actions
function approveDiscussion(id) {
    const discussion = discussions.find(d => d.id === id);
    discussion.status = 'approved';
    displayDiscussions();
    updateStats();
    showNotification('Discussion approved!', 'success');
}

function rejectDiscussion(id) {
    const reason = prompt('Reason for rejection:');
    if (reason) {
        const discussion = discussions.find(d => d.id === id);
        discussion.status = 'rejected';
        discussion.rejectionReason = reason;
        displayDiscussions();
        updateStats();
        showNotification('Discussion rejected.', 'warning');
    }
}

function resolveReport(id) {
    const discussion = discussions.find(d => d.id === id);
    discussion.status = 'approved';
    discussion.reports = [];
    displayDiscussions();
    updateStats();
    showNotification('Report resolved.', 'success');
}

function archiveDiscussion(id) {
    const discussion = discussions.find(d => d.id === id);
    discussion.status = 'archived';
    displayDiscussions();
    updateStats();
    showNotification('Discussion archived.', 'info');
}

function deleteDiscussion(id) {
    if (confirm('Permanently delete this discussion?')) {
        discussions = discussions.filter(d => d.id !== id);
        displayDiscussions();
        updateStats();
        showNotification('Discussion deleted.', 'error');
    }
}

function viewDiscussion(id) {
    const discussion = discussions.find(d => d.id === id);
    alert(`Viewing: ${discussion.title}\n\nContent: ${discussion.content}`);
}

function editDiscussion(id) {
    const discussion = discussions.find(d => d.id === id);
    const newTitle = prompt('Edit title:', discussion.title);
    const newContent = prompt('Edit content:', discussion.content);
    
    if (newTitle && newContent) {
        discussion.title = newTitle;
        discussion.content = newContent;
        discussion.status = 'pending'; // Reset to pending after edit
        displayDiscussions();
        showNotification('Discussion updated!', 'success');
    }
}

// Utility functions
function formatRole(role) {
    const roles = {
        'cultural_enthusiast': 'Cultural Enthusiast',
        'content_creator': 'Content Creator',
        'tour_guide': 'Tour Guide',
        'admin': 'Admin'
    };
    return roles[role] || role;
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${getNotificationColor(type)};
        color: white;
        border-radius: 5px;
        z-index: 1000;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 3000);
}

function getNotificationColor(type) {
    const colors = {
        'success': '#28a745',
        'warning': '#ffc107',
        'error': '#dc3545',
        'info': '#17a2b8'
    };
    return colors[type] || '#3498db';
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