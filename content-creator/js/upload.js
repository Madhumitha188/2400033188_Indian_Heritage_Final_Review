// Upload Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    initializeUploadPage();
});

function initializeUploadPage() {
    setupFileUploads();
    loadRecentUploads();
    setupDragAndDrop();
}

// Tab Switching
function switchTab(tabName) {
    // Update tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    // Update content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${tabName}-tab`).classList.add('active');
    
    // Reset form
    resetUploadForm();
}

// File Upload Setup
function setupFileUploads() {
    // Image upload
    const imageInput = document.getElementById('imageInput');
    const imageArea = document.getElementById('imageUploadArea');
    
    imageInput.addEventListener('change', function(e) {
        handleFileSelection(e.target.files, 'image');
    });
    
    // Video upload
    const videoInput = document.getElementById('videoInput');
    const videoArea = document.getElementById('videoUploadArea');
    
    videoInput.addEventListener('change', function(e) {
        handleFileSelection(e.target.files, 'video');
    });
    
    // Document upload
    const documentInput = document.getElementById('documentInput');
    const documentArea = document.getElementById('documentUploadArea');
    
    documentInput.addEventListener('change', function(e) {
        handleFileSelection(e.target.files, 'document');
    });
    
    // VR content upload
    const vrInput = document.getElementById('vrInput');
    const vrArea = document.getElementById('vrUploadArea');
    
    vrInput.addEventListener('change', function(e) {
        handleFileSelection(e.target.files, 'vr');
    });
}

// Drag and Drop Setup
function setupDragAndDrop() {
    const uploadAreas = document.querySelectorAll('.upload-area');
    
    uploadAreas.forEach(area => {
        area.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('dragover');
        });
        
        area.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.classList.remove('dragover');
        });
        
        area.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('dragover');
            
            const files = e.dataTransfer.files;
            const type = this.id.replace('UploadArea', '').replace('image', 'image')
                                .replace('video', 'video').replace('document', 'document')
                                .replace('vr', 'vr');
            handleFileSelection(files, type);
        });
    });
}

