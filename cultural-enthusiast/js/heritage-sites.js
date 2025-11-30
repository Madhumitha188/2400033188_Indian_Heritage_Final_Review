// Heritage Sites Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    checkUserAccess();
    
    // Initialize page functionality
    initializePage();
    
    // Load heritage sites data
    loadHeritageSites();
});

let currentSites = [];
let filteredSites = [];
let currentView = 'grid';
let currentPage = 1;
const sitesPerPage = 9;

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
    const searchInput = document.getElementById('siteSearch');
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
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
}

function loadHeritageSites() {
    // Sample heritage sites data
    currentSites = [
        {
            id: 1,
            name: "Taj Mahal",
            category: "monument",
            country: "india",
            era: "medieval",
            location: "Agra, India",
            description: "Iconic white marble mausoleum and UNESCO World Heritage site, built by Mughal emperor Shah Jahan in memory of his wife Mumtaz Mahal.",
            fullDescription: "The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra. It was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favourite wife, Mumtaz Mahal. The Taj Mahal complex is believed to have been completed in its entirety in 1653 at a cost estimated at the time to be around ₹32 million, which in 2023 would be approximately ₹35 billion.",
            image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            year: "1632-1653",
            unesco: true,
            featured: true,
            coordinates: { lat: 27.1751, lng: 78.0421 }
        },
        {
            id: 2,
            name: "Machu Picchu",
            category: "archaeological",
            country: "peru",
            era: "ancient",
            location: "Peru",
            description: "15th-century Inca citadel located in the Eastern Cordillera of southern Peru on a mountain ridge.",
            fullDescription: "Machu Picchu is a 15th-century Inca citadel located in the Eastern Cordillera of southern Peru on a 2,430-meter mountain ridge. It is located in the Machupicchu District within Urubamba Province above the Sacred Valley, which is 80 kilometers northwest of Cuzco.",
            image: "https://images.unsplash.com/photo-1520583457224-aee11bad5112?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            year: "1450",
            unesco: true,
            featured: true,
            coordinates: { lat: -13.1631, lng: -72.5450 }
        },
        {
            id: 3,
            name: "Great Wall of China",
            category: "fort",
            country: "china",
            era: "ancient",
            location: "China",
            description: "Series of fortifications made of stone, brick, tamped earth, wood, and other materials, built along east-to-west line.",
            fullDescription: "The Great Wall of China is a series of fortifications that were built across the historical northern borders of ancient Chinese states and Imperial China as protection against various nomadic groups from the Eurasian Steppe.",
            image: "https://images.unsplash.com/photo-1518638150340-f706e86654de?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            year: "7th century BC",
            unesco: true,
            featured: true,
            coordinates: { lat: 40.4319, lng: 116.5704 }
        },
        {
            id: 4,
            name: "Pyramids of Giza",
            category: "monument",
            country: "egypt",
            era: "ancient",
            location: "Giza, Egypt",
            description: "Ancient pyramid-shaped masonry structures located in the Giza pyramid complex.",
            fullDescription: "The Giza pyramid complex includes the Great Pyramid of Giza, the Pyramid of Khafre, and the Pyramid of Menkaure, along with their associated pyramid complexes and the Great Sphinx of Giza.",
            image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f7c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            year: "2580–2560 BC",
            unesco: true,
            featured: false,
            coordinates: { lat: 29.9792, lng: 31.1342 }
        },
        {
            id: 5,
            name: "Colosseum",
            category: "archaeological",
            country: "italy",
            era: "ancient",
            location: "Rome, Italy",
            description: "Oval amphitheatre in the centre of the city of Rome, Italy, just east of the Roman Forum.",
            fullDescription: "The Colosseum is an oval amphitheatre in the centre of the city of Rome, Italy, just east of the Roman Forum. It is the largest ancient amphitheatre ever built, and is still the largest standing amphitheatre in the world today, despite its age.",
            image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            year: "70-80 AD",
            unesco: true,
            featured: false,
            coordinates: { lat: 41.8902, lng: 12.4922 }
        },
        {
            id: 6,
            name: "Petra",
            category: "archaeological",
            country: "jordan",
            era: "ancient",
            location: "Jordan",
            description: "Historical and archaeological city in southern Jordan, famous for its rock-cut architecture and water conduit system.",
            fullDescription: "Petra is a historic and archaeological city in southern Jordan. It is adjacent to the mountain of Jabal Al-Madbah, in a basin surrounded by mountains forming the eastern flank of the Arabah valley running from the Dead Sea to the Gulf of Aqaba.",
            image: "https://images.unsplash.com/photo-1513617933960-2c7c2b60ba6a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            year: "5th century BC",
            unesco: true,
            featured: true,
            coordinates: { lat: 30.3285, lng: 35.4444 }
        },
        {
            id: 7,
            name: "Chichen Itza",
            category: "archaeological",
            country: "mexico",
            era: "ancient",
            location: "Yucatán, Mexico",
            description: "Large pre-Columbian city built by the Maya people of the Terminal Classic period.",
            fullDescription: "Chichen Itza was a large pre-Columbian city built by the Maya people of the Terminal Classic period. The archaeological site is located in Tinúm Municipality, Yucatán State, Mexico.",
            image: "https://images.unsplash.com/photo-1518638150340-f706e86654de?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            year: "600-900 AD",
            unesco: true,
            featured: false,
            coordinates: { lat: 20.6843, lng: -88.5678 }
        },
        {
            id: 8,
            name: "Eiffel Tower",
            category: "monument",
            country: "france",
            era: "modern",
            location: "Paris, France",
            description: "Wrought-iron lattice tower on the Champ de Mars in Paris, France.",
            fullDescription: "The Eiffel Tower is a wrought-iron lattice tower on the Champ de Mars in Paris, France. It is named after the engineer Gustave Eiffel, whose company designed and built the tower from 1887 to 1889.",
            image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            year: "1889",
            unesco: false,
            featured: true,
            coordinates: { lat: 48.8584, lng: 2.2945 }
        },
// ... continuing from the previous JavaScript code

        {
            id: 9,
            name: "Angkor Wat",
            category: "temple",
            country: "cambodia",
            era: "medieval",
            location: "Siem Reap, Cambodia",
            description: "Temple complex in Cambodia and is the largest religious monument in the world.",
            fullDescription: "Angkor Wat is a temple complex in Cambodia and is the largest religious monument in the world by land area, with the site measuring 162.6 hectares. It was built by the Khmer King Suryavarman II in the early 12th century in Yaśodharapura, the capital of the Khmer Empire.",
            image: "https://images.unsplash.com/photo-15803282222",
            year: "1113-1150",
            unesco: true,
            featured: true,
            coordinates: { lat: 13.4125, lng: 103.8670 }
        },
        {
            id: 10,
            name: "Acropolis of Athens",
            category: "archaeological",
            country: "greece",
            era: "ancient",
            location: "Athens, Greece",
            description: "Ancient citadel located on a rocky outcrop above the city of Athens.",
            fullDescription: "The Acropolis of Athens is an ancient citadel located on a rocky outcrop above the city of Athens and contains the remains of several ancient buildings of great architectural and historical significance, the most famous being the Parthenon.",
            image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            year: "5th century BC",
            unesco: true,
            featured: false,
            coordinates: { lat: 37.9715, lng: 23.7257 }
        },
        {
            id: 11,
            name: "Statue of Liberty",
            category: "monument",
            country: "usa",
            era: "modern",
            location: "New York, USA",
            description: "Colossal neoclassical sculpture on Liberty Island in New York Harbor.",
            fullDescription: "The Statue of Liberty is a colossal neoclassical sculpture on Liberty Island in New York Harbor in New York City, in the United States. The copper statue, a gift from the people of France to the people of the United States, was designed by French sculptor Frédéric Auguste Bartholdi and its metal framework was built by Gustave Eiffel.",
            image: "https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            year: "1886",
            unesco: true,
            featured: true,
            coordinates: { lat: 40.6892, lng: -74.0445 }
        },
        {
            id: 12,
            name: "Hagia Sophia",
            category: "temple",
            country: "turkey",
            era: "medieval",
            location: "Istanbul, Turkey",
            description: "Late antique place of worship in Istanbul, built in 537 as the patriarchal cathedral of the imperial capital of Constantinople.",
            fullDescription: "Hagia Sophia, officially the Hagia Sophia Grand Mosque, is a mosque and major cultural and historical site in Istanbul, Turkey. The cathedral was originally built as a Greek Orthodox church which lasted from 360 AD until the conquest of Constantinople by the Ottoman Empire in 1453.",
            image: "https://images.unsplash.com/photo-1580522154071-c6ca47a859ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
            year: "537",
            unesco: true,
            featured: false,
            coordinates: { lat: 41.0086, lng: 28.9802 }
        }
    ];

    filteredSites = [...currentSites];
    updateStats();
    displaySites();
    setupFeaturedCarousel();
}

