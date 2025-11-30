// Tips Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    checkUserAccess();
    
    // Initialize page functionality
    initializePage();
    
    // Load tips data
    loadTipsData();
});

let currentTips = [];
let filteredTips = [];
let currentView = 'grid';
let currentPage = 1;
const tipsPerPage = 9;
let currentCarouselSlide = 0;

function checkUserAccess() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (!isLoggedIn || !currentUser) {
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
}

function initializePage() {
    // Initialize search functionality
    const searchInput = document.getElementById('tipSearch');
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchTips();
        }
    });
    
    // Initialize category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            filterByCategory(category);
        });
    });
    
    // Initialize character count for tip form
    const tipContent = document.getElementById('tipContent');
    if (tipContent) {
        tipContent.addEventListener('input', updateTipCharCount);
    }
    
    // Initialize checklist
    initializeChecklist();
}

function loadTipsData() {
    // Sample tips data
    currentTips = [
        {
            id: 1,
            title: "Visit Heritage Sites Early in the Morning",
            category: "planning",
            region: "all",
            content: "Arrive at popular heritage sites right when they open to avoid crowds and capture the best photos in the morning light. The soft morning light is perfect for photography and you'll have more space to appreciate the site.",
            experience: "When I visited the Taj Mahal at sunrise, there were only a handful of people. The experience was magical compared to the crowded afternoon visits.",
            author: "Cultural Enthusiast Team",
            date: "2024-01-15",
            featured: true,
            likes: 42,
            saves: 28
        },
        {
            id: 2,
            title: "Dress Modestly for Religious Sites",
            category: "cultural",
            region: "asia",
            content: "Always carry a scarf or shawl when visiting temples, mosques, or churches. Many religious sites require covered shoulders and knees as a sign of respect.",
            experience: "In Thailand, I was grateful to have a sarong when visiting temples. It shows respect for local customs and often allows access to areas where tourists in revealing clothing cannot enter.",
            author: "Sarah Chen",
            date: "2024-01-10",
            featured: true,
            likes: 35,
            saves: 19
        },
        {
            id: 3,
            title: "Learn Basic Local Phrases",
            category: "cultural",
            region: "all",
            content: "Learn simple greetings and thank you phrases in the local language. This small effort shows respect and often leads to warmer interactions with locals.",
            experience: "Knowing just 'hello,' 'thank you,' and 'please' in local languages has opened doors to incredible experiences and conversations during my travels.",
            author: "Travel Expert",
            date: "2024-01-08",
            featured: false,
            likes: 28,
            saves: 22
        },
        {
            id: 4,
            title: "Use a Tripod for Low-Light Photography",
            category: "photography",
            region: "all",
            content: "Bring a portable tripod for indoor heritage sites where flash photography is prohibited. This allows you to capture sharp images in low light conditions without disturbing other visitors.",
            experience: "My small travel tripod was essential for photographing the intricate details inside European cathedrals where flash wasn't allowed.",
            author: "Photo Guide",
            date: "2024-01-05",
            featured: false,
            likes: 31,
            saves: 25
        },
        {
            id: 5,
            title: "Research Local Customs Before You Go",
            category: "cultural",
            region: "middle-east",
            content: "Understand gestures, dining etiquette, and social norms specific to the region you're visiting. What's polite in one culture might be offensive in another.",
            experience: "In Japan, I learned that pointing with chopsticks is considered rude, while in India, eating with your left hand is frowned upon. This knowledge prevented awkward situations.",
            author: "Cultural Guide",
            date: "2024-01-03",
            featured: true,
            likes: 39,
            saves: 30
        },
        {
            id: 6,
            title: "Pack a Reusable Water Bottle",
            category: "sustainable",
            region: "all",
            content: "Carry a reusable water bottle to reduce plastic waste. Many heritage sites now have water refill stations, and this simple habit helps preserve the environment.",
            experience: "My reusable bottle saved me money and reduced waste during a month-long trip through Southeast Asia. Many airports and tourist sites have free water refill stations.",
            author: "Eco Traveler",
            date: "2023-12-28",
            featured: false,
            likes: 26,
            saves: 18
        },
        {
            id: 7,
            title: "Check for Combo Tickets",
            category: "budget",
            region: "europe",
            content: "Look for combination tickets that include multiple attractions. Many cities offer passes that provide significant savings compared to buying individual tickets.",
            experience: "The Paris Museum Pass saved me over 50% on entrance fees and allowed me to skip long lines at popular attractions like the Louvre and Versailles.",
            author: "Budget Traveler",
            date: "2023-12-25",
            featured: false,
            likes: 33,
            saves: 27
        },
        {
            id: 8,
            title: "Respect Photography Restrictions",
            category: "cultural",
            region: "all",
            content: "Always obey signs prohibiting photography, especially in sacred spaces or areas with fragile artifacts. Flash photography can damage ancient artwork and disturb worshipers.",
            experience: "I saw tourists being escorted out of a monastery in Tibet for ignoring no-photography signs. Respecting these rules maintains access for future visitors.",
            author: "Responsible Traveler",
            date: "2023-12-20",
            featured: false,
            likes: 29,
            saves: 21
        },
        {
            id: 9,
            title: "Stay Hydrated in Hot Climates",
            category: "safety",
            region: "africa",
            content: "Carry water and take regular breaks when exploring archaeological sites in hot climates. Dehydration can sneak up on you, especially when you're focused on sightseeing.",
            experience: "Exploring Egyptian temples in summer taught me to drink water constantly. I now carry a 2-liter hydration pack for full-day excursions.",
            author: "Desert Explorer",
            date: "2023-12-15",
            featured: false,
            likes: 24,
            saves: 16
        }
    ];

    filteredTips = [...currentTips];
    updateFeaturedCarousel();
    displayTips();
    loadCommunityTips();
}

