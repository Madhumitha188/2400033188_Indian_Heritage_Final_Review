// Site Details Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    checkUserAccess();
    
    // Get site ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const siteId = parseInt(urlParams.get('id')) || 1;
    
    // Initialize page functionality
    initializePage();
    
    // Load site data
    loadSiteData(siteId);
});

let currentSite = null;
let currentSiteId = null;
let currentImageIndex = 0;
let siteImages = [];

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
    // Initialize tab functionality
    initializeTabs();
    
    // Initialize rating stars
    initializeRating();
}

function initializeTabs() {
    // Set up tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.dataset.tab;
            switchTab(tabName);
        });
    });
}

function initializeRating() {
    // Set up star rating interaction
    const stars = document.querySelectorAll('.stars i');
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.dataset.rating);
            setRating(rating);
        });
        
        star.addEventListener('mouseover', function() {
            const rating = parseInt(this.dataset.rating);
            highlightStars(rating);
        });
    });
    
    // Reset stars when mouse leaves
    document.querySelector('.stars').addEventListener('mouseleave', function() {
        const currentRating = parseInt(document.querySelector('.stars').dataset.currentRating) || 0;
        highlightStars(currentRating);
    });
}

function loadSiteData(siteId) {
    currentSiteId = siteId;
    
    // Sample site data - in a real application, this would come from an API
    const sampleSites = {
        1: {
            id: 1,
            name: "Taj Mahal",
            category: "monument",
            country: "india",
            location: "Agra, Uttar Pradesh, India",
            year: "1632-1653",
            description: "The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra. It was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favourite wife, Mumtaz Mahal.",
            images: [
                "https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
// ... continuing from the previous JavaScript code

            "https://images.unsplash.com/photo-1587132137056-6a17f1dca51d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ],
            unesco: true,
            featured: true,
            overview: "The Taj Mahal is considered the finest example of Mughal architecture, a style that combines elements from Persian, Islamic, and Indian architectural styles. The construction project employed some 20,000 artisans under the guidance of a board of architects led by the court architect to the emperor, Ustad Ahmad Lahauri.",
            facts: [
                { fact: "Construction Period", value: "22 years (1632-1653)" },
                { fact: "Architectural Style", value: "Mughal Architecture" },
                { fact: "Material", value: "White Marble" },
                { fact: "Height", value: "73 meters (240 ft)" },
                { fact: "Cost", value: "₹32 million (approx $1 billion today)" },
                { fact: "Architect", value: "Ustad Ahmad Lahauri" }
            ],
            history: [
                { year: "1631", event: "Mumtaz Mahal dies during childbirth" },
                { year: "1632", event: "Construction of Taj Mahal begins" },
                { year: "1643", event: "Main mausoleum completed" },
                { year: "1653", event: "Entire complex completed" },
                { year: "1983", event: "Declared UNESCO World Heritage Site" }
            ],
            significance: "The Taj Mahal is regarded by many as the best example of Mughal architecture and is considered one of the world's most iconic monuments. It was designated as a UNESCO World Heritage Site in 1983 for being 'the jewel of Muslim art in India and one of the universally admired masterpieces of the world's heritage'.",
            architecture: "The Taj Mahal incorporates and expands on design traditions of Persian and earlier Mughal architecture. Specific inspiration came from successful Timurid and Mughal buildings including the Gur-e Amir, Humayun's Tomb, and Shah Jahan's own Jama Masjid in Delhi.",
            construction: [
                { feature: "Marble", details: "White marble from Makrana, Rajasthan" },
                { feature: "Precious Stones", details: "28 types of precious and semi-precious stones" },
                { feature: "Foundation", details: "Well foundation with timber supports" },
                { feature: "Dome", details: "Double dome design for interior height" }
            ],
            visiting: {
                hours: "Sunrise to Sunset (Closed on Fridays)",
                tickets: "₹50 for Indians, ₹1300 for foreigners",
                transport: "Located 3km from Agra city center, accessible by auto-rickshaw, taxi, or bus",
                facilities: "Visitor center, restrooms, drinking water, wheelchair access"
            },
            coordinates: { lat: 27.1751, lng: 78.0421 }
        },
        2: {
            id: 2,
            name: "Machu Picchu",
            category: "archaeological",
            country: "peru",
            location: "Cusco Region, Peru",
            year: "1450",
            description: "15th-century Inca citadel located in the Eastern Cordillera of southern Peru on a 2,430-meter mountain ridge.",
            images: [
                "https://images.unsplash.com/photo-1520583457224-aee11bad5112?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1539650116574-75c0c6d73f7c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
            ],
            unesco: true,
            featured: true,
            overview: "Machu Picchu is a 15th-century Inca citadel located on a mountain ridge 2,430 meters above sea level. It is located in the Cusco Region, Urubamba Province, Machupicchu District in Peru, above the Sacred Valley.",
            // ... similar structure for other sites
        }
    };

    currentSite = sampleSites[siteId] || sampleSites[1];
    siteImages = currentSite.images || [];
    
    displaySiteData();
    loadRelatedSites();
    loadReviews();
}

function displaySiteData() {
    if (!currentSite) return;
    
    // Update main site information
    document.getElementById('siteName').textContent = currentSite.name;
    document.getElementById('siteLocation').textContent = currentSite.location;
    document.getElementById('siteYear').textContent = currentSite.year;
    document.getElementById('siteCategory').textContent = formatCategory(currentSite.category);
    document.getElementById('siteCountry').textContent = formatCountry(currentSite.country);
    document.getElementById('siteDescription').textContent = currentSite.description;
    
    // Set main image
    const mainImage = document.getElementById('siteMainImage');
    if (siteImages.length > 0) {
        mainImage.src = siteImages[0];
        mainImage.alt = currentSite.name;
    }
    
    // Update badges
    document.getElementById('unescoBadge').style.display = currentSite.unesco ? 'block' : 'none';
    document.getElementById('featuredBadge').style.display = currentSite.featured ? 'block' : 'none';
    
    // Update favorite and visit list buttons
    updateActionButtons();
    
    // Load image gallery
    loadImageGallery();
    
    // Load tab content
    loadOverviewContent();
    loadHistoryContent();
    loadArchitectureContent();
    loadVisitingInfo();
}

function formatCategory(category) {
    const categories = {
        'temple': 'Temple',
        'fort': 'Fort',
        'palace': 'Palace',
        'monument': 'Monument',
        'unesco': 'UNESCO Site',
        'archaeological': 'Archaeological Site'
    };
    return categories[category] || category;
}

function formatCountry(country) {
    const countries = {
        'india': 'India',
        'peru': 'Peru',
        'france': 'France',
        'china': 'China',
        'egypt': 'Egypt',
        'italy': 'Italy'
    };
    return countries[country] || country;
}

function updateActionButtons() {
    const favorites = JSON.parse(localStorage.getItem('favoriteSites') || '[]');
    const visitList = JSON.parse(localStorage.getItem('visitList') || '[]');
    
    const isFavorite = favorites.some(site => site.id === currentSite.id);
    const inVisitList = visitList.some(site => site.id === currentSite.id);
    
    const favoriteBtn = document.getElementById('favoriteBtn');
    const visitBtn = document.getElementById('visitBtn');
    
    if (isFavorite) {
        favoriteBtn.innerHTML = '<i class="fas fa-heart"></i> Favorited';
        favoriteBtn.classList.add('active');
    } else {
        favoriteBtn.innerHTML = '<i class="far fa-heart"></i> Add to Favorites';
        favoriteBtn.classList.remove('active');
    }
    
    if (inVisitList) {
        visitBtn.innerHTML = '<i class="fas fa-check"></i> In Visit List';
        visitBtn.classList.add('active');
    } else {
        visitBtn.innerHTML = '<i class="fas fa-map-marker-alt"></i> Add to Visit List';
        visitBtn.classList.remove('active');
    }
}

function loadImageGallery() {
    const gallery = document.getElementById('imageGallery');
    
    if (siteImages.length === 0) {
        gallery.innerHTML = '<p>No images available for this site.</p>';
        return;
    }
    
    gallery.innerHTML = siteImages.map((image, index) => `
        <div class="gallery-item" onclick="openImageModal(${index})">
            <img src="${image}" alt="${currentSite.name} - Image ${index + 1}">
        </div>
    `).join('');
}

function loadOverviewContent() {
    const overviewContent = document.getElementById('overviewContent');
    const factsGrid = document.getElementById('factsGrid');
    
    if (currentSite.overview) {
        overviewContent.innerHTML = `<p>${currentSite.overview}</p>`;
    }
    
    if (currentSite.facts) {
        factsGrid.innerHTML = currentSite.facts.map(fact => `
            <div class="fact-item">
                <strong>${fact.fact}</strong>
                <span>${fact.value}</span>
            </div>
        `).join('');
    }
}

function loadHistoryContent() {
    const timeline = document.getElementById('historyTimeline');
    const significance = document.getElementById('significanceContent');
    
    if (currentSite.history) {
        timeline.innerHTML = currentSite.history.map(event => `
            <div class="timeline-item">
                <span class="timeline-year">${event.year}</span>
                <div class="timeline-content">
                    <p>${event.event}</p>
                </div>
            </div>
        `).join('');
    }
    
    if (currentSite.significance) {
        significance.innerHTML = `<p>${currentSite.significance}</p>`;
    }
}

function loadArchitectureContent() {
    const architecture = document.getElementById('architectureContent');
    const construction = document.getElementById('constructionDetails');
    
    if (currentSite.architecture) {
        architecture.innerHTML = `<p>${currentSite.architecture}</p>`;
    }
    
    if (currentSite.construction) {
        construction.innerHTML = currentSite.construction.map(detail => `
            <div class="detail-item">
                <i class="fas fa-${getConstructionIcon(detail.feature)}"></i>
                <h4>${detail.feature}</h4>
                <p>${detail.details}</p>
            </div>
        `).join('');
    }
}

function getConstructionIcon(feature) {
    const icons = {
        'Marble': 'gem',
        'Precious Stones': 'diamond',
        'Foundation': 'layer-group',
        'Dome': 'archway'
    };
    return icons[feature] || 'tools';
}

function loadVisitingInfo() {
    if (currentSite.visiting) {
        document.getElementById('openingHours').textContent = currentSite.visiting.hours || 'Information not available';
        document.getElementById('ticketPrices').textContent = currentSite.visiting.tickets || 'Information not available';
        document.getElementById('transportationInfo').textContent = currentSite.visiting.transport || 'Information not available';
        document.getElementById('facilitiesInfo').textContent = currentSite.visiting.facilities || 'Information not available';
    }
}

function loadRelatedSites() {
    const relatedContainer = document.getElementById('relatedSites');
    
    // Sample related sites - in real app, this would be based on category/location
    const relatedSites = [
        {
            id: 2,
            name: "Machu Picchu",
            location: "Peru",
            image: "https://images.unsplash.com/photo-1520583457224-aee11bad5112?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        },
        {
            id: 3,
            name: "Great Wall of China",
            location: "China",
            image: "https://images.unsplash.com/photo-1518638150340-f706e86654de?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        },
        {
            id: 4,
            name: "Pyramids of Giza",
            location: "Egypt",
            image: "https://images.unsplash.com/photo-1539650116574-75c0c6d73f7c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
        }
    ];
    
    relatedContainer.innerHTML = relatedSites.map(site => `
        <div class="related-card" onclick="viewRelatedSite(${site.id})">
            <div class="related-image">
                <img src="${site.image}" alt="${site.name}">
            </div>
            <div class="related-info">
                <h4>${site.name}</h4>
                <p class="related-location">${site.location}</p>
            </div>
        </div>
    `).join('');
}

function loadReviews() {
    const reviewsContainer = document.getElementById('reviewsContainer');
    const reviews = JSON.parse(localStorage.getItem('siteReviews') || '{}');
    const siteReviews = reviews[currentSiteId] || [];
    
    document.getElementById('reviewCount').textContent = siteReviews.length;
    
    if (siteReviews.length === 0) {
        reviewsContainer.innerHTML = `
            <div class="empty-reviews">
                <i class="fas fa-comments"></i>
                <p>No reviews yet. Be the first to share your experience!</p>
            </div>
        `;
        return;
    }
    
    // Calculate average rating
    const averageRating = siteReviews.reduce((sum, review) => sum + review.rating, 0) / siteReviews.length;
    document.getElementById('averageRating').textContent = averageRating.toFixed(1);
    
    reviewsContainer.innerHTML = siteReviews.map(review => `
        <div class="review-item">
            <div class="review-header">
                <div class="reviewer-info">
                    <div class="reviewer-avatar">${review.reviewerName.charAt(0)}</div>
                    <div>
                        <div class="reviewer-name">${review.reviewerName}</div>
                        <div class="rating-stars">
                            ${generateStarRating(review.rating)}
                        </div>
                    </div>
                </div>
                <div class="review-date">${new Date(review.date).toLocaleDateString()}</div>
            </div>
            <div class="review-title">${review.title}</div>
            <div class="review-content">${review.content}</div>
            ${review.visitDate ? `<div class="visit-date">Visited: ${new Date(review.visitDate).toLocaleDateString()}</div>` : ''}
        </div>
    `).join('');
}

function generateStarRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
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

function toggleFavorite() {
    const favorites = JSON.parse(localStorage.getItem('favoriteSites') || '[]');
    const favoriteIndex = favorites.findIndex(site => site.id === currentSite.id);
    
    if (favoriteIndex === -1) {
        // Add to favorites
        favorites.push(currentSite);
        showNotification(`Added ${currentSite.name} to favorites`, 'success');
        
        // Log activity
        logActivity('favorite', currentSite.name);
    } else {
        // Remove from favorites
        favorites.splice(favoriteIndex, 1);
        showNotification(`Removed ${currentSite.name} from favorites`, 'info');
    }
    
    localStorage.setItem('favoriteSites', JSON.stringify(favorites));
    updateActionButtons();
}

function toggleVisitList() {
    const visitList = JSON.parse(localStorage.getItem('visitList') || '[]');
    const visitIndex = visitList.findIndex(site => site.id === currentSite.id);
    
    if (visitIndex === -1) {
        // Add to visit list
        visitList.push({
            ...currentSite,
            addedDate: new Date().toISOString(),
            visited: false
        });
        showNotification(`Added ${currentSite.name} to your visit list`, 'success');
        
        // Log activity
        logActivity('visit', currentSite.name);
    } else {
        // Remove from visit list
        visitList.splice(visitIndex, 1);
        showNotification(`Removed ${currentSite.name} from your visit list`, 'info');
    }
    
    localStorage.setItem('visitList', JSON.stringify(visitList));
    updateActionButtons();
}

function shareSite() {
    const shareData = {
        title: `Visit ${currentSite.name} - Cultural Enthusiast`,
        text: `Check out ${currentSite.name}, a beautiful heritage site I discovered on Cultural Enthusiast!`,
        url: window.location.href
    };
    
    if (navigator.share) {
        navigator.share(shareData).then(() => {
            showNotification('Site shared successfully!', 'success');
            logActivity('share', currentSite.name);
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        navigator.clipboard.writeText(shareData.url).then(() => {
            showNotification('Link copied to clipboard!', 'success');
            logActivity('share', currentSite.name);
        });
    }
}

function openImageModal(index) {
    currentImageIndex = index;
    const modal = document.getElementById('imageModal');
    const image = document.getElementById('fullscreenImage');
    const title = document.getElementById('modalImageTitle');
    
    image.src = siteImages[index];
    image.alt = `${currentSite.name} - Image ${index + 1}`;
    title.textContent = `${currentSite.name} - Image ${index + 1}`;
    
    modal.style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function navigateGallery(direction) {
    currentImageIndex += direction;
    
    if (currentImageIndex < 0) {
        currentImageIndex = siteImages.length - 1;
    } else if (currentImageIndex >= siteImages.length) {
        currentImageIndex = 0;
    }
    
    const image = document.getElementById('fullscreenImage');
    const title = document.getElementById('modalImageTitle');
    
    image.src = siteImages[currentImageIndex];
    image.alt = `${currentSite.name} - Image ${currentImageIndex + 1}`;
    title.textContent = `${currentSite.name} - Image ${currentImageIndex + 1}`;
}

function toggleFullscreen() {
    openImageModal(0);
}

function showReviewForm() {
    document.getElementById('reviewModal').style.display = 'flex';
    // Reset form
    document.getElementById('reviewForm').reset();
    setRating(0);
}

function setRating(rating) {
    const stars = document.querySelectorAll('.stars i');
    const ratingText = document.querySelector('.rating-text');
    
    stars.forEach((star, index) => {
        if (index < rating) {
            star.className = 'fas fa-star active';
        } else {
            star.className = 'far fa-star';
        }
    });
    
    document.querySelector('.stars').dataset.currentRating = rating;
    ratingText.textContent = getRatingText(rating);
}

function highlightStars(rating) {
    const stars = document.querySelectorAll('.stars i');
    
    stars.forEach((star, index) => {
        if (index < rating) {
            star.className = 'fas fa-star active';
        } else {
            star.className = 'far fa-star';
        }
    });
}

function getRatingText(rating) {
    const texts = {
        0: 'Select a rating',
        1: 'Poor',
        2: 'Fair',
        3: 'Good',
        4: 'Very Good',
        5: 'Excellent'
    };
    return texts[rating] || 'Select a rating';
}

function submitReview(e) {
    e.preventDefault();
    
    const rating = parseInt(document.querySelector('.stars').dataset.currentRating);
    const title = document.getElementById('reviewTitle').value;
    const content = document.getElementById('reviewContent').value;
    const visitDate = document.getElementById('visitDate').value;
    
    if (rating === 0) {
        showNotification('Please select a rating', 'error');
        return;
    }
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const review = {
        id: Date.now(),
        rating: rating,
        title: title,
        content: content,
        visitDate: visitDate,
        reviewerName: currentUser.name || 'Anonymous',
        date: new Date().toISOString()
    };
    
    // Save review
    const reviews = JSON.parse(localStorage.getItem('siteReviews') || '{}');
    if (!reviews[currentSiteId]) {
        reviews[currentSiteId] = [];
    }
    reviews[currentSiteId].push(review);
    localStorage.setItem('siteReviews', JSON.stringify(reviews));
    
    showNotification('Review submitted successfully!', 'success');
    closeModal('reviewModal');
    loadReviews();
    
    // Log activity
    logActivity('comment', currentSite.name);
}

function viewRelatedSite(siteId) {
    window.location.href = `site-detail.html?id=${siteId}`;
}

function openMaps() {
    if (currentSite.coordinates) {
        const { lat, lng } = currentSite.coordinates;
        const mapsUrl = `https://www.google.com/maps?q=${lat},${lng}`;
        window.open(mapsUrl, '_blank');
    } else {
        showNotification('Location coordinates not available', 'error');
    }
}

function startVirtualTour() {
    showNotification('Virtual tour feature coming soon!', 'info');
}

function logActivity(type, siteName) {
    const activity = {
        type: type,
        siteName: siteName,
        siteId: currentSiteId,
        timestamp: new Date().toISOString()
    };
    
    const activities = JSON.parse(localStorage.getItem('userActivity') || '[]');
    activities.push(activity);
    localStorage.setItem('userActivity', JSON.stringify(activities));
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
    
    .gallery-item, .related-card, .review-item {
        animation: fadeIn 0.5s ease;
    }
    
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .empty-reviews {
        text-align: center;
        padding: 40px;
        color: #7f8c8d;
    }
    
    .empty-reviews i {
        font-size: 3rem;
        margin-bottom: 15px;
        opacity: 0.5;
    }
    
    .visit-date {
        color: #7f8c8d;
        font-size: 0.9rem;
        margin-top: 10px;
        font-style: italic;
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

// Initialize review form submission
document.getElementById('reviewForm').addEventListener('submit', submitReview);

// Add keyboard navigation for image gallery
document.addEventListener('keydown', function(e) {
    const imageModal = document.getElementById('imageModal');
    if (imageModal.style.display === 'flex') {
        if (e.key === 'ArrowLeft') {
            navigateGallery(-1);
        } else if (e.key === 'ArrowRight') {
            navigateGallery(1);
        } else if (e.key === 'Escape') {
            closeModal('imageModal');
        }
    }
});