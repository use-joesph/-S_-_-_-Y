
    
        // Available sizes
        const availableSizes = [
            "4x7", "5x7", "8x12", "10x16", "16x20", "20x24", "24x28"
        ];

        // Categories with details
        const categories = {
            all: { 
                name: "All Frames", 
                icon: "fas fa-th", 
                desc: "Browse all our frame collections",
                products: []
            },
            pvc: { 
                name: "PVC Frames", 
                icon: "fas fa-layer-group", 
                desc: "Lightweight and durable PVC frames perfect for photos, certificates, and artwork. Our PVC frames are moisture-resistant and maintain their shape over time.",
                products: [
                    { name: "Classic PVC Frame", size: "8x12", price: "₦3,000 - ₦3,500", icon: "fas fa-layer-group" },
                    { name: "Premium PVC Frame", size: "16x20", price: "₦12,000 - ₦13,000", icon: "fas fa-layer-group" }
                ],
                options: [
                    { size: "8x12", color: "White", price: "₦3,000" },
                    { size: "8x12", color: "Black", price: "₦3,500" },
                    { size: "10x12", color: "White", price: "₦3,500" },
                    { size: "10x12", color: "Black", price: "₦4,000" },
                    { size: "12x18", color: "White", price: "₦6,000" },
                    { size: "12x18", color: "Black", price: "₦7,000" },
                    { size: "16x24", color: "White", price: "₦12,000" },
                    { size: "16x24", color: "Black", price: "₦13,000" },
                    { size: "24x36", color: "White", price: "₦25,000" },
                    { size: "24x36", color: "Black", price: "₦28,000" }
                ]
            },
            wooden: { 
                name: "Wooden Frames", 
                icon: "fas fa-tree", 
                desc: "Classic wooden frames with elegant finishes. Available with or without acrylic protection to suit your preference and budget.",
                products: [
                    { name: "Oak Wood Frame", size: "8x12", price: "From ₦6,000", icon: "fas fa-tree" },
                    { name: "Walnut Finish Frame", size: "16x24", price: "From ₦15,000", icon: "fas fa-tree" }
                ],
                options: [
                    { size: "8x12", type: "Without Acrylic", price: "₦6,000" },
                    { size: "8x12", type: "With Acrylic", price: "₦9,000" },
                    { size: "12x16", type: "Without Acrylic", price: "₦10,000" },
                    { size: "12x16", type: "With Acrylic", price: "₦14,000" },
                    { size: "12x18", type: "Without Acrylic", price: "₦11,000" },
                    { size: "12x18", type: "With Acrylic", price: "₦15,000" },
                    { size: "16x24", type: "Without Acrylic", price: "₦15,000" },
                    { size: "16x24", type: "With Acrylic", price: "₦20,000" },
                    { size: "24x36", type: "Without Acrylic", price: "₦35,000" },
                    { size: "24x36", type: "With Acrylic", price: "₦45,000" }
                ]
            },
            acrylic: { 
                name: "Acrylic Frames", 
                icon: "fas fa-gem", 
                desc: "Modern acrylic frames with crystal-clear clarity. These contemporary frames provide excellent protection and a sleek, minimalist look.",
                products: [
                    { name: "Clear Acrylic Frame", size: "8x12", price: "₦22,000", icon: "fas fa-gem" },
                    { name: "Premium Acrylic Frame", size: "20x24", price: "₦59,000", icon: "fas fa-gem" }
                ],
                options: [
                    { size: "4x7", type: "Standard", price: "₦12,000" },
                    { size: "5x7", type: "Standard", price: "₦14,000" },
                    { size: "8x12", type: "Standard", price: "₦22,000" },
                    { size: "10x16", type: "Standard", price: "₦29,000" },
                    { size: "16x20", type: "Standard", price: "₦42,000" },
                    { size: "20x24", type: "Standard", price: "₦59,000" },
                    { size: "24x28", type: "Premium", price: "₦79,000" }
                ]
            },
            borderless: { 
                name: "Borderless Frames", 
                icon: "fas fa-square-full", 
                desc: "Minimalist borderless frames for a clean, modern look. These frames focus attention on your artwork or photograph without distracting borders.",
                products: [
                    { name: "Modern Borderless Frame", size: "10x16", price: "₦27,000", icon: "fas fa-square-full" },
                    { name: "Gallery Borderless Frame", size: "16x20", price: "₦37,000", icon: "fas fa-square-full" }
                ],
                options: [
                    { size: "4x7", type: "Standard", price: "₦11,000" },
                    { size: "5x7", type: "Standard", price: "₦13,000" },
                    { size: "8x12", type: "Standard", price: "₦17,000" },
                    { size: "10x16", type: "Standard", price: "₦27,000" },
                    { size: "16x20", type: "Standard", price: "₦37,000" },
                    { size: "20x24", type: "Standard", price: "₦47,000" },
                    { size: "24x28", type: "Premium", price: "₦62,000" }
                ]
            },
            "wooden-acrylic": { 
                name: "Wooden with Acrylic", 
                icon: "fas fa-blender-phone", 
                desc: "Combination frames featuring wooden borders with acrylic front protection. The perfect blend of classic style and modern protection.",
                products: [
                    { name: "Wood/Acrylic Combo", size: "16x20", price: "₦44,000", icon: "fas fa-blender-phone" },
                    { name: "Premium Wood/Acrylic", size: "20x24", price: "₦64,000", icon: "fas fa-blender-phone" }
                ],
                options: [
                    { size: "4x7", type: "Standard", price: "₦18,000" },
                    { size: "5x7", type: "Standard", price: "₦21,000" },
                    { size: "8x12", type: "Standard", price: "₦29,000" },
                    { size: "10x16", type: "Standard", price: "₦34,000" },
                    { size: "16x20", type: "Standard", price: "₦44,000" },
                    { size: "20x24", type: "Premium", price: "₦64,000" },
                    { size: "24x28", type: "Premium", price: "₦84,000" }
                ]
            },
            "pvc-acrylic": { 
                name: "PVC with Acrylic", 
                icon: "fas fa-object-group", 
                desc: "Affordable PVC frames with acrylic front protection. Durable and lightweight with the added benefit of acrylic protection.",
                products: [
                    { name: "PVC/Acrylic Frame", size: "8x12", price: "₦18,000", icon: "fas fa-object-group" },
                    { name: "Professional PVC/Acrylic", size: "16x20", price: "₦32,000", icon: "fas fa-object-group" }
                ],
                options: [
                    { size: "4x7", type: "Standard", price: "₦10,000" },
                    { size: "5x7", type: "Standard", price: "₦12,000" },
                    { size: "8x12", type: "Standard", price: "₦18,000" },
                    { size: "10x16", type: "Standard", price: "₦24,000" },
                    { size: "16x20", type: "Standard", price: "₦32,000" },
                    { size: "20x24", type: "Standard", price: "₦42,000" },
                    { size: "24x28", type: "Premium", price: "₦54,000" }
                ]
            },
            collages: { 
                name: "Wall Collages", 
                icon: "fas fa-th-large", 
                desc: "Multi-frame wall collage sets perfect for creating gallery walls. These sets come with multiple frames of various sizes for creative displays.",
                products: [
                    { name: "3-Piece Collage Set", size: "Mixed Sizes", price: "₦69,000", icon: "fas fa-th-large" },
                    { name: "5-Piece Gallery Set", size: "Mixed Sizes", price: "₦99,000", icon: "fas fa-th-large" }
                ],
                options: [
                    { size: "Small Set (3 frames)", type: "Mixed Sizes", price: "₦69,000" },
                    { size: "Medium Set (5 frames)", type: "Mixed Sizes", price: "₦99,000" },
                    { size: "Large Set (7 frames)", type: "Mixed Sizes", price: "₦129,000" },
                    { size: "Premium Set (9 frames)", type: "Mixed Sizes", price: "₦159,000" }
                ]
            }
        };

        // Current selected category and size
        let currentCategory = 'all';
        let selectedSize = null;
        let currentExpandedCategory = null;

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            // Render size cards
            renderSizeCards();
            
            // Setup category filter
            setupCategoryFilter();
            
            // Setup custom size button
            setupCustomSizeButton();
            
            // Show initial category details for "All Frames"
            showCategoryDetails('all');
        });

        // Render size cards
        function renderSizeCards() {
            const sizeGrid = document.querySelector('.size-grid');
            sizeGrid.innerHTML = '';
            
            availableSizes.forEach(size => {
                const sizeCard = document.createElement('div');
                sizeCard.className = 'size-card';
                if (size === selectedSize) {
                    sizeCard.classList.add('selected');
                }
                
                sizeCard.innerHTML = `
                    <div class="size-dimensions">${size}"</div>
                    <div class="size-label">Inches</div>
                `;
                
                sizeCard.addEventListener('click', () => {
                    // Remove selected class from all cards
                    document.querySelectorAll('.size-card').forEach(card => {
                        card.classList.remove('selected');
                    });
                    
                    // Add selected class to clicked card
                    sizeCard.classList.add('selected');
                    selectedSize = size;
                    
                    // Show a notification about the selection
                    showSelectionNotification(size);
                });
                
                sizeGrid.appendChild(sizeCard);
            });
        }

        // Setup category filter
        function setupCategoryFilter() {
            const categoryItems = document.querySelectorAll('.category-item');
            
            categoryItems.forEach(item => {
                item.addEventListener('click', function() {
                    const category = this.getAttribute('data-category');
                    
                    // Remove active class from all items
                    categoryItems.forEach(el => el.classList.remove('active'));
                    
                    // Add active class to clicked item
                    this.classList.add('active');
                    
                    // Update current category
                    currentCategory = category;
                    
                    // Update products section title
                    updateProductsSection();
                    
                    // Show category details if this category was clicked again
                    if (currentExpandedCategory === category) {
                        // If already expanded, collapse it
                        hideCategoryDetails();
                        currentExpandedCategory = null;
                    } else {
                        // Otherwise, show the details
                        showCategoryDetails(category);
                        currentExpandedCategory = category;
                    }
                });
            });
        }

        // Update products section based on selected category
        function updateProductsSection() {
            const sectionTitle = document.querySelector('.section-title');
            const category = categories[currentCategory];
            
            sectionTitle.innerHTML = `<i class="${category.icon}"></i> ${category.name}`;
            
            // Update description based on category
            const sizeSubtitle = document.querySelector('.size-subtitle');
            sizeSubtitle.textContent = `${category.desc}. Available in the following standard sizes:`;
        }

        // Show category details with frame options table
        function showCategoryDetails(categoryId) {
            const categoryDetails = document.getElementById('categoryDetails');
            const category = categories[categoryId];
            
            if (categoryId === 'all') {
                // For "All Frames", show a grid of all categories
                let allProductsHTML = `
                    <h3 style="color: var(--primary-color); margin-bottom: 20px; font-size: 22px;">
                        <i class="fas fa-th"></i> Browse All Frame Categories
                    </h3>
                    <div class="category-description">
                        <p>Explore our complete collection of frames. Each category offers unique features and styles to suit your needs.</p>
                    </div>
                    <div class="category-images">
                `;
                
                // Show first product from each category
                Object.keys(categories).forEach(key => {
                    if (key !== 'all' && categories[key].products.length > 0) {
                        const product = categories[key].products[0];
                        allProductsHTML += `
                            <div class="category-image-card" data-category="${key}">
                                <div class="image-placeholder">
                                    <i class="${categories[key].icon}"></i>
                                </div>
                                <div class="image-info">
                                    <h4>${categories[key].name}</h4>
                                    <p>Starting from ${product.price}</p>
                                    <button class="view-options-btn" data-category="${key}">View Frame Options</button>
                                </div>
                            </div>
                        `;
                    }
                });
                
                allProductsHTML += `</div>`;
                categoryDetails.innerHTML = allProductsHTML;
                
                // Add click event to View Options buttons
                const viewOptionsBtns = document.querySelectorAll('.view-options-btn');
                viewOptionsBtns.forEach(btn => {
                    btn.addEventListener('click', function(e) {
                        e.stopPropagation(); // Prevent card click from firing
                        const categoryKey = this.getAttribute('data-category');
                        navigateToCategory(categoryKey);
                    });
                });
                
                // Add click event to entire card
                const categoryCards = document.querySelectorAll('.category-image-card[data-category]');
                categoryCards.forEach(card => {
                    card.addEventListener('click', function() {
                        const categoryKey = this.getAttribute('data-category');
                        navigateToCategory(categoryKey);
                    });
                });
            } else {
                // For specific categories, show their products with frame options table
                let categoryHTML = `
                    <h3 style="color: var(--primary-color); margin-bottom: 20px; font-size: 22px;">
                        <i class="${category.icon}"></i> ${category.name}
                    </h3>
                    <div class="category-description">
                        <p>${category.desc}</p>
                    </div>
                `;
                
                // Add frame options table if options exist
                if (category.options && category.options.length > 0) {
                    categoryHTML += `
                        <div class="frame-options">
                            <div class="options-header">
                                Available Frame Options & Prices
                            </div>
                            <table class="options-table">
                                <thead>
                                    <tr>
                                        <th class="size-column">Size</th>
                                        <th class="option-column">Options</th>
                                        <th class="price-column">Price</th>
                                    </tr>
                                </thead>
                                <tbody>
                    `;
                    
                    // Add options rows
                    category.options.forEach(option => {
                        let optionCell = '';
                        
                        if (categoryId === 'pvc') {
                            // For PVC frames, show color options with indicators
                            const colorClass = option.color === 'White' ? 'white-indicator' : 'black-indicator';
                            optionCell = `
                                <span class="color-indicator ${colorClass}"></span>
                                ${option.color}
                            `;
                        } else {
                            // For other categories, show type
                            optionCell = option.type;
                        }
                        
                        categoryHTML += `
                            <tr>
                                <td class="size-column">${option.size}</td>
                                <td class="option-column">${optionCell}</td>
                                <td class="price-column">${option.price}</td>
                            </tr>
                        `;
                    });
                    
                    categoryHTML += `
                                </tbody>
                            </table>
                        </div>
                    `;
                }
                
                // Add product images section
                categoryHTML += `
                    <div class="category-images">
                `;
                
                // Add product cards
                category.products.forEach(product => {
                    categoryHTML += `
                        <div class="category-image-card">
                            <div class="image-placeholder">
                                <i class="${product.icon}"></i>
                            </div>
                            <div class="image-info">
                                <h4>${product.name}</h4>
                                <p>Size: ${product.size}</p>
                                <span class="price-tag">${product.price}</span>
                            </div>
                        </div>
                    `;
                });
                
                categoryHTML += `</div>`;
                categoryDetails.innerHTML = categoryHTML;
            }
            
            // Show the details section
            categoryDetails.classList.add('active');
        }

        // Navigate to specific category
        function navigateToCategory(categoryKey) {
            // Update sidebar active state
            const categoryItems = document.querySelectorAll('.category-item');
            categoryItems.forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('data-category') === categoryKey) {
                    item.classList.add('active');
                }
            });
            
            // Update current category
            currentCategory = categoryKey;
            currentExpandedCategory = categoryKey;
            
            // Update products section title
            updateProductsSection();
            
            // Show the category details
            showCategoryDetails(categoryKey);
            
            // Scroll to the category details section smoothly
            const categoryDetails = document.getElementById('categoryDetails');
            setTimeout(() => {
                categoryDetails.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
            }, 100);
        }

        // Hide category details
        function hideCategoryDetails() {
            const categoryDetails = document.getElementById('categoryDetails');
            categoryDetails.classList.remove('active');
            categoryDetails.innerHTML = '';
        }

        // Setup custom size button
        function setupCustomSizeButton() {
            const customSizeBtn = document.getElementById('customSizeBtn');
            
            customSizeBtn.addEventListener('click', function() {
                // Construct WhatsApp message
                let message = "Hello! I'm interested in a custom frame size. ";
                
                if (selectedSize) {
                    message += `I was looking at your ${selectedSize}" size, but I need a different size. `;
                }
                
                if (currentCategory !== 'all') {
                    message += `I'm interested in ${categories[currentCategory].name}. `;
                }
                
                message += "Please let me know what sizes you can make for me.";
                
                // Encode message for URL
                const encodedMessage = encodeURIComponent(message);
                
                // Open WhatsApp (replace phone number with actual number)
                window.open(`https://wa.me/+2347073306539?text=${encodedMessage}`, '_blank');
            });
        }

        // Show selection notification
        function showSelectionNotification(size) {
            // Create notification element
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                background-color: var(--primary-color);
                color: white;
                padding: 15px 20px;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 1000;
                display: flex;
                align-items: center;
                animation: slideIn 0.3s ease;
            `;
            
            notification.innerHTML = `
                <i class="fas fa-check-circle" style="margin-right: 10px; font-size: 20px;"></i>
                <div>
                    <div style="font-weight: 600;">Size Selected</div>
                    <div>${size}" frame selected. Now choose your frame category.</div>
                </div>
            `;
            
            document.body.appendChild(notification);
            
            // Remove notification after 3 seconds
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
            
            // Add keyframe animations
            if (!document.querySelector('#notification-styles')) {
                const style = document.createElement('style');
                style.id = 'notification-styles';
                style.textContent = `
                    @keyframes slideIn {
                        from { transform: translateX(100%); opacity: 0; }
                        to { transform: translateX(0); opacity: 1; }
                    }
                    @keyframes slideOut {
                        from { transform: translateX(0); opacity: 1; }
                        to { transform: translateX(100%); opacity: 0; }
                    }
                `;
                document.head.appendChild(style);
            }
        }
    