function updateStats() {
    const totalSites = currentSites.length;
    const countries = new Set(currentSites.map(site => site.country)).size;
    const unescoSites = currentSites.filter(site => site.unesco).length;
    
    // Find oldest site (lowest year number)
    const oldestSite = currentSites.reduce((oldest, site) => {
        const siteYear = parseInt(site.year) || 0;
        return siteYear < oldest ? siteYear : oldest;
    }, Infinity);
    
    document.getElementById('totalSites').textContent = totalSites;
    document.getElementById('totalCountries').textContent = countries;
    document.getElementById('unescoSites').textContent = unescoSites;
    document.getElementById('oldestSite').textContent = oldestSite === Infinity ? '0' : oldestSite;
}

function displaySites() {
    const startIndex = (currentPage - 1) * sitesPerPage;
    const endIndex = startIndex + sitesPerPage;
    const sitesToShow = filteredSites.slice(0, endIndex);
    
    displayGridView(sitesToShow);
    displayListView(sitesToShow);
    
    // Show/hide load more button
    const loadMoreBtn = document.getElementById('loadMore');
    if (endIndex >= filteredSites.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

function displayGridView(sites) {
    const gridContainer = document.getElementById('sitesGrid');
    
    if (sites.length === 0) {
        gridContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No sites found</h3>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }
    
    gridContainer.innerHTML = sites.map(site => `
        <div class="site-card" onclick="openSiteDetail(${site.id})">
            <div class="site-image">
                <img src="${site.image}" alt="${site.name}" onerror="this.src='https://via.placeholder.com/500x300/4A5568/FFFFFF?text=${encodeURIComponent(site.name)}'">
                <div class="site-badges">
                    ${site.unesco ? '<span class="site-badge badge-unesco">UNESCO</span>' : ''}
                    ${site.featured ? '<span class="site-badge badge-featured">Featured</span>' : ''}
                    ${site.era === 'ancient' ? '<span class="site-badge badge-ancient">Ancient</span>' : ''}
                </div>
            </div>
            <div class="site-info">
                <h3>${site.name}</h3>
                <span class="site-location">${site.location}</span>
                <p class="site-description">${site.description}</p>
                <div class="site-meta">
                    <span><i class="fas fa-clock"></i> ${site.year}</span>
                    <span><i class="fas fa-tag"></i> ${formatCategory(site.category)}</span>
                </div>
                <div class="site-actions">
                    <button class="btn-view" onclick="event.stopPropagation(); openSiteDetail(${site.id})">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                    <button class="btn-favorite" onclick="event.stopPropagation(); toggleFavorite(${site.id})">
                        <i class="far fa-heart"></i> Favorite
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function displayListView(sites) {
    const listContainer = document.getElementById('sitesList');
    
    if (sites.length === 0) {
        listContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No sites found</h3>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }
    
    listContainer.innerHTML = sites.map(site => `
        <div class="site-list-item" onclick="openSiteDetail(${site.id})">
            <div class="list-image">
                <img src="${site.image}" alt="${site.name}" onerror="this.src='https://via.placeholder.com/100x80/4A5568/FFFFFF?text=${encodeURIComponent(site.name)}'">
            </div>
            <div class="list-content">
                <h3>${site.name}</h3>
                <span class="list-location">${site.location}</span>
                <p class="list-description">${site.description}</p>
            </div>
            <div class="list-actions">
                <button class="btn-view" onclick="event.stopPropagation(); openSiteDetail(${site.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-favorite" onclick="event.stopPropagation(); toggleFavorite(${site.id})">
                    <i class="far fa-heart"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function formatCategory(category) {
    const categories = {
        'temple': 'Temple',
        'fort': 'Fort',
        'palace': 'Palace',
        'monument': 'Monument',
        'unesco': 'UNESCO',
        'archaeological': 'Archaeological'
    };
    return categories[category] || category;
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
    document.getElementById('sitesGrid').style.display = view === 'grid' ? 'grid' : 'none';
    document.getElementById('sitesList').style.display = view === 'list' ? 'block' : 'none';
    document.getElementById('mapView').style.display = view === 'map' ? 'block' : 'none';
    
    // Refresh display
    displaySites();
}

function performSearch() {
    const searchTerm = document.getElementById('siteSearch').value.toLowerCase();
    filterSites();
    
    if (searchTerm) {
        filteredSites = filteredSites.filter(site => 
            site.name.toLowerCase().includes(searchTerm) ||
            site.location.toLowerCase().includes(searchTerm) ||
            site.description.toLowerCase().includes(searchTerm) ||
            site.country.toLowerCase().includes(searchTerm)
        );
    }
    
    currentPage = 1;
    displaySites();
}

function filterSites() {
    const category = document.getElementById('categoryFilter').value;
    const country = document.getElementById('countryFilter').value;
    const era = document.getElementById('eraFilter').value;
    
    filteredSites = currentSites.filter(site => {
        const categoryMatch = category === 'all' || site.category === category;
        const countryMatch = country === 'all' || site.country === country;
        const eraMatch = era === 'all' || site.era === era;
        
        return categoryMatch && countryMatch && eraMatch;
    });
    
    currentPage = 1;
    displaySites();
}

function filterByCategory(category) {
    document.getElementById('categoryFilter').value = category;
    filterSites();
}

function resetFilters() {
    document.getElementById('categoryFilter').value = 'all';
    document.getElementById('countryFilter').value = 'all';
    document.getElementById('eraFilter').value = 'all';
    document.getElementById('siteSearch').value = '';
    
    filteredSites = [...currentSites];
    currentPage = 1;
    displaySites();
}

function loadMoreSites() {
    currentPage++;
    displaySites();
}

function setupFeaturedCarousel() {
    const featuredSites = currentSites.filter(site => site.featured);
    const carouselTrack = document.getElementById('carouselTrack');
    
    carouselTrack.innerHTML = featuredSites.map(site => `
        <div class="carousel-slide">
            <div class="featured-site">
                <h3>${site.name}</h3>
                <p>${site.description}</p>
                <button class="btn-primary" onclick="openSiteDetail(${site.id})">Explore Site</button>
            </div>
        </div>
    `).join('');
}

let currentSlide = 0;
function moveCarousel(direction) {
    const slides = document.querySelectorAll('.carousel-slide');
    currentSlide += direction;
    
    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    } else if (currentSlide >= slides.length) {
        currentSlide = 0;
    }
    
    const carouselTrack = document.getElementById('carouselTrack');
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function openSiteDetail(siteId) {
    const site = currentSites.find(s => s.id === siteId);
    if (!site) return;
    
    document.getElementById('modalSiteName').textContent = site.name;
    
    const modalContent = document.getElementById('modalSiteContent');
    modalContent.innerHTML = `
        <div class="site-detail-content">
            <div class="site-detail-image">
                <img src="${site.image}" alt="${site.name}" onerror="this.src='https://via.placeholder.com/500x300/4A5568/FFFFFF?text=${encodeURIComponent(site.name)}'">
            </div>
            <div class="site-detail-info">
                <h4>About ${site.name}</h4>
                <div class="detail-meta">
                    <div class="meta-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${site.location}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-clock"></i>
                        <span>${site.year}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-tag"></i>
                        <span>${formatCategory(site.category)}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-globe-americas"></i>
                        <span>${site.country.charAt(0).toUpperCase() + site.country.slice(1)}</span>
                    </div>
                </div>
                <p class="site-description-full">${site.fullDescription}</p>
                <div class="site-actions-modal">
                    <button class="btn-primary" onclick="addToVisitList(${site.id})">
                        <i class="fas fa-plus"></i> Add to Visit List
                    </button>
                    <button class="btn-secondary" onclick="shareSite('${site.name}')">
                        <i class="fas fa-share"></i> Share
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('siteModal').style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function toggleFavorite(siteId) {
    const favorites = JSON.parse(localStorage.getItem('favoriteSites') || '[]');
    const site = currentSites.find(s => s.id === siteId);
    
    if (!site) return;
    
    const favoriteIndex = favorites.findIndex(fav => fav.id === siteId);
    const favoriteBtn = event.target.closest('.btn-favorite');
    
    if (favoriteIndex === -1) {
        // Add to favorites
        favorites.push(site);
        if (favoriteBtn) {
            favoriteBtn.innerHTML = '<i class="fas fa-heart"></i> Favorited';
            favoriteBtn.classList.add('favorited');
        }
        showNotification(`Added ${site.name} to favorites`, 'success');
    } else {
        // Remove from favorites
        favorites.splice(favoriteIndex, 1);
        if (favoriteBtn) {
            favoriteBtn.innerHTML = '<i class="far fa-heart"></i> Favorite';
            favoriteBtn.classList.remove('favorited');
        }
        showNotification(`Removed ${site.name} from favorites`, 'info');
    }
    
    localStorage.setItem('favoriteSites', JSON.stringify(favorites));
}

function addToVisitList(siteId) {
    const visitList = JSON.parse(localStorage.getItem('visitList') || '[]');
    const site = currentSites.find(s => s.id === siteId);
    
    if (!site) return;
    
    if (!visitList.find(item => item.id === siteId)) {
        visitList.push({
            ...site,
            addedDate: new Date().toISOString(),
            visited: false
        });
        localStorage.setItem('visitList', JSON.stringify(visitList));
        showNotification(`Added ${site.name} to your visit list`, 'success');
    } else {
        showNotification(`${site.name} is already in your visit list`, 'info');
    }
}

function shareSite(siteName) {
    if (navigator.share) {
        navigator.share({
            title: siteName,
            text: `Check out ${siteName} on Cultural Enthusiast`,
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        const shareUrl = `${window.location.origin}${window.location.pathname}?site=${encodeURIComponent(siteName)}`;
        navigator.clipboard.writeText(shareUrl).then(() => {
            showNotification('Link copied to clipboard!', 'success');
        });
    }
}

function showMap() {
    showNotification('Interactive map feature coming soon!', 'info');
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
    
    .site-card, .site-list-item {
        animation: fadeIn 0.5s ease;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .no-results {
        text-align: center;
        padding: 60px 20px;
        grid-column: 1 / -1;
        color: #7f8c8d;
    }
    
    .no-results i {
        font-size: 4rem;
        margin-bottom: 20px;
        opacity: 0.5;
    }
    
    .no-results h3 {
        margin-bottom: 10px;
        color: #5a6c7d;
    }
`;
document.head.appendChild(style);

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('siteModal');
    if (event.target === modal) {
        closeModal('siteModal');
    }
};

// Auto-advance carousel
setInterval(() => {
    moveCarousel(1);
}, 5000);