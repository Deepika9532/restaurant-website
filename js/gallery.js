// Gallery functionality for homepage
const galleryGrid = document.getElementById('galleryGrid');

if (galleryGrid) {
    // Gallery items data
    const galleryData = [
        {
            name: 'Butter Chicken',
            description: 'Rich, creamy Indian curry with tender chicken',
            color1: '#d2691e',
            color2: '#ff8c00'
        },
        {
            name: 'Bulgogi',
            description: 'Korean marinated grilled beef',
            color1: '#8b4513',
            color2: '#cd853f'
        },
        {
            name: 'Pad Thai',
            description: 'Classic Thai stir-fried noodles',
            color1: '#dc143c',
            color2: '#ff6347'
        },
        {
            name: 'Fish & Chips',
            description: 'British classic with crispy battered fish',
            color1: '#4682b4',
            color2: '#87ceeb'
        }
    ];

    // Enhanced gallery items with hover effects
    galleryData.forEach((item, index) => {
        const galleryItem = galleryGrid.children[index];
        if (galleryItem) {
            const placeholder = galleryItem.querySelector('.gallery-placeholder');
            
            // Set gradient colors
            placeholder.style.background = `linear-gradient(135deg, ${item.color1}, ${item.color2})`;
            
            // Add click event for modal-like effect
            galleryItem.addEventListener('click', () => {
                showGalleryModal(item);
            });
            
            // Add hover tooltip
            galleryItem.setAttribute('title', item.description);
        }
    });

    // Modal functionality
    function showGalleryModal(item) {
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'gallery-modal';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <div class="modal-image" style="background: linear-gradient(135deg, ${item.color1}, ${item.color2})">
                    <h2>${item.name}</h2>
                </div>
                <div class="modal-info">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <a href="menu.html" class="btn btn-primary">View Full Menu</a>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add styles if not already present
        if (!document.getElementById('gallery-modal-styles')) {
            const styles = document.createElement('style');
            styles.id = 'gallery-modal-styles';
            styles.textContent = `
                .gallery-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: 10000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    animation: fadeIn 0.3s;
                }
                
                .modal-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.8);
                }
                
                .modal-content {
                    position: relative;
                    background: white;
                    border-radius: 15px;
                    max-width: 600px;
                    width: 90%;
                    max-height: 80vh;
                    overflow: hidden;
                    animation: slideUp 0.3s;
                }
                
                .modal-close {
                    position: absolute;
                    top: 10px;
                    right: 10px;
                    background: rgba(0, 0, 0, 0.5);
                    color: white;
                    border: none;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    font-size: 1.5rem;
                    cursor: pointer;
                    z-index: 10;
                    transition: background 0.3s;
                }
                
                .modal-close:hover {
                    background: rgba(0, 0, 0, 0.8);
                }
                
                .modal-image {
                    height: 300px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: white;
                }
                
                .modal-image h2 {
                    font-size: 2.5rem;
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
                }
                
                .modal-info {
                    padding: 2rem;
                    text-align: center;
                }
                
                .modal-info h3 {
                    color: #8b0000;
                    margin-bottom: 1rem;
                    font-size: 1.8rem;
                }
                
                .modal-info p {
                    margin-bottom: 1.5rem;
                    font-size: 1.1rem;
                    color: #666;
                }
                
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                
                @keyframes slideUp {
                    from { 
                        transform: translateY(50px);
                        opacity: 0;
                    }
                    to { 
                        transform: translateY(0);
                        opacity: 1;
                    }
                }
            `;
            document.head.appendChild(styles);
        }
        
        // Close modal functionality
        const closeModal = () => {
            modal.style.animation = 'fadeOut 0.3s';
            setTimeout(() => {
                document.body.removeChild(modal);
            }, 300);
        };
        
        modal.querySelector('.modal-close').addEventListener('click', closeModal);
        modal.querySelector('.modal-overlay').addEventListener('click', closeModal);
        
        // Close on Escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    }
}

// Add animation to gallery items on scroll
if (galleryGrid) {
    const items = galleryGrid.querySelectorAll('.gallery-item');
    
    items.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        item.style.transition = `all 0.5s ease ${index * 0.1}s`;
    });
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.gallery-item');
                items.forEach(item => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                });
            }
        });
    }, { threshold: 0.2 });
    
    observer.observe(galleryGrid);
}