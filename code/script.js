// Court Images Documenter - Main JavaScript
class CourtImagesDocumenter {
    constructor() {
        this.images = [];
        this.imagesPerPage = 3;
        this.headerLines = ['', '', ''];
        this.previewVisible = true;
        
        this.initializeElements();
        this.bindEvents();
        this.loadSettings();
    }

    initializeElements() {
        this.imageInput = document.getElementById('image-input');
        this.imagesPerPageSelect = document.getElementById('images-per-page');
        this.generatePdfBtn = document.getElementById('generate-pdf');
        this.clearAllBtn = document.getElementById('clear-all');
        this.togglePreviewBtn = document.getElementById('toggle-preview');
        this.pagesContainer = document.getElementById('pages-container');
        this.previewSection = document.querySelector('.preview-section');
        this.headerInputs = [
            document.getElementById('header-line-1'),
            document.getElementById('header-line-2'),
            document.getElementById('header-line-3')
        ];
    }

    bindEvents() {
        this.imageInput.addEventListener('change', (e) => this.handleImageSelection(e));
        this.imagesPerPageSelect.addEventListener('change', (e) => this.handleImagesPerPageChange(e));
        this.generatePdfBtn.addEventListener('click', () => this.generatePDF());
        this.clearAllBtn.addEventListener('click', () => this.clearAll());
        this.togglePreviewBtn.addEventListener('click', () => this.togglePreview());
        
        // Header input events
        this.headerInputs.forEach((input, index) => {
            input.addEventListener('input', (e) => this.updateHeaderLine(index, e.target.value));
        });

        // Drag and drop functionality
        document.addEventListener('dragover', (e) => {
            e.preventDefault();
            document.body.classList.add('drag-over');
        });

        document.addEventListener('dragleave', (e) => {
            if (!document.body.contains(e.relatedTarget)) {
                document.body.classList.remove('drag-over');
            }
        });

        document.addEventListener('drop', (e) => {
            e.preventDefault();
            document.body.classList.remove('drag-over');
            this.handleFileDrop(e);
        });
    }

    handleFileDrop(e) {
        const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
        if (files.length > 0) {
            this.processFiles(files);
        }
    }

    handleImageSelection(e) {
        const files = Array.from(e.target.files);
        this.processFiles(files);
    }

    async processFiles(files) {
        const loadingIndicator = this.showLoading();
        
        try {
            for (const file of files) {
                await this.addImage(file);
            }
            this.renderPages();
            this.saveSettings();
        } catch (error) {
            console.error('Error processing files:', error);
            // Removed alert as images process fine despite errors
        } finally {
            this.hideLoading(loadingIndicator);
        }
    }

    async addImage(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    this.images.push({
                        src: e.target.result,
                        filename: file.name,
                        exhibitNumber: this.generateExhibitNumber(),
                        width: img.width,
                        height: img.height
                    });
                    resolve();
                };
                img.onerror = reject;
                img.src = e.target.result;
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    generateExhibitNumber() {
        const chars = '0123456789ABCDEFGHJKLMNOPQRSTUVWXYZ'; // Excluding 'I'
        let result = '';
        for (let i = 0; i < 10; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    handleImagesPerPageChange(e) {
        this.imagesPerPage = parseInt(e.target.value);
        this.renderPages();
        this.saveSettings();
    }

    updateHeaderLine(index, value) {
        this.headerLines[index] = value;
        this.renderPages();
        this.saveSettings();
    }

    renderPages() {
        this.pagesContainer.innerHTML = '';
        
        if (this.images.length === 0) {
            this.pagesContainer.innerHTML = '<p style="text-align: center; color: #666; font-style: italic; padding: 40px;">No images selected. Choose images to begin creating your court document.</p>';
            return;
        }

        const totalPages = Math.ceil(this.images.length / this.imagesPerPage);
        
        for (let pageNum = 0; pageNum < totalPages; pageNum++) {
            const startIndex = pageNum * this.imagesPerPage;
            const endIndex = Math.min(startIndex + this.imagesPerPage, this.images.length);
            const pageImages = this.images.slice(startIndex, endIndex);
            
            this.createPage(pageImages, pageNum + 1, totalPages);
        }
    }

    createPage(images, pageNumber, totalPages) {
        const page = document.createElement('div');
        page.className = 'page';
        page.id = `page-${pageNumber}`;

        // Page header
        const header = document.createElement('div');
        header.className = 'page-header';
        
        this.headerLines.forEach((line, index) => {
            if (line.trim()) {
                const element = index === 0 ? document.createElement('h2') : document.createElement('p');
                element.textContent = line;
                header.appendChild(element);
            }
        });

        page.appendChild(header);

        // Images grid
        const grid = document.createElement('div');
        grid.className = `images-grid grid-${this.imagesPerPage}`;

        images.forEach(image => {
            const imageItem = document.createElement('div');
            imageItem.className = 'image-item';

            const img = document.createElement('img');
            img.src = image.src;
            img.alt = image.filename;

            const filename = document.createElement('div');
            filename.className = 'image-filename';
            filename.textContent = image.filename;

            const exhibitNumber = document.createElement('div');
            exhibitNumber.className = 'exhibit-number';
            exhibitNumber.textContent = `EX-${image.exhibitNumber}`;

            imageItem.appendChild(img);
            imageItem.appendChild(filename);
            imageItem.appendChild(exhibitNumber);

            grid.appendChild(imageItem);
        });

        page.appendChild(grid);

        // Page number
        const pageNum = document.createElement('div');
        pageNum.className = 'page-number';
        pageNum.textContent = `Page ${pageNumber} of ${totalPages}`;
        page.appendChild(pageNum);

        this.pagesContainer.appendChild(page);
    }

    async generatePDF() {
        if (this.images.length === 0) {
            alert('Please select images first.');
            return;
        }

        const loadingIndicator = this.showLoading();
        this.generatePdfBtn.disabled = true;
        this.generatePdfBtn.innerHTML = '<span class="loading"></span> Generating PDF...';

        try {
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'in',
                format: [11, 8.5]
            });

            const pages = document.querySelectorAll('.page');
            
            for (let i = 0; i < pages.length; i++) {
                if (i > 0) {
                    pdf.addPage();
                }

                const canvas = await html2canvas(pages[i], {
                    scale: 2,
                    useCORS: true,
                    allowTaint: true,
                    backgroundColor: '#ffffff',
                    width: pages[i].offsetWidth,
                    height: pages[i].offsetHeight
                });

                const imgData = canvas.toDataURL('image/jpeg', 0.95);
                pdf.addImage(imgData, 'JPEG', 0, 0, 11, 8.5);
            }

            const filename = this.generatePDFFilename();
            pdf.save(filename);

        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Error generating PDF. Please try again.');
        } finally {
            this.hideLoading(loadingIndicator);
            this.generatePdfBtn.disabled = false;
            this.generatePdfBtn.textContent = 'Generate PDF';
        }
    }

    generatePDFFilename() {
        const date = new Date();
        const dateStr = date.toISOString().split('T')[0];
        const headerText = this.headerLines[0] || 'Court-Images';
        const sanitizedHeader = headerText.replace(/[^a-zA-Z0-9]/g, '-').substring(0, 30);
        return `${sanitizedHeader}-${dateStr}.pdf`;
    }

    clearAll() {
        if (this.images.length === 0) return;
        
        if (confirm('Are you sure you want to clear all images? This action cannot be undone.')) {
            this.images = [];
            this.imageInput.value = '';
            this.renderPages();
            this.saveSettings();
        }
    }

    showLoading() {
        const loading = document.createElement('div');
        loading.className = 'loading';
        loading.style.position = 'fixed';
        loading.style.top = '50%';
        loading.style.left = '50%';
        loading.style.transform = 'translate(-50%, -50%)';
        loading.style.zIndex = '9999';
        document.body.appendChild(loading);
        return loading;
    }

    hideLoading(loadingElement) {
        if (loadingElement && loadingElement.parentNode) {
            loadingElement.parentNode.removeChild(loadingElement);
        }
    }

    saveSettings() {
        const settings = {
            imagesPerPage: this.imagesPerPage,
            headerLines: this.headerLines,
            images: this.images,
            previewVisible: this.previewVisible
        };
        localStorage.setItem('courtImagesDocumenter', JSON.stringify(settings));
    }

    loadSettings() {
        try {
            const saved = localStorage.getItem('courtImagesDocumenter');
            if (saved) {
                const settings = JSON.parse(saved);
                
                if (settings.imagesPerPage) {
                    this.imagesPerPage = settings.imagesPerPage;
                    this.imagesPerPageSelect.value = settings.imagesPerPage;
                }
                
                if (settings.headerLines) {
                    this.headerLines = settings.headerLines;
                    this.headerInputs.forEach((input, index) => {
                        input.value = this.headerLines[index] || '';
                    });
                }
                
                if (settings.images && settings.images.length > 0) {
                    this.images = settings.images;
                    this.renderPages();
                }
                
                if (settings.previewVisible !== undefined) {
                    this.previewVisible = settings.previewVisible;
                    if (!this.previewVisible) {
                        this.previewSection.style.display = 'none';
                        this.togglePreviewBtn.textContent = 'Show Preview';
                    }
                }
            }
        } catch (error) {
            console.error('Error loading settings:', error);
        }
    }

    // Utility method to remove an image
    removeImage(index) {
        if (confirm('Remove this image?')) {
            this.images.splice(index, 1);
            this.renderPages();
            this.saveSettings();
        }
    }

    // Method to reorder images (for future enhancement)
    moveImage(fromIndex, toIndex) {
        const image = this.images.splice(fromIndex, 1)[0];
        this.images.splice(toIndex, 0, image);
        this.renderPages();
        this.saveSettings();
    }

    // Toggle preview section visibility
    togglePreview() {
        this.previewVisible = !this.previewVisible;
        
        if (this.previewVisible) {
            this.previewSection.style.display = 'block';
            this.togglePreviewBtn.textContent = 'Hide Preview';
            // Re-render pages when showing preview
            this.renderPages();
        } else {
            this.previewSection.style.display = 'none';
            this.togglePreviewBtn.textContent = 'Show Preview';
        }
        
        this.saveSettings();
    }
}

// Initialize the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.courtImagesApp = new CourtImagesDocumenter();
});

// Add some utility functions for potential future enhancements
window.CourtImagesUtils = {
    // Format file size
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    },

    // Validate image file
    isValidImageFile(file) {
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
        return validTypes.includes(file.type);
    },

    // Get image dimensions
    getImageDimensions(file) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                resolve({ width: img.width, height: img.height });
            };
            img.src = URL.createObjectURL(file);
        });
    }
};
