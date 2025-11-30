// Chat Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    checkUserAccess();
    
    // Initialize chat functionality
    initializeChat();
    
    // Load sample data
    loadSampleData();
});

function checkUserAccess() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (!isLoggedIn || !currentUser) {
        // Redirect to login page if not logged in
        window.location.href = '../../index.html';
        return;
    }
    
    // Update user info in header
    const userAvatar = document.querySelector('.user-avatar');
    const userName = document.getElementById('username');
    
    if (userAvatar && userName) {
        userName.textContent = `Welcome, ${currentUser.name || 'Explorer'}!`;
        userAvatar.innerHTML = currentUser.name ? currentUser.name.charAt(0).toUpperCase() : '<i class="fas fa-user"></i>';
    }
    
    // Set current user for chat
    window.currentUser = currentUser;
}

function initializeChat() {
    // Initialize message input
    const messageInput = document.getElementById('messageInput');
    const sendButton = document.getElementById('sendMessage');
    
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    sendButton.addEventListener('click', sendMessage);
    
    // Initialize channel switching
    const channelItems = document.querySelectorAll('.channel-list li');
    channelItems.forEach(item => {
        item.addEventListener('click', function() {
            switchChannel(this.dataset.channel);
        });
    });
    
    // Initialize modal functionality
    initializeModals();
}

function initializeModals() {
    const createChannelForm = document.getElementById('createChannelForm');
    if (createChannelForm) {
        createChannelForm.addEventListener('submit', function(e) {
            e.preventDefault();
            createNewChannel();
        });
    }
}

function loadSampleData() {
    // Load sample members
    const sampleMembers = [
        { name: 'Maria Rodriguez', online: true },
        { name: 'John Davis', online: true },
        { name: 'Sarah Chen', online: true },
        { name: 'James Wilson', online: false },
        { name: 'Emma Thompson', online: true },
        { name: 'Alex Kim', online: false }
    ];
    
    const memberList = document.getElementById('memberList');
    const onlineCount = document.getElementById('onlineCount');
    
    let onlineMembers = 0;
    
    sampleMembers.forEach(member => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="member-avatar">${member.name.charAt(0)}</div>
            <span>${member.name}</span>
            ${member.online ? '<div class="online-indicator"></div>' : ''}
        `;
        memberList.appendChild(li);
        
        if (member.online) onlineMembers++;
    });
    
    onlineCount.textContent = onlineMembers;
    
    // Load sample messages for general channel
    loadChannelMessages('general');
}

function loadChannelMessages(channelName) {
    const messagesContainer = document.getElementById('messagesContainer');
    messagesContainer.innerHTML = '';
    
    // Sample messages data
    const sampleMessages = {
        'general': [
            {
                sender: 'Sarah Chen',
                time: '2:30 PM',
                message: 'Welcome everyone to our cultural heritage community! Feel free to introduce yourselves and share your interests.',
                avatar: 'S'
            },
            {
                sender: 'John Davis',
                time: '2:35 PM',
                message: 'Hi everyone! I\'m John, an archaeology student from London. Currently researching Roman sites in Britain.',
                avatar: 'J'
            },
            {
                sender: 'Maria Rodriguez',
                time: '2:40 PM',
                message: 'Hello! I\'m Maria, a photographer specializing in cultural heritage sites. Recently visited Machu Picchu - breathtaking!',
                avatar: 'M'
            }
        ],
        'travel-tips': [
            {
                sender: 'Emma Thompson',
                time: '10:15 AM',
                message: 'Does anyone have tips for visiting Angkor Wat during rainy season?',
                avatar: 'E'
            },
            {
                sender: 'Alex Kim',
                time: '10:30 AM',
                message: 'Bring waterproof gear and plan for shorter visiting hours. The crowds are smaller though!',
                avatar: 'A'
            }
        ],
        'photo-sharing': [
            {
                sender: 'Maria Rodriguez',
                time: 'Yesterday',
                message: 'Just uploaded my Taj Mahal sunrise photos. The light was absolutely magical!',
                avatar: 'M'
            }
        ]
    };
    
    const messages = sampleMessages[channelName] || [
        {
            sender: 'System',
            time: 'Now',
            message: `Welcome to #${channelName}! This is a new channel. Start the conversation!`,
            avatar: 'C',
            isSystem: true
        }
    ];
    
    messages.forEach(msg => {
        if (msg.isSystem) {
            const systemMsg = document.createElement('div');
            systemMsg.className = 'system-message';
            systemMsg.textContent = msg.message;
            messagesContainer.appendChild(systemMsg);
        } else {
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message';
            messageDiv.innerHTML = `
                <div class="message-avatar">${msg.avatar}</div>
                <div class="message-content">
                    <div class="message-header">
                        <span class="message-sender">${msg.sender}</span>
                        <span class="message-time">${msg.time}</span>
                    </div>
                    <div class="message-text">${msg.message}</div>
                    <div class="message-actions">
                        <button class="message-action">Like</button>
                        <button class="message-action">Reply</button>
                        <button class="message-action">Share</button>
                    </div>
                </div>
            `;
            messagesContainer.appendChild(messageDiv);
        }
    });
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function switchChannel(channelName) {
    // Update active channel
    const channelItems = document.querySelectorAll('.channel-list li');
    channelItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.channel === channelName) {
            item.classList.add('active');
        }
    });
    
    // Update channel info
    document.getElementById('currentChannel').textContent = channelName;
    
    const channelTopics = {
        'general': 'General discussions about cultural heritage',
        'travel-tips': 'Share travel advice and experiences',
        'photo-sharing': 'Showcase your heritage photography',
        'unesco-news': 'Latest UNESCO World Heritage updates',
        'heritage-preservation': 'Discuss conservation efforts'
    };
    
    document.getElementById('channelTopic').textContent = channelTopics[channelName] || 'Community discussions';
    document.getElementById('messageInput').placeholder = `Message #${channelName}`;
    
    // Load messages for the channel
    loadChannelMessages(channelName);
}

