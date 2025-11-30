let answers = [];

document.addEventListener('DOMContentLoaded', function() {
    checkAdminAccess();
    loadAnswers();
});

function loadAnswers() {
    // Simulate API call
    answers = [
        {
            id: 1,
            question: "What is the best time to visit Taj Mahal?",
            answer: "The best time is early morning around sunrise to avoid crowds and see the beautiful light.",
            responder: "Amit Sharma",
            role: "tour_guide",
            timestamp: new Date('2024-01-15T10:30:00'),
            status: "pending",
            questionBy: "Priya Patel",
            questionRole: "cultural_enthusiast"
        },
        {
            id: 2,
            question: "How old is the Konark Sun Temple?",
            answer: "The temple was built in the 13th century, around 1250 CE.",
            responder: "Rajesh Kumar",
            role: "content_creator",
            timestamp: new Date('2024-01-14T15:45:00'),
            status: "approved",
            questionBy: "Neha Singh",
            questionRole: "cultural_enthusiast"
        },
        {
            id: 3,
            question: "What is the significance of Hampi's architecture?",
            answer: "Hampi represents the peak of Vijayanagara architecture with Dravidian style influences.",
            responder: "Suresh Nair",
            role: "tour_guide",
            timestamp: new Date('2024-01-13T09:20:00'),
            status: "rejected",
            questionBy: "Rahul Verma",
            questionRole: "cultural_enthusiast"
        }
    ];

    displayAnswers();
    updateStats();
}

function displayAnswers(filteredAnswers = answers) {
    const container = document.getElementById('answersList');
    
    if (filteredAnswers.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div>📭</div>
                <h3>No answers found</h3>
                <p>There are no answers matching your criteria.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filteredAnswers.map(answer => `
        <div class="answer-card">
            <div class="answer-header">
                <div class="answer-meta">
                    <div class="answer-question">Q: ${answer.question}</div>
                    <div class="answer-info">
                        Asked by ${answer.questionBy} (${formatRole(answer.questionRole)}) • 
                        Answered by ${answer.responder} (${formatRole(answer.role)}) • 
                        ${formatDate(answer.timestamp)}
                    </div>
                </div>
                <span class="answer-status status-${answer.status}">
                    ${answer.status.charAt(0).toUpperCase() + answer.status.slice(1)}
                </span>
            </div>
            <div class="answer-content">
                ${answer.answer}
            </div>
            <div class="answer-actions">
                ${answer.status === 'pending' ? `
                    <button class="btn-approve" onclick="approveAnswer(${answer.id})">Approve</button>
                    <button class="btn-reject" onclick="rejectAnswer(${answer.id})">Reject</button>
                ` : ''}
                <button class="btn-edit" onclick="editAnswer(${answer.id})">Edit</button>
            </div>
        </div>
    `).join('');
}

function updateStats() {
    const total = answers.length;
    const pending = answers.filter(a => a.status === 'pending').length;
    const approved = answers.filter(a => a.status === 'approved').length;

    document.getElementById('totalAnswers').textContent = total;
    document.getElementById('pendingAnswers').textContent = pending;
    document.getElementById('approvedAnswers').textContent = approved;
}

function filterAnswers() {
    const status = document.getElementById('statusFilter').value;
    const filtered = status === 'all' ? answers : answers.filter(a => a.status === status);
    displayAnswers(filtered);
}

function searchAnswers() {
    const searchTerm = document.getElementById('searchAnswers').value.toLowerCase();
    const filtered = answers.filter(a => 
        a.question.toLowerCase().includes(searchTerm) || 
        a.answer.toLowerCase().includes(searchTerm) ||
        a.responder.toLowerCase().includes(searchTerm)
    );
    displayAnswers(filtered);
}

function approveAnswer(id) {
    if (confirm('Approve this answer?')) {
        const answer = answers.find(a => a.id === id);
        answer.status = 'approved';
        displayAnswers();
        updateStats();
        showNotification('Answer approved successfully!', 'success');
    }
}

function rejectAnswer(id) {
    const reason = prompt('Reason for rejection:');
    if (reason) {
        const answer = answers.find(a => a.id === id);
        answer.status = 'rejected';
        answer.rejectionReason = reason;
        displayAnswers();
        updateStats();
        showNotification('Answer rejected.', 'warning');
    }
}

function editAnswer(id) {
    const answer = answers.find(a => a.id === id);
    const newAnswer = prompt('Edit answer:', answer.answer);
    if (newAnswer && newAnswer !== answer.answer) {
        answer.answer = newAnswer;
        answer.status = 'pending'; // Reset to pending after edit
        displayAnswers();
        showNotification('Answer updated successfully!', 'success');
    }
}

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
    // Simple notification implementation
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#28a745' : '#ffc107'};
        color: white;
        border-radius: 5px;
        z-index: 1000;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Reuse admin access check from home.js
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