function updateFeaturedCarousel() {
    const featuredTips = currentTips.filter(tip => tip.featured);
    const carouselTrack = document.getElementById('carouselTrack');
    
    carouselTrack.innerHTML = featuredTips.map(tip => `
        <div class="carousel-slide">
            <div class="featured-tip">
                <span class="tip-category">${formatCategory(tip.category)}</span>
                <h3>${tip.title}</h3>
                <p>${tip.content}</p>
                <button class="btn-primary" onclick="viewTipDetail(${tip.id})">Read Full Tip</button>
            </div>
        </div>
    `).join('');
}

function displayTips() {
    const startIndex = (currentPage - 1) * tipsPerPage;
    const endIndex = startIndex + tipsPerPage;
    const tipsToShow = filteredTips.slice(0, endIndex);
    
    displayGridView(tipsToShow);
    displayListView(tipsToShow);
    
    // Show/hide load more button
    const loadMoreBtn = document.getElementById('loadMore');
    if (endIndex >= filteredTips.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

function displayGridView(tips) {
    const gridContainer = document.getElementById('tipsGrid');
    
    if (tips.length === 0) {
        gridContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-search"></i>
                <h4>No tips found</h4>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }
    
    gridContainer.innerHTML = tips.map(tip => `
        <div class="tip-card" onclick="viewTipDetail(${tip.id})">
            <div class="tip-header">
                <span class="tip-category-badge category-${tip.category}">${formatCategory(tip.category)}</span>
                <h3>${tip.title}</h3>
                <div class="tip-meta">
                    <span><i class="fas fa-user"></i> ${tip.author}</span>
                    <span><i class="fas fa-calendar"></i> ${formatDate(tip.date)}</span>
                </div>
            </div>
            <div class="tip-content">
                <p>${tip.content}</p>
                <div class="tip-actions">
                    <button class="btn-sm btn-primary" onclick="event.stopPropagation(); viewTipDetail(${tip.id})">
                        <i class="fas fa-book-open"></i> Read More
                    </button>
                    <button class="btn-sm btn-secondary" onclick="event.stopPropagation(); saveTip(${tip.id})">
                        <i class="far fa-bookmark"></i> Save
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function displayListView(tips) {
    const listContainer = document.getElementById('tipsList');
    
    if (tips.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-search"></i>
                <h4>No tips found</h4>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }
    
    listContainer.innerHTML = tips.map(tip => `
        <div class="tip-list-item" onclick="viewTipDetail(${tip.id})">
            <div class="tip-icon">
                <i class="fas fa-${getCategoryIcon(tip.category)}"></i>
            </div>
            <div class="tip-list-content">
                <h3>${tip.title}</h3>
                <div class="tip-list-meta">
                    <span>${formatCategory(tip.category)}</span>
                    <span>${tip.author}</span>
                    <span>${formatDate(tip.date)}</span>
                </div>
                <p>${tip.content}</p>
            </div>
        </div>
    `).join('');
}

function formatCategory(category) {
    const categories = {
        'planning': 'Trip Planning',
        'cultural': 'Cultural Etiquette',
        'safety': 'Safety & Health',
        'photography': 'Photography',
        'budget': 'Budget Travel',
        'sustainable': 'Sustainable Travel'
    };
    return categories[category] || category;
}

function getCategoryIcon(category) {
    const icons = {
        'planning': 'map-marked-alt',
        'cultural': 'hands-helping',
        'safety': 'shield-alt',
        'photography': 'camera',
        'budget': 'wallet',
        'sustainable': 'leaf'
    };
    return icons[category] || 'lightbulb';
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

function changeView(view) {
    currentView = view;
    
    // Update active button
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.view === view) {
            btn.classList.add('active');
        }
    });
    
    // Show/hide views
    document.getElementById('tipsGrid').style.display = view === 'grid' ? 'grid' : 'none';
    document.getElementById('tipsList').style.display = view === 'list' ? 'block' : 'none';
    
    // Refresh display
    displayTips();
}

function searchTips() {
    const searchTerm = document.getElementById('tipSearch').value.toLowerCase();
    filterTips();
    
    if (searchTerm) {
        filteredTips = filteredTips.filter(tip => 
            tip.title.toLowerCase().includes(searchTerm) ||
            tip.content.toLowerCase().includes(searchTerm) ||
            tip.author.toLowerCase().includes(searchTerm)
        );
    }
    
    currentPage = 1;
    displayTips();
}

function filterTips() {
    const category = document.getElementById('categoryFilter').value;
    const region = document.getElementById('regionFilter').value;
    
    filteredTips = currentTips.filter(tip => {
        const categoryMatch = category === 'all' || tip.category === category;
        const regionMatch = region === 'all' || tip.region === region;
        
        return categoryMatch && regionMatch;
    });
    
    currentPage = 1;
    displayTips();
}

function filterByCategory(category) {
    document.getElementById('categoryFilter').value = category;
    filterTips();
}

function resetFilters() {
    document.getElementById('categoryFilter').value = 'all';
    document.getElementById('regionFilter').value = 'all';
    document.getElementById('tipSearch').value = '';
    
    filteredTips = [...currentTips];
    currentPage = 1;
    displayTips();
}

function loadMoreTips() {
    currentPage++;
    displayTips();
}

function moveCarousel(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    currentCarouselSlide += direction;
    
    if (currentCarouselSlide < 0) {
        currentCarouselSlide = slides.length - 1;
    } else if (currentCarouselSlide >= slides.length) {
        currentCarouselSlide = 0;
    }
    
    const carouselTrack = document.getElementById('carouselTrack');
    carouselTrack.style.transform = `translateX(-${currentCarouselSlide * 100}%)`;
}

function loadCommunityTips() {
    const communityTips = JSON.parse(localStorage.getItem('communityTips') || '[]');
    const container = document.getElementById('communityTips');
    const emptyState = document.getElementById('communityEmpty');
    
    if (communityTips.length === 0) {
        container.style.display = 'none';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    container.style.display = 'grid';
    
    // Show only recent community tips
    const recentTips = communityTips.slice(-6).reverse();
    
    container.innerHTML = recentTips.map(tip => `
        <div class="community-tip-card">
            <div class="community-tip-header">
                <div class="community-tip-user">
                    <div class="user-avatar-sm">${tip.author.charAt(0)}</div>
                    <span>${tip.author}</span>
                </div>
                <div class="community-tip-date">${formatDate(tip.date)}</div>
            </div>
            <div class="community-tip-content">
                <h4>${tip.title}</h4>
                <p>${tip.content.substring(0, 100)}...</p>
            </div>
            <div class="community-tip-actions">
                <button class="btn-like" onclick="likeTip(${tip.id})">
                    <i class="far fa-heart"></i> ${tip.likes || 0}
                </button>
                <button class="btn-save" onclick="saveCommunityTip(${tip.id})">
                    <i class="far fa-bookmark"></i> Save
                </button>
            </div>
        </div>
    `).join('');
}

function viewTipDetail(tipId) {
    const tip = currentTips.find(t => t.id === tipId) || 
                JSON.parse(localStorage.getItem('communityTips') || '[]').find(t => t.id === tipId);
    
    if (!tip) return;
    
    document.getElementById('tipDetailTitle').textContent = tip.title;
    
    const modalContent = document.getElementById('tipDetailContent');
    modalContent.innerHTML = `
        <div class="tip-detail-content">
            <div class="tip-detail-header">
                <div class="tip-detail-meta">
                    <span class="tip-category-badge category-${tip.category}">${formatCategory(tip.category)}</span>
                    <span><i class="fas fa-user"></i> ${tip.author}</span>
                    <span><i class="fas fa-calendar"></i> ${formatDate(tip.date)}</span>
                    ${tip.region && tip.region !== 'all' ? `<span><i class="fas fa-globe-americas"></i> ${tip.region}</span>` : ''}
                </div>
            </div>
            <div class="tip-detail-body">
                <p>${tip.content}</p>
                ${tip.experience ? `
                    <h4>Personal Experience</h4>
                    <p><em>${tip.experience}</em></p>
                ` : ''}
            </div>
            <div class="tip-actions" style="margin-top: 20px;">
                <button class="btn-primary" onclick="saveTip(${tip.id})">
                    <i class="far fa-bookmark"></i> Save This Tip
                </button>
                <button class="btn-secondary" onclick="shareTip(${tip.id})">
                    <i class="fas fa-share"></i> Share
                </button>
            </div>
        </div>
    `;
    
    document.getElementById('tipDetailModal').style.display = 'flex';
}

function showTipForm() {
    document.getElementById('tipModal').style.display = 'flex';
    document.getElementById('tipForm').reset();
    updateTipCharCount();
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function updateTipCharCount() {
    const textarea = document.getElementById('tipContent');
    const charCount = document.getElementById('tipCharCount');
    if (textarea && charCount) {
        const count = textarea.value.length;
        charCount.textContent = count;
        
        if (count > 500) {
            textarea.value = textarea.value.substring(0, 500);
            charCount.textContent = 500;
        }
    }
}

function submitTip(e) {
    e.preventDefault();
    
    const title = document.getElementById('tipTitle').value;
    const category = document.getElementById('tipCategory').value;
    const region = document.getElementById('tipRegion').value;
    const content = document.getElementById('tipContent').value;
    const experience = document.getElementById('tipExperience').value;
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    const newTip = {
        id: Date.now(),
        title: title,
        category: category,
        region: region || 'all',
        content: content,
        experience: experience,
        author: currentUser.name || 'Community Member',
        date: new Date().toISOString(),
        likes: 0,
        saves: 0
    };
    
    // Save to community tips
    const communityTips = JSON.parse(localStorage.getItem('communityTips') || '[]');
    communityTips.push(newTip);
    localStorage.setItem('communityTips', JSON.stringify(communityTips));
    
    showNotification('Thank you for sharing your tip!', 'success');
    closeModal('tipModal');
    loadCommunityTips();
}

function saveTip(tipId) {
    const savedTips = JSON.parse(localStorage.getItem('savedTips') || '[]');
    const tip = currentTips.find(t => t.id === tipId) || 
                JSON.parse(localStorage.getItem('communityTips') || '[]').find(t => t.id === tipId);
    
    if (!tip) return;
    
    if (!savedTips.find(t => t.id === tipId)) {
        savedTips.push(tip);
        showNotification('Tip saved to your collection!', 'success');
    } else {
        showNotification('Tip already saved', 'info');
    }
    
    localStorage.setItem('savedTips', JSON.stringify(savedTips));
}

function likeTip(tipId) {
    const communityTips = JSON.parse(localStorage.getItem('communityTips') || '[]');
    const tipIndex = communityTips.findIndex(t => t.id === tipId);
    
    if (tipIndex !== -1) {
        communityTips[tipIndex].likes = (communityTips[tipIndex].likes || 0) + 1;
        localStorage.setItem('communityTips', JSON.stringify(communityTips));
        loadCommunityTips();
        showNotification('Thanks for the like!', 'success');
    }
}

function saveCommunityTip(tipId) {
    saveTip(tipId); // Same functionality as saveTip
}

function shareTip(tipId) {
    const tip = currentTips.find(t => t.id === tipId) || 
                JSON.parse(localStorage.getItem('communityTips') || '[]').find(t => t.id === tipId);
    
    if (!tip) return;
    
    const shareData = {
        title: `Travel Tip: ${tip.title}`,
        text: tip.content.substring(0, 100) + '...',
        url: window.location.href + '?tip=' + tipId
    };
    
    if (navigator.share) {
        navigator.share(shareData);
    } else {
        navigator.clipboard.writeText(shareData.url).then(() => {
            showNotification('Tip link copied to clipboard!', 'success');
        });
    }
}

function initializeChecklist() {
    const savedChecklist = JSON.parse(localStorage.getItem('travelChecklist') || '{}');
    const checkboxes = document.querySelectorAll('.checklist-item input');
    
    checkboxes.forEach(checkbox => {
        const itemText = checkbox.nextElementSibling.nextSibling.textContent.trim();
        if (savedChecklist[itemText]) {
            checkbox.checked = true;
        }
        
        checkbox.addEventListener('change', function() {
            savedChecklist[itemText] = this.checked;
            localStorage.setItem('travelChecklist', JSON.stringify(savedChecklist));
        });
    });
}

function resetChecklist() {
    if (confirm('Reset your checklist progress?')) {
        const checkboxes = document.querySelectorAll('.checklist-item input');
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
        localStorage.removeItem('travelChecklist');
        showNotification('Checklist reset', 'info');
    }
}

function saveChecklist() {
    showNotification('Checklist progress saved!', 'success');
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
    
    .tip-card, .tip-list-item, .community-tip-card {
        animation: fadeIn 0.5s ease;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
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

// Initialize form submission
document.getElementById('tipForm').addEventListener('submit', submitTip);

// Auto-advance carousel
setInterval(() => {
    moveCarousel(1);
}, 5000);