// Handle File Selection
function handleFileSelection(files, type) {
    if (files.length === 0) return;
    
    // Validate files
    const validFiles = Array.from(files).filter(file => validateFile(file, type));
    
    if (validFiles.length === 0) {
        showNotification('Please select valid files for this content type.', 'error');
        return;
    }
    
    // Store files for upload
    window.selectedFiles = validFiles;
    
    // Update UI
    const area = document.getElementById(`${type}UploadArea`);
    area.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <h3>${validFiles.length} File(s) Selected</h3>
        <p>Ready to upload</p>
        <div class="file-list">
            ${validFiles.map(file => `
                <div class="file-item">
                    <i class="fas fa-file"></i>
                    <span>${file.name}</span>
                    <small>${formatFileSize(file.size)}</small>
                </div>
            `).join('')}
        </div>
    `;
    
    showNotification(`${validFiles.length} file(s) selected successfully!`, 'success');
}

// File Validation
function validateFile(file, type) {
    const maxSizes = {
        'image': 10 * 1024 * 1024, // 10MB
        'video': 100 * 1024 * 1024, // 100MB
        'document': 20 * 1024 * 1024, // 20MB
        'vr': 50 * 1024 * 1024 // 50MB
    };
    
    const extensions = {
        'image': ['.jpg', '.jpeg', '.png', '.webp'],
        'video': ['.mp4', '.mov', '.avi'],
        'document': ['.pdf', '.doc', '.docx', '.txt'],
        'vr': ['.jpg', '.jpeg', '.png', '.obj', '.glb', '.gltf']
    };
    
    // Check file size
    if (file.size > maxSizes[type]) {
        showNotification(`File ${file.name} exceeds maximum size limit.`, 'error');
        return false;
    }
    
    // Check file extension
    const fileExt = '.' + file.name.split('.').pop().toLowerCase();
    if (!extensions[type].includes(fileExt)) {
        showNotification(`File ${file.name} has invalid format for ${type} upload.`, 'error');
        return false;
    }
    
    return true;
}

// Format File Size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Upload Content
function uploadContent() {
    if (!window.selectedFiles || window.selectedFiles.length === 0) {
        showNotification('Please select files to upload.', 'error');
        return;
    }
    
    const form = document.getElementById('contentForm');
    if (!form.checkValidity()) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }
    
    // Show progress
    const progressSection = document.getElementById('uploadProgress');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const fileCount = document.getElementById('fileCount');
    
    progressSection.style.display = 'block';
    fileCount.textContent = `${window.selectedFiles.length} files`;
    
    // Simulate upload progress
    let progress = 0;
    const totalFiles = window.selectedFiles.length;
    let uploadedFiles = 0;
    
    const uploadInterval = setInterval(() => {
        progress += Math.random() * 10;
        if (progress >= 100) {
            progress = 100;
            clearInterval(uploadInterval);
            completeUpload();
        }
        
        progressFill.style.width = progress + '%';
        progressText.textContent = Math.round(progress) + '%';
    }, 200);
    
    // Disable upload button during upload
    document.getElementById('uploadBtn').disabled = true;
}

// Complete Upload
function completeUpload() {
    // Save upload data
    const uploadData = {
        id: Date.now(),
        title: document.getElementById('contentTitle').value,
        description: document.getElementById('contentDescription').value,
        category: document.getElementById('contentCategory').value,
        tags: document.getElementById('contentTags').value.split(',').map(tag => tag.trim()),
        location: document.getElementById('contentLocation').value,
        isPublic: document.getElementById('contentPublic').checked,
        files: window.selectedFiles.map(file => ({
            name: file.name,
            size: file.size,
            type: file.type
        })),
        timestamp: new Date().toISOString(),
        status: 'processing'
    };
    
    // Save to localStorage
    const uploads = JSON.parse(localStorage.getItem('contentUploads')) || [];
    uploads.unshift(uploadData);
    localStorage.setItem('contentUploads', JSON.stringify(uploads));
    
    // Show success modal
    setTimeout(() => {
        document.getElementById('uploadProgress').style.display = 'none';
        document.getElementById('successModal').classList.add('active');
        document.getElementById('uploadBtn').disabled = false;
        
        // Reload recent uploads
        loadRecentUploads();
    }, 1000);
}

// Load Recent Uploads
function loadRecentUploads() {
    const uploadsGrid = document.getElementById('uploadsGrid');
    const uploads = JSON.parse(localStorage.getItem('contentUploads')) || [];
    
    if (uploads.length === 0) {
        uploadsGrid.innerHTML = `
            <div class="no-uploads">
                <i class="fas fa-cloud-upload-alt"></i>
                <h3>No uploads yet</h3>
                <p>Start by uploading your first content!</p>
            </div>
        `;
        return;
    }
    
    uploadsGrid.innerHTML = uploads.slice(0, 6).map(upload => `
        <div class="upload-item">
            <div class="upload-item-header">
                <div class="upload-item-icon">
                    <i class="fas fa-${getUploadIcon(upload.files[0].type)}"></i>
                </div>
                <div class="upload-item-info">
                    <h4>${upload.title}</h4>
                    <p>${upload.files.length} file(s)</p>
                </div>
            </div>
            <div class="upload-item-meta">
                <span>${new Date(upload.timestamp).toLocaleDateString()}</span>
                <span>${upload.status}</span>
            </div>
            <div class="upload-item-actions">
                <button class="btn-secondary btn-small" onclick="viewUpload(${upload.id})">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="btn-secondary btn-small" onclick="editUpload(${upload.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
            </div>
        </div>
    `).join('');
}

// Get Upload Icon
function getUploadIcon(fileType) {
    if (fileType.includes('image')) return 'image';
    if (fileType.includes('video')) return 'video';
    if (fileType.includes('pdf')) return 'file-pdf';
    if (fileType.includes('word')) return 'file-word';
    return 'file';
}

// Clear Form
function clearForm() {
    document.getElementById('contentForm').reset();
    window.selectedFiles = null;
    
    // Reset upload areas
    document.querySelectorAll('.upload-area').forEach(area => {
        area.innerHTML = `
            <i class="fas fa-cloud-upload-alt"></i>
            <h3>Upload ${area.id.replace('UploadArea', '').replace('image', 'Images')
                               .replace('video', 'Videos').replace('document', 'Documents')
                               .replace('vr', 'VR Content')}</h3>
            <p>Drag & drop files here or click to browse</p>
            <button class="btn-primary" onclick="document.getElementById('${area.id.replace('Area', 'Input')}').click()">
                Select Files
            </button>
        `;
    });
    
    document.getElementById('uploadProgress').style.display = 'none';
    showNotification('Form cleared successfully.', 'success');
}

// Reset Upload Form
function resetUploadForm() {
    window.selectedFiles = null;
    document.getElementById('uploadProgress').style.display = 'none';
}

// View Upload
function viewUpload(uploadId) {
    // Navigate to content view page
    window.location.href = `content-view.html?id=${uploadId}`;
}

// Edit Upload
function editUpload(uploadId) {
    // Navigate to edit page
    window.location.href = `content-edit.html?id=${uploadId}`;
}

// View Content (from success modal)
function viewContent() {
    const uploads = JSON.parse(localStorage.getItem('contentUploads')) || [];
    if (uploads.length > 0) {
        viewUpload(uploads[0].id);
    }
}

// Modal Functions
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    clearForm();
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
        background: ${type === 'success' ? '#27ae60' : '#e74c3c'};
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
    
    .no-uploads {
        text-align: center;
        padding: 40px;
        color: #7f8c8d;
    }
    
    .no-uploads i {
        font-size: 3rem;
        margin-bottom: 15px;
    }
    
    .file-list {
        text-align: left;
        margin-top: 15px;
    }
    
    .file-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px;
        background: white;
        border-radius: 5px;
        margin-bottom: 5px;
    }
    
    .file-item i {
        color: #3498db;
    }
`;
document.head.appendChild(style);

// Export functions
window.switchTab = switchTab;
window.uploadContent = uploadContent;
window.clearForm = clearForm;
window.viewContent = viewContent;
window.closeModal = closeModal;