function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const message = messageInput.value.trim();
    
    if (!message) return;
    
    const currentChannel = document.querySelector('.channel-list li.active').dataset.channel;
    const messagesContainer = document.getElementById('messagesContainer');
    
    // Create new message element
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message';
    messageDiv.innerHTML = `
        <div class="message-avatar">${window.currentUser?.name?.charAt(0) || 'U'}</div>
        <div class="message-content">
            <div class="message-header">
                <span class="message-sender">${window.currentUser?.name || 'You'}</span>
                <span class="message-time">Just now</span>
            </div>
            <div class="message-text">${message}</div>
            <div class="message-actions">
                <button class="message-action">Like</button>
                <button class="message-action">Reply</button>
                <button class="message-action">Share</button>
            </div>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messageInput.value = '';
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Simulate response after a delay
    simulateResponse(currentChannel, message);
}

function simulateResponse(channel, userMessage) {
    // Simple chatbot responses based on keywords
    setTimeout(() => {
        let response = '';
        const lowerMessage = userMessage.toLowerCase();
        
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            response = 'Hello! Welcome to our cultural heritage community. How can I help you today?';
        } else if (lowerMessage.includes('help')) {
            response = 'I can help you find information about heritage sites, connect with other enthusiasts, or answer questions about our platform. What would you like to know?';
        } else if (lowerMessage.includes('site') || lowerMessage.includes('heritage')) {
            response = 'You might find interesting discussions in our heritage sites channel. Have you visited any cultural sites recently?';
        } else if (lowerMessage.includes('photo') || lowerMessage.includes('picture')) {
            response = 'We\'d love to see your photos! You can share them in the photo-sharing channel.';
        } else if (lowerMessage.includes('travel') || lowerMessage.includes('visit')) {
            response = 'Check out our travel-tips channel for advice from fellow travelers. Safe journeys!';
        } else {
            response = 'Thanks for sharing! This is a great community for cultural enthusiasts. Feel free to ask any questions!';
        }
        
        const messagesContainer = document.getElementById('messagesContainer');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message';
        messageDiv.innerHTML = `
            <div class="message-avatar">C</div>
            <div class="message-content">
                <div class="message-header">
                    <span class="message-sender">CulturalBot</span>
                    <span class="message-time">Just now</span>
                </div>
                <div class="message-text">${response}</div>
                <div class="message-actions">
                    <button class="message-action">Like</button>
                    <button class="message-action">Reply</button>
                    <button class="message-action">Share</button>
                </div>
            </div>
        `;
        
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000 + Math.random() * 2000);
}

function createChannel() {
    document.getElementById('createChannelModal').style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function createNewChannel() {
    const channelName = document.getElementById('channelName').value.trim();
    const channelTopic = document.getElementById('channelTopicInput').value.trim();
    const isPrivate = document.getElementById('isPrivate').checked;
    
    if (!channelName) {
        showNotification('Please enter a channel name', 'error');
        return;
    }
    
    // Add new channel to the list
    const channelList = document.getElementById('channelList');
    const newChannel = document.createElement('li');
    newChannel.dataset.channel = channelName.toLowerCase().replace(/\s+/g, '-');
    newChannel.innerHTML = `
        <i class="fas fa-hashtag"></i>
        <span>${channelName.toLowerCase().replace(/\s+/g, '-')}</span>
        <span class="member-count">1</span>
    `;
    
    newChannel.addEventListener('click', function() {
        switchChannel(this.dataset.channel);
    });
    
    channelList.appendChild(newChannel);
    
    // Close modal and reset form
    closeModal('createChannelModal');
    document.getElementById('createChannelForm').reset();
    
    showNotification(`Channel #${channelName} created successfully!`, 'success');
    
    // Switch to the new channel
    switchChannel(channelName.toLowerCase().replace(/\s+/g, '-'));
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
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
    
    // Auto remove after 5 seconds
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
    
    .message {
        animation: messageSlideIn 0.3s ease;
    }
    
    @keyframes messageSlideIn {
        from { transform: translateY(10px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
`;
document.head.appendChild(style);