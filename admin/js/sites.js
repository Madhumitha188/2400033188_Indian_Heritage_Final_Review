let heritageSites = [];
let currentEditingId = null;
let renderTimeout;

// Initialize the page
function initializeSitesPage() {
    checkAdminAccess();
    loadHeritageSites();
    initializeSiteForm();
}

function loadHeritageSites() {
    // Simulate API call with delay to prevent blinking
    setTimeout(() => {
        heritageSites = [
            {
                id: 1,
                name: "Taj Mahal",
                type: "monument",
                state: "Uttar Pradesh",
                period: "Mughal Era (1632-1653)",
                description: "The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra. It was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favourite wife, Mumtaz Mahal.",
                shortDescription: "Iconic white marble mausoleum and UNESCO World Heritage site.",
                latitude: 27.1751,
                longitude: 78.0421,
                virtualTourUrl: "https://www.youtube.com/embed/49HTIoCccDY",
                images: [
                    "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=250&fit=crop",
                    "https://images.unsplash.com/photo-1548013146-72479768bada?w=400&h=250&fit=crop"
                ],
                verified: true,
                featured: true,
                active: true,
                createdAt: new Date('2024-01-01'),
                updatedAt: new Date('2024-01-15')
            },
            {
                id: 2,
                name: "Hampi Temple Complex",
                type: "temple",
                state: "Karnataka",
                period: "Vijayanagara Empire (14th-16th Century)",
                description: "Hampi is an ancient village in Karnataka known for its numerous ruined temple complexes from the Vijayanagara Empire. It's a UNESCO World Heritage Site.",
                shortDescription: "Ruined city with ancient Hindu temples and monuments.",
                latitude: 15.3350,
                longitude: 76.4600,
                virtualTourUrl: "https://www.youtube.com/embed/example2",
                images: [
                    "https://images.unsplash.com/photo-1520583457224-aee11bad5112?w=400&h=250&fit=crop"
                ],
                verified: true,
                featured: false,
                active: true,
                createdAt: new Date('2024-01-02'),
                updatedAt: new Date('2024-01-10')
            },
            {
                id: 3,
                name: "Red Fort",
                type: "fort",
                state: "Delhi",
                period: "Mughal Era (1639)",
                description: "The Red Fort is a historic fort in Delhi that served as the main residence of the Mughal emperors. Every year on Independence Day, the Prime Minister hoists the national flag here.",
                shortDescription: "Historic fort and former Mughal emperor residence.",
                latitude: 28.6562,
                longitude: 77.2410,
                virtualTourUrl: "",
                images: [
                    "https://images.unsplash.com/photo-1520583457224-aee11bad5112?w=400&h=250&fit=crop"
                ],
                verified: true,
                featured: true,
                active: true,
                createdAt: new Date('2024-01-03'),
                updatedAt: new Date('2024-01-12')
            },
            {
                id: 4,
                name: "Konark Sun Temple",
                type: "temple",
                state: "Odisha",
                period: "13th Century",
                description: "A 13th-century CE Sun temple at Konark about 35 kilometers northeast from Puri on the coastline of Odisha, India. The temple is attributed to king Narasimhadeva I of the Eastern Ganga Dynasty.",
                shortDescription: "13th-century Sun Temple shaped like a giant chariot.",
                latitude: 19.8875,
                longitude: 86.0946,
                virtualTourUrl: "",
                images: [
                    "https://images.unsplash.com/photo-1520583457224-aee11bad5112?w=400&h=250&fit=crop"
                ],
                verified: false,
                featured: false,
                active: true,
                createdAt: new Date('2024-01-05'),
                updatedAt: new Date('2024-01-05')
            }
        ];

        displaySitesStable();
        updateStats();
    }, 100);
}

function displaySitesStable(filteredSites = heritageSites) {
    // Clear any pending render to prevent blinking
    clearTimeout(renderTimeout);
    
    // Debounce the rendering
    renderTimeout = setTimeout(() => {
        const container = document.getElementById('sitesGrid');
        
        if (!container) {
            console.error('sitesGrid container not found');
            return;
        }

        if (filteredSites.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div>🏛️</div>
                    <h3>No heritage sites found</h3>
                    <p>There are no sites matching your criteria.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = filteredSites.map((site, index) => {
            // Use a more reliable image source with better error handling
            const imageUrl = site.images && site.images[0] 
                ? site.images[0] + '&t=' + new Date().getTime() // Cache busting
                : getStableImageUrl(site.name, site.type);
            
            return `
            <div class="site-card ${site.featured ? 'featured' : ''} ${!site.verified ? 'unverified' : ''}" style="animation-delay: ${index * 0.1}s">
                <div class="site-image-container">
                    <img src="${imageUrl}" alt="${site.name}" class="site-image" 
                         loading="lazy" 
                         onerror="handleImageError(this, '${site.name}', '${site.type}')">
                    
                    <div class="site-badges">
                        ${site.verified ? '<span class="site-badge badge-verified">✓ Verified</span>' : ''}
                        ${site.featured ? '<span class="site-badge badge-featured">⭐ Featured</span>' : ''}
                        ${site.type === 'unesco' ? '<span class="site-badge badge-unesco">UNESCO</span>' : ''}
                        ${!site.active ? '<span class="site-badge badge-inactive">Inactive</span>' : ''}
                    </div>
                </div>

                <div class="site-content">
                    <div class="site-header">
                        <h3 class="site-name">${site.name}</h3>
                    </div>
                    
                    <div class="site-meta">
                        <span class="site-type">${formatType(site.type)}</span>
                        <span class="site-state">${site.state}</span>
                        <span class="site-period">${site.period || 'Unknown period'}</span>
                    </div>
                    
                    <p class="site-description">${site.shortDescription}</p>
                    
                    <div class="site-actions">
                        <button class="btn-action btn-view" onclick="viewSite(${site.id})" title="View Details">
                            <span class="btn-icon">👁️</span> View
                        </button>
                        <button class="btn-action btn-edit" onclick="editSite(${site.id})" title="Edit Site">
                            <span class="btn-icon">✏️</span> Edit
                        </button>
                        ${site.featured ? 
                            `<button class="btn-action btn-feature" onclick="toggleFeatured(${site.id})" title="Remove Featured">
                                <span class="btn-icon">⭐</span> Remove
                            </button>` :
                            `<button class="btn-action btn-feature" onclick="toggleFeatured(${site.id})" title="Make Featured">
                                <span class="btn-icon">☆</span> Feature
                            </button>`
                        }
                        <button class="btn-action btn-delete" onclick="deleteSite(${site.id})" title="Delete Site">
                            <span class="btn-icon">🗑️</span> Delete
                        </button>
                    </div>
                </div>
            </div>
            `;
        }).join('');
    }, 50);
}

// Better image error handling
function handleImageError(img, siteName, siteType) {
    console.log(`Image failed to load for ${siteName}, using placeholder`);
    
    // Prevent infinite loop by removing the onerror handler after first failure
    img.onerror = null;
    
    // Use a stable placeholder image
    img.src = getStableImageUrl(siteName, siteType);
    img.alt = `${siteName} - Image not available`;
    img.classList.add('image-placeholder');
}

function getStableImageUrl(siteName, siteType) {
    const colors = {
        'temple': '805AD5',
        'fort': 'DD6B20', 
        'monument': '3182CE',
        'default': '4A5568'
    };
    
    const color = colors[siteType] || colors.default;
    return `https://via.placeholder.com/400x250/${color}/FFFFFF?text=${encodeURIComponent(siteName)}`;
}

// ... rest of your functions remain exactly the same
function updateStats() {
    const total = heritageSites.length;
    const verified = heritageSites.filter(s => s.verified).length;
    const unesco = heritageSites.filter(s => s.type === 'unesco').length;
    const featured = heritageSites.filter(s => s.featured).length;

    document.getElementById('totalSites').textContent = total;
    document.getElementById('verifiedSites').textContent = verified;
    document.getElementById('unescoSites').textContent = unesco;
    document.getElementById('featuredSites').textContent = featured;
}

function filterSites() {
    const status = document.getElementById('statusFilter').value;
    const type = document.getElementById('typeFilter').value;
    
    let filtered = heritageSites;
    
    if (status === 'verified') {
        filtered = filtered.filter(s => s.verified);
    } else if (status === 'unverified') {
        filtered = filtered.filter(s => !s.verified);
    } else if (status === 'featured') {
        filtered = filtered.filter(s => s.featured);
    }
    
    if (type !== 'all') {
        filtered = filtered.filter(s => s.type === type);
    }
    
    displaySitesStable(filtered);
}

function searchSites() {
    const searchTerm = document.getElementById('searchSites').value.toLowerCase();
    const filtered = heritageSites.filter(s => 
        s.name.toLowerCase().includes(searchTerm) || 
        s.state.toLowerCase().includes(searchTerm) ||
        s.description.toLowerCase().includes(searchTerm)
    );
    displaySitesStable(filtered);
}

// ... (keep all other functions exactly the same as in your original code)

// ... rest of your functions remain the same (initializeSiteForm, showSiteForm, etc.)
// Site Form Management
function initializeSiteForm() {
    const form = document.getElementById('siteForm');
    if (form) {
        form.addEventListener('submit', saveSite);
    }
    
    const shortDesc = document.getElementById('siteShortDescription');
    if (shortDesc) {
        shortDesc.addEventListener('input', updateCharCount);
    }
}

function showSiteForm(siteId = null) {
    const modal = document.getElementById('siteModal');
    const title = document.getElementById('modalTitle');
    
    if (siteId) {
        title.textContent = 'Edit Heritage Site';
        currentEditingId = siteId;
        loadSiteData(siteId);
    } else {
        title.textContent = 'Add New Heritage Site';
        currentEditingId = null;
        document.getElementById('siteForm').reset();
        updateCharCount();
    }
    
    modal.style.display = 'flex';
}

function closeSiteForm() {
    document.getElementById('siteModal').style.display = 'none';
    currentEditingId = null;
}

function loadSiteData(siteId) {
    const site = heritageSites.find(s => s.id === siteId);
    if (!site) return;
    
    document.getElementById('siteId').value = site.id;
    document.getElementById('siteName').value = site.name;
    document.getElementById('siteType').value = site.type;
    document.getElementById('siteState').value = site.state;
    document.getElementById('sitePeriod').value = site.period || '';
    document.getElementById('siteDescription').value = site.description;
    document.getElementById('siteShortDescription').value = site.shortDescription;
    document.getElementById('siteLatitude').value = site.latitude;
    document.getElementById('siteLongitude').value = site.longitude;
    document.getElementById('siteTourUrl').value = site.virtualTourUrl || '';
    document.getElementById('siteImages').value = site.images.join('\n');
    document.getElementById('siteVerified').checked = site.verified;
    document.getElementById('siteFeatured').checked = site.featured;
    document.getElementById('siteActive').checked = site.active;
    
    updateCharCount();
}

function updateCharCount() {
    const textarea = document.getElementById('siteShortDescription');
    if (!textarea) return;
    
    const count = textarea.value.length;
    const charCount = document.getElementById('charCount');
    if (charCount) {
        charCount.textContent = count;
    }
    
    if (count > 200) {
        textarea.value = textarea.value.substring(0, 200);
        if (charCount) {
            charCount.textContent = 200;
        }
    }
}

function saveSite(e) {
    e.preventDefault();
    
    const formData = new FormData(document.getElementById('siteForm'));
    const siteData = {
        name: formData.get('name'),
        type: formData.get('type'),
        state: formData.get('state'),
        period: formData.get('period'),
        description: formData.get('description'),
        shortDescription: formData.get('shortDescription'),
        latitude: parseFloat(formData.get('latitude')) || 0,
        longitude: parseFloat(formData.get('longitude')) || 0,
        virtualTourUrl: formData.get('virtualTourUrl'),
        images: formData.get('images').split('\n').filter(url => url.trim()),
        verified: formData.get('verified') === 'on',
        featured: formData.get('featured') === 'on',
        active: formData.get('active') === 'on',
        updatedAt: new Date()
    };
    
    if (currentEditingId) {
        // Update existing site
        const index = heritageSites.findIndex(s => s.id === currentEditingId);
        heritageSites[index] = { ...heritageSites[index], ...siteData };
        showNotification('Site updated successfully!', 'success');
    } else {
        // Add new site
        siteData.id = heritageSites.length > 0 ? Math.max(...heritageSites.map(s => s.id)) + 1 : 1;
        siteData.createdAt = new Date();
        heritageSites.push(siteData);
        showNotification('Site added successfully!', 'success');
    }
    
    closeSiteForm();
    displaySitesStable();
    updateStats();
    
    // Log activity
    addActivity('Sites', `${currentEditingId ? 'Updated' : 'Added'} site: ${siteData.name}`, 'moderation');
}

// Site Actions
function viewSite(siteId) {
    const site = heritageSites.find(s => s.id === siteId);
    if (site) {
        alert(`Site Details:\n\nName: ${site.name}\nType: ${formatType(site.type)}\nState: ${site.state}\nPeriod: ${site.period}\n\nDescription: ${site.description}`);
    }
}

function editSite(siteId) {
    showSiteForm(siteId);
}

function toggleFeatured(siteId) {
    const site = heritageSites.find(s => s.id === siteId);
    if (site) {
        site.featured = !site.featured;
        site.updatedAt = new Date();
        displaySitesStable();
        updateStats();
        showNotification(`Site ${site.featured ? 'featured' : 'unfeatured'}!`, 'success');
        addActivity('Sites', `${site.featured ? 'Featured' : 'Unfeatured'} site: ${site.name}`, 'moderation');
    }
}

function deleteSite(siteId) {
    const site = heritageSites.find(s => s.id === siteId);
    if (site) {
        document.getElementById('deleteModal').style.display = 'flex';
        window.currentDeleteId = siteId;
    }
}

function closeDeleteModal() {
    document.getElementById('deleteModal').style.display = 'none';
    window.currentDeleteId = null;
}

function confirmDelete() {
    if (window.currentDeleteId) {
        const siteIndex = heritageSites.findIndex(s => s.id === window.currentDeleteId);
        const siteName = heritageSites[siteIndex].name;
        
        heritageSites.splice(siteIndex, 1);
        displaySitesStable();
        updateStats();
        closeDeleteModal();
        
        showNotification('Site deleted successfully!', 'success');
        addActivity('Sites', `Deleted site: ${siteName}`, 'moderation');
    }
}

// Utility Functions
function formatType(type) {
    const types = {
        'temple': 'Temple',
        'fort': 'Fort',
        'palace': 'Palace',
        'monument': 'Monument',
        'unesco': 'UNESCO Site',
        'museum': 'Museum',
        'archaeological': 'Archaeological Site'
    };
    return types[type] || type;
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

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('siteModal');
    if (event.target === modal) {
        closeSiteForm();
    }
    
    const deleteModal = document.getElementById('deleteModal');
    if (event.target === deleteModal) {
        closeDeleteModal();
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeSitesPage);