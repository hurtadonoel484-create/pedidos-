// ==========================================
// GLOBAL STATE
// ==========================================

// Application state
const appState = {
    products: [],
    categories: [],
    cart: [],
    currentCategory: null,
    searchQuery: '',
    isLoading: false,
    selectedPaymentMethod: 'whatsapp',
    currentUser: null,
    isAuthenticated: false
};

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Scroll to section
function scrollToSection(selector) {
    const element = document.querySelector(selector);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Get discounted price
function getDiscountedPrice(price, discount) {
    return price - (price * discount / 100);
}

// Format price
function formatPrice(price) {
    return 'Bs ' + price.toFixed(2);
}

// Parse images from array
function parseImages(images) {
    if (Array.isArray(images)) {
        return images;
    }
    try {
        return JSON.parse(images || '[]');
    } catch {
        return [];
    }
}

// Get stock class
function getStockClass(stock) {
    if (stock > 10) return 'stock-high';
    if (stock > 0) return 'stock-medium';
    return 'stock-low';
}

// Get stock text
function getStockText(stock) {
    if (stock > 0) return `Stock: ${stock}`;
    return 'Agotado';
}

// Show notification
function showNotification(title, text, icon = 'success', timer = 2000) {
    Swal.fire({
        title,
        text,
        icon,
        timer,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
    });
}

// ==========================================
// AUTHENTICATION FUNCTIONS
// ==========================================

// Check if user is authenticated
function checkAuthentication() {
    try {
        const user = localStorage.getItem('pedidos-express-user');
        if (user) {
            appState.currentUser = JSON.parse(user);
            appState.isAuthenticated = true;
            updateUserInterface();
            return true;
        }
    } catch (error) {
        console.error('Error checking authentication:', error);
    }
    
    // Redirect to auth page if not authenticated
    window.location.href = 'auth.html';
    return false;
}

// Logout user
function logoutUser() {
    localStorage.removeItem('pedidos-express-user');
    appState.currentUser = null;
    appState.isAuthenticated = false;
    window.location.href = 'auth.html';
}

// Update user interface
function updateUserInterface() {
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');
    
    if (userName && userEmail && appState.currentUser) {
        userName.textContent = appState.currentUser.name;
        userEmail.textContent = appState.currentUser.email;
    }
}

// ==========================================
// LOCAL STORAGE FUNCTIONS
// ==========================================

function saveCart() {
    localStorage.setItem('pedidos-express-cart', JSON.stringify(appState.cart));
}

function loadCart() {
    try {
        const cart = localStorage.getItem('pedidos-express-cart');
        appState.cart = cart ? JSON.parse(cart) : [];
    } catch {
        appState.cart = [];
    }
}

// ==========================================
// CART FUNCTIONS
// ==========================================

function addToCart(product, quantity = 1) {
    const existingItem = appState.cart.find(item => item.id === product.id);
    
    if (existingItem) {
        const newQuantity = existingItem.quantity + quantity;
        if (newQuantity <= product.stock) {
            existingItem.quantity = newQuantity;
            showNotification('¡Cantidad actualizada!', `${product.name}: ${existingItem.quantity} unidades en el carrito`, 'success');
        } else {
            showNotification('Stock insuficiente', `Solo hay ${product.stock} unidades disponibles. Ya tienes ${existingItem.quantity} en el carrito.`, 'warning');
            return;
        }
    } else {
        if (quantity <= product.stock) {
            const images = parseImages(product.images);
            appState.cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity,
                image: images[0] || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=500&h=400&fit=crop&q=80',
                stock: product.stock
            });
            showNotification('¡Producto agregado!', `${product.name} (${quantity} unidad${quantity > 1 ? 'es' : ''}) se agregó al carrito`, 'success');
        } else {
            showNotification('Stock insuficiente', `Solo hay ${product.stock} unidades disponibles`, 'warning');
            return;
        }
    }
    
    saveCart();
    updateCartCount();
}

function removeFromCart(productId) {
    appState.cart = appState.cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCartItems();
}

function updateCartQuantity(productId, quantity) {
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = appState.cart.find(item => item.id === productId);
    if (item && quantity <= item.stock) {
        item.quantity = quantity;
        saveCart();
        updateCartCount();
        renderCartItems();
    }
}

function clearCart() {
    appState.cart = [];
    saveCart();
    updateCartCount();
    renderCartItems();
}

function getCartTotal() {
    return appState.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getCartItemCount() {
    return appState.cart.reduce((total, item) => total + item.quantity, 0);
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const count = getCartItemCount();
    
    if (count > 0) {
        cartCount.textContent = count;
        cartCount.classList.remove('hidden');
    } else {
        cartCount.classList.add('hidden');
    }
}

// ==========================================
// FILTER FUNCTIONS
// ==========================================

function getFilteredProducts() {
    let filtered = appState.products;
    
    if (appState.currentCategory) {
        filtered = filtered.filter(product => product.category_id === appState.currentCategory);
    }
    
    if (appState.searchQuery) {
        const query = appState.searchQuery.toLowerCase();
        filtered = filtered.filter(product =>
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query)
        );
    }
    
    return filtered;
}

// ==========================================
// RENDER FUNCTIONS
// ==========================================

function renderCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    const allCategoriesBtn = document.getElementById('allCategoriesBtn');
    
    if (!categoriesGrid) return;

    const colors = [
        'category-electrodomesticos',
        'category-ropa',
        'category-viveres',
        'category-limpieza'
    ];

    categoriesGrid.innerHTML = appState.categories.map((category, index) => {
        const colorClass = colors[index % colors.length];
        const isActive = appState.currentCategory === category.id;
        const iconClass = category.icon_class || 'fas fa-shopping-basket';

        return `
            <div class="category-card ${colorClass} ${isActive ? 'active' : ''}" 
                 onclick="selectCategory(${category.id})" 
                 data-category="${category.id}">
                <div class="category-bg">
                    <div class="category-circle category-circle-1"></div>
                    <div class="category-circle category-circle-2"></div>
                </div>

                <div class="category-content">
                    <div class="category-icon">
                        <i class="${iconClass}"></i>
                    </div>
                    
                    <h3 class="category-name">${category.name}</h3>
                    <p class="category-description">${category.description}</p>

                    ${isActive ? '<div class="category-indicator"></div>' : ''}
                </div>

                <div class="category-overlay"></div>
            </div>

            <div class="category-label">
                <div class="category-status ${isActive ? 'active' : 'inactive'}">
                    ${isActive ? '✓ Seleccionado' : 'Ver productos'}
                </div>
            </div>
        `;
    }).join('');

    // Update all categories button
    if (allCategoriesBtn) {
        allCategoriesBtn.className = `btn ${appState.currentCategory === null ? 'btn-primary active' : 'btn-outline'}`;
        allCategoriesBtn.textContent = appState.currentCategory === null 
            ? '✓ Viendo todas las categorías' 
            : 'Ver todas las categorías';
    }
}

function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const productsDescription = document.getElementById('productsDescription');
    const productsCount = document.getElementById('productsCount');
    const noProducts = document.getElementById('noProducts');
    const loadingProducts = document.getElementById('loadingProducts');
    
    if (!productsGrid) return;

    if (appState.isLoading) {
        productsGrid.classList.add('hidden');
        noProducts.classList.add('hidden');
        loadingProducts.classList.remove('hidden');
        
        // Render loading skeletons
        const loadingGrid = loadingProducts.querySelector('.loading-grid');
        loadingGrid.innerHTML = Array(8).fill().map(() => `
            <div class="loading-card">
                <div class="loading-image"></div>
                <div class="loading-content">
                    <div class="loading-line"></div>
                    <div class="loading-line short"></div>
                </div>
            </div>
        `).join('');
        return;
    }

    loadingProducts.classList.add('hidden');

    const filteredProducts = getFilteredProducts();

    // Update description and count
    if (productsDescription) {
        if (appState.currentCategory) {
            const category = appState.categories.find(c => c.id === appState.currentCategory);
            productsDescription.textContent = `Productos de la categoría: ${category?.name || ''}`;
        } else if (appState.searchQuery) {
            productsDescription.textContent = `Resultados de búsqueda: "${appState.searchQuery}"`;
        } else {
            productsDescription.textContent = 'Descubre nuestra amplia selección de productos para el hogar';
        }
    }

    if (productsCount) {
        if (filteredProducts.length > 0) {
            productsCount.textContent = `${filteredProducts.length} producto${filteredProducts.length !== 1 ? 's' : ''} encontrado${filteredProducts.length !== 1 ? 's' : ''}`;
            productsCount.classList.remove('hidden');
        } else {
            productsCount.classList.add('hidden');
        }
    }

    if (filteredProducts.length === 0) {
        productsGrid.classList.add('hidden');
        noProducts.classList.remove('hidden');
        return;
    }

    noProducts.classList.add('hidden');
    productsGrid.classList.remove('hidden');

    productsGrid.innerHTML = filteredProducts.map((product, index) => {
        const images = parseImages(product.images);
        const discountedPrice = getDiscountedPrice(product.price, product.discount_percentage);
        const mainImage = images[0] || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400';

        return `
            <div class="product-card" style="animation-delay: ${index * 0.1}s">
                <div class="product-image-container">
                    <img src="${mainImage}" alt="${product.name}" class="product-image">
                    
                    <div class="product-badges">
                        ${product.is_featured ? '<span class="product-badge badge-featured">⭐ Destacado</span>' : ''}
                        ${product.discount_percentage > 0 ? `<span class="product-badge badge-discount">-${product.discount_percentage}% OFF</span>` : ''}
                        <span class="product-badge badge-brand">🔍 TAUR</span>
                    </div>

                    <div class="product-actions">
                        <button class="product-action-btn" onclick="toggleFavorite(${product.id})">
                            <i class="fas fa-heart"></i>
                        </button>
                        <button class="product-action-btn">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>

                    <div class="product-stock">
                        <span class="${getStockClass(product.stock)}">${getStockText(product.stock)}</span>
                    </div>
                </div>

                <div class="product-content">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>

                    <div class="product-rating">
                        <div class="rating-stars">
                            ${Array(5).fill().map((_, i) => `<i class="fas fa-star star ${i < Math.floor(product.rating || 4.5) ? 'filled' : ''}"></i>`).join('')}
                        </div>
                        <span class="rating-text">${product.rating || 4.5} (${product.reviews || 0})</span>
                    </div>

                    <div class="product-price-section">
                        <div class="product-price">
                            ${product.discount_percentage > 0 ? `
                                <span class="price-current">${formatPrice(discountedPrice)}</span>
                                <span class="price-original">${formatPrice(product.price)}</span>
                            ` : `
                                <span class="price-current">${formatPrice(product.price)}</span>
                            `}
                        </div>
                    </div>

                    <div class="product-actions-section">
                        <div class="quantity-selector">
                            <button class="quantity-btn" onclick="decreaseQuantity(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="quantity-display" id="qty-${product.id}">1</span>
                            <button class="quantity-btn" onclick="increaseQuantity(${product.id}, ${product.stock})" ${product.stock === 0 ? 'disabled' : ''}>
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        <button class="add-to-cart-btn" 
                                onclick="handleAddToCartWithQuantity(${product.id})" 
                                ${product.stock === 0 ? 'disabled' : ''}>
                            <i class="fas fa-shopping-cart"></i>
                            ${product.stock > 0 ? 'Agregar al Carrito' : 'Agotado'}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderOffers() {
    const offersGrid = document.getElementById('offersGrid');
    if (!offersGrid) return;

    offersGrid.innerHTML = specialOffers.map((offer, index) => `
        <div class="offer-card" onclick="showOfferDetails(${offer.id})" style="animation-delay: ${index * 0.2}s">
            <img src="${offer.image}" alt="${offer.title}" class="offer-image">
            
            <div class="offer-overlay"></div>
            
            <div class="offer-discount-badge">${offer.discount} OFF</div>
            
            <div class="offer-time-badge">
                <i class="fas fa-clock"></i>
                ${offer.timeLeft}
            </div>

            <div class="offer-content">
                <div class="offer-title">
                    <i class="${offer.icon}"></i>
                    ${offer.title}
                </div>
                
                <p class="offer-description">${offer.description}</p>

                <div class="offer-products">
                    ${offer.products.slice(0, 2).map(product => `
                        <span class="offer-product-tag">${product}</span>
                    `).join('')}
                    ${offer.products.length > 2 ? `<span class="offer-product-tag">+${offer.products.length - 2} más</span>` : ''}
                </div>

                <button class="offer-cta">Ver Oferta Completa</button>
            </div>

            <div class="offer-hover-overlay"></div>
        </div>
    `).join('');
}

function renderCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotalAmount = document.getElementById('cartTotalAmount');

    if (!cartItems) return;

    if (appState.cart.length === 0) {
        cartItems.classList.add('hidden');
        cartFooter.classList.add('hidden');
        cartEmpty.classList.remove('hidden');
        return;
    }

    cartEmpty.classList.add('hidden');
    cartItems.classList.remove('hidden');
    cartFooter.classList.remove('hidden');

    cartItems.innerHTML = appState.cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image-container">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-badge">🔍 TAUR</div>
            </div>
            <div class="cart-item-info">
                <h4 class="cart-item-name">${item.name}</h4>
                <p class="cart-item-price">${formatPrice(item.price)} c/u</p>
                <div class="cart-item-stock-info">
                    <span class="stock-indicator ${item.stock > 10 ? 'stock-high' : item.stock > 0 ? 'stock-medium' : 'stock-low'}">
                        ${item.stock > 0 ? `Stock: ${item.stock}` : 'Agotado'}
                    </span>
                </div>
                <div class="cart-item-actions">
                    <button class="btn-quick-add" onclick="quickAddToCart(${item.id})" ${item.stock === 0 ? 'disabled' : ''}>
                        <i class="fas fa-plus"></i> Agregar más
                    </button>
                </div>
            </div>
            <div class="cart-item-quantity">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn" 
                            onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})"
                            ${item.quantity >= item.stock ? 'disabled' : ''}>
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <div class="quantity-input-section">
                    <input type="number" 
                           class="quantity-input" 
                           value="${item.quantity}" 
                           min="1" 
                           max="${item.stock}"
                           onchange="setCartQuantity(${item.id}, this.value)"
                           ${item.stock === 0 ? 'disabled' : ''}>
                    <button class="btn-update-qty" onclick="updateQuantityFromInput(${item.id})" ${item.stock === 0 ? 'disabled' : ''}>
                        <i class="fas fa-check"></i>
                    </button>
                </div>
            </div>
            <div class="cart-item-total">
                <div class="total-info">
                    <p class="cart-item-total-price">${formatPrice(item.price * item.quantity)}</p>
                    <p class="cart-item-savings">${item.quantity > 1 ? `Ahorras: ${formatPrice(item.price * (item.quantity - 1))}` : ''}</p>
                </div>
                <div class="cart-item-actions-total">
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Eliminar producto">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                    <button class="cart-item-favorite" onclick="toggleFavorite(${item.id})" title="Agregar a favoritos">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    if (cartTotalAmount) {
        cartTotalAmount.textContent = formatPrice(getCartTotal());
    }
}

function renderCheckoutItems() {
    const checkoutItems = document.getElementById('checkoutItems');
    const checkoutTotalAmount = document.getElementById('checkoutTotalAmount');
    const checkoutSubtotal = document.getElementById('checkoutSubtotal');
    const checkoutItemsCount = document.getElementById('checkoutItemsCount');

    if (!checkoutItems) return;

    const totalItems = appState.cart.reduce((total, item) => total + item.quantity, 0);
    const subtotal = getCartTotal();

    checkoutItems.innerHTML = appState.cart.map(item => `
        <div class="checkout-item">
            <div class="checkout-item-image">
                <img src="${item.image}" alt="${item.name}">
                <div class="checkout-item-badge">🔍 TAUR</div>
            </div>
            <div class="checkout-item-details">
                <h4 class="checkout-item-name">${item.name}</h4>
                <div class="checkout-item-info">
                    <span class="checkout-item-price">${formatPrice(item.price)} c/u</span>
                    <span class="checkout-item-quantity">Cantidad: ${item.quantity}</span>
                    <span class="checkout-item-stock">Stock disponible: ${item.stock}</span>
                </div>
            </div>
            <div class="checkout-item-total">
                <span class="checkout-item-total-price">${formatPrice(item.price * item.quantity)}</span>
                ${item.quantity > 1 ? `<span class="checkout-item-savings">Ahorras: ${formatPrice(item.price * (item.quantity - 1))}</span>` : ''}
            </div>
        </div>
    `).join('');

    if (checkoutTotalAmount) {
        checkoutTotalAmount.textContent = formatPrice(subtotal);
    }
    
    if (checkoutSubtotal) {
        checkoutSubtotal.textContent = formatPrice(subtotal);
    }
    
    if (checkoutItemsCount) {
        checkoutItemsCount.textContent = `${totalItems} producto${totalItems !== 1 ? 's' : ''}`;
    }
}

// ==========================================
// SEARCH FUNCTIONS
// ==========================================

function performSearch(query) {
    if (query.length < 2) {
        document.getElementById('searchResults').classList.add('hidden');
        document.getElementById('searchEmpty').classList.remove('hidden');
        document.getElementById('searchNoResults').classList.add('hidden');
        return;
    }

    const results = appState.products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);

    const searchResults = document.getElementById('searchResults');
    const searchEmpty = document.getElementById('searchEmpty');
    const searchNoResults = document.getElementById('searchNoResults');

    searchEmpty.classList.add('hidden');

    if (results.length === 0) {
        searchResults.classList.add('hidden');
        searchNoResults.classList.remove('hidden');
        return;
    }

    searchNoResults.classList.add('hidden');
    searchResults.classList.remove('hidden');

    searchResults.innerHTML = results.map(product => {
        const images = parseImages(product.images);
        return `
            <div class="search-result" onclick="selectSearchResult('${product.name}')">
                <img src="${images[0] || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400'}" 
                     alt="${product.name}" class="search-result-image">
                <div class="search-result-info">
                    <h4 class="search-result-name">${product.name}</h4>
                    <p class="search-result-price">${formatPrice(product.price)}</p>
                </div>
            </div>
        `;
    }).join('');
}

function selectSearchResult(productName) {
    appState.searchQuery = productName;
    appState.currentCategory = null;
    closeSearchModal();
    scrollToSection('#products');
    renderProducts();
}

// ==========================================
// MODAL FUNCTIONS
// ==========================================

function openSearchModal() {
    document.getElementById('searchModal').classList.remove('hidden');
    document.getElementById('searchInput').focus();
}

function closeSearchModal() {
    document.getElementById('searchModal').classList.add('hidden');
    document.getElementById('searchInput').value = '';
    document.getElementById('searchResults').classList.add('hidden');
    document.getElementById('searchEmpty').classList.remove('hidden');
    document.getElementById('searchNoResults').classList.add('hidden');
}

function openCartModal() {
    document.getElementById('cartModal').classList.remove('hidden');
    renderCartItems();
}

function closeCartModal() {
    document.getElementById('cartModal').classList.add('hidden');
}

function openCheckoutModal() {
    if (appState.cart.length === 0) {
        Swal.fire({
            title: 'Carrito vacío',
            text: 'Debes agregar productos al carrito antes de continuar',
            icon: 'warning',
            confirmButtonColor: '#3b82f6'
        });
        return;
    }

    document.getElementById('checkoutModal').classList.remove('hidden');
    renderCheckoutItems();
    updatePaymentInfo();
}

function closeCheckoutModal() {
    document.getElementById('checkoutModal').classList.add('hidden');
}

// ==========================================
// PAYMENT FUNCTIONS
// ==========================================

function selectPaymentMethod(method) {
    appState.selectedPaymentMethod = method;
    
    // Update radio buttons
    document.querySelectorAll('.payment-method').forEach(el => {
        el.classList.remove('active');
        el.querySelector('.radio-btn').classList.remove('active');
    });
    
    const selectedMethod = document.querySelector(`[data-method="${method}"]`);
    selectedMethod.classList.add('active');
    selectedMethod.querySelector('.radio-btn').classList.add('active');
    
    updatePaymentInfo();
}

function updatePaymentInfo() {
    // Hide all payment info sections
    document.querySelectorAll('.payment-info').forEach(el => {
        el.classList.add('hidden');
    });
    
    const total = getCartTotal();
    
    // Show relevant payment info
    if (appState.selectedPaymentMethod === 'qr') {
        const qrPayment = document.getElementById('qrPayment');
        qrPayment.classList.remove('hidden');
        
        // Generate QR code
        const qrCanvas = document.getElementById('qrCanvas');
        const qrData = `pedidosexpress://pay?amount=${total}&order=${Date.now()}`;
        
        if (window.QRCode && qrCanvas) {
            QRCode.toCanvas(qrCanvas, qrData, { width: 150 }, function (error) {
                if (error) console.error(error);
            });
        }
        
        document.getElementById('qrAmount').textContent = `Total: ${formatPrice(total)}`;
    } else if (appState.selectedPaymentMethod === 'tigo_money') {
        const tigoPayment = document.getElementById('tigoPayment');
        tigoPayment.classList.remove('hidden');
        document.getElementById('tigoAmount').textContent = formatPrice(total);
    }
}

// ==========================================
// RECEIPT FUNCTIONS
// ==========================================

function generateReceipt(orderData) {
    const receiptContent = document.getElementById('receiptContent');
    const orderNumber = 'PE' + Date.now().toString().slice(-6);
    const currentDate = new Date().toLocaleString('es-BO');
    
    receiptContent.innerHTML = `
        <div class="receipt-header">
            <h2>Pedidos Express</h2>
            <p>Av. Principal Satélite Norte, Local #45</p>
            <p>Santa Cruz, Bolivia</p>
            <p>Tel: +591 76543210</p>
        </div>
        
        <div class="receipt-info">
            <h3>COMPROBANTE DE COMPRA</h3>
            <p><strong>Número de Pedido:</strong> ${orderNumber}</p>
            <p><strong>Fecha:</strong> ${currentDate}</p>
            <p><strong>Cliente:</strong> ${orderData.customerName}</p>
            <p><strong>Email:</strong> ${orderData.customerEmail}</p>
            <p><strong>Teléfono:</strong> ${orderData.customerPhone}</p>
            <p><strong>Dirección:</strong> ${orderData.customerAddress}</p>
        </div>
        
        <div class="receipt-items">
            <h3>DETALLE DE PRODUCTOS</h3>
            <table>
                <thead>
                    <tr>
                        <th>Producto</th>
                        <th>Cant.</th>
                        <th>Precio</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    ${appState.cart.map(item => `
                        <tr>
                            <td>${item.name}</td>
                            <td>${item.quantity}</td>
                            <td>${formatPrice(item.price)}</td>
                            <td>${formatPrice(item.price * item.quantity)}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        
        <div class="receipt-total">
            <p><strong>TOTAL: ${formatPrice(getCartTotal())}</strong></p>
        </div>
        
        <div class="receipt-payment">
            <p><strong>Método de Pago:</strong> ${getPaymentMethodName(appState.selectedPaymentMethod)}</p>
        </div>
        
        <div class="receipt-footer">
            <p>¡Gracias por su compra!</p>
            <p>Entregas disponibles 24/7</p>
        </div>
    `;
    
    return orderNumber;
}

function getPaymentMethodName(method) {
    const methods = {
        'whatsapp': 'WhatsApp',
        'tigo_money': 'Tigo Money',
        'qr': 'Código QR',
        'efectivo': 'Efectivo contra entrega'
    };
    return methods[method] || method;
}

function openReceiptModal(orderData) {
    const orderNumber = generateReceipt(orderData);
    document.getElementById('receiptModal').classList.remove('hidden');
    return orderNumber;
}

function closeReceiptModal() {
    document.getElementById('receiptModal').classList.add('hidden');
}

function printReceipt() {
    const receiptContent = document.getElementById('receiptContent');
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Comprobante de Compra - Pedidos Express</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .receipt-header { text-align: center; margin-bottom: 20px; }
                    .receipt-header h2 { color: #3b82f6; }
                    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                    th { background-color: #f2f2f2; }
                    .receipt-total { text-align: right; font-size: 18px; margin: 20px 0; }
                    .receipt-footer { text-align: center; margin-top: 30px; }
                </style>
            </head>
            <body>
                ${receiptContent.innerHTML}
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

function downloadReceipt() {
    const receiptContent = document.getElementById('receiptContent');
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Comprobante de Compra - Pedidos Express</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .receipt-header { text-align: center; margin-bottom: 20px; }
                    .receipt-header h2 { color: #3b82f6; }
                    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                    th { background-color: #f2f2f2; }
                    .receipt-total { text-align: right; font-size: 18px; margin: 20px 0; }
                    .receipt-footer { text-align: center; margin-top: 30px; }
                </style>
            </head>
            <body>
                ${receiptContent.innerHTML}
            </body>
        </html>
    `);
    printWindow.document.close();
}

// ==========================================
// EVENT HANDLERS
// ==========================================

function selectCategory(categoryId) {
    if (appState.currentCategory === categoryId) {
        appState.currentCategory = null;
    } else {
        appState.currentCategory = categoryId;
    }
    appState.searchQuery = '';
    renderCategories();
    renderProducts();
    scrollToSection('#products');
}

function selectAllCategories() {
    appState.currentCategory = null;
    appState.searchQuery = '';
    renderCategories();
    renderProducts();
    scrollToSection('#products');
}

function handleAddToCart(productId) {
    const product = appState.products.find(p => p.id === productId);
    if (product) {
        addToCart(product);
    }
}

function handleAddToCartWithQuantity(productId) {
    const product = appState.products.find(p => p.id === productId);
    const quantityElement = document.getElementById(`qty-${productId}`);
    const quantity = parseInt(quantityElement.textContent) || 1;
    
    if (product) {
        addToCart(product, quantity);
        // Reset quantity to 1 after adding
        quantityElement.textContent = '1';
    }
}

function increaseQuantity(productId, maxStock) {
    const quantityElement = document.getElementById(`qty-${productId}`);
    const currentQuantity = parseInt(quantityElement.textContent) || 1;
    
    if (currentQuantity < maxStock) {
        quantityElement.textContent = currentQuantity + 1;
    } else {
        showNotification('Stock máximo', `Solo hay ${maxStock} unidades disponibles`, 'warning');
    }
}

function decreaseQuantity(productId) {
    const quantityElement = document.getElementById(`qty-${productId}`);
    const currentQuantity = parseInt(quantityElement.textContent) || 1;
    
    if (currentQuantity > 1) {
        quantityElement.textContent = currentQuantity - 1;
    }
}

// New cart functions for improved functionality
function quickAddToCart(productId) {
    const product = appState.products.find(p => p.id === productId);
    if (product) {
        addToCart(product, 1);
        showNotification('¡Agregado!', `Se agregó 1 unidad más de ${product.name}`, 'success');
    }
}

function setCartQuantity(productId, newQuantity) {
    const quantity = parseInt(newQuantity) || 1;
    const item = appState.cart.find(item => item.id === productId);
    
    if (item && quantity > 0 && quantity <= item.stock) {
        item.quantity = quantity;
        saveCart();
        updateCartCount();
        renderCartItems();
        showNotification('Cantidad actualizada', `Cantidad cambiada a ${quantity} unidades`, 'info');
    } else if (quantity > item.stock) {
        showNotification('Stock insuficiente', `Solo hay ${item.stock} unidades disponibles`, 'warning');
    }
}

function updateQuantityFromInput(productId) {
    const input = document.querySelector(`input[onchange*="${productId}"]`);
    if (input) {
        setCartQuantity(productId, input.value);
    }
}

function toggleFavorite(productId) {
    // This is a placeholder for favorite functionality
    showNotification('Favorito', 'Producto agregado a favoritos', 'info');
}

function showOfferDetails(offerId) {
    const offer = specialOffers.find(o => o.id === offerId);
    if (!offer) return;

    Swal.fire({
        title: offer.title,
        html: `
            <div class="text-center">
                <img src="${offer.image}" alt="${offer.title}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 16px;">
                <p style="color: #6b7280; margin-bottom: 16px;">${offer.description}</p>
                
                <div style="background: linear-gradient(135deg, #ef4444, #ec4899); color: white; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                    <div style="font-size: 24px; font-weight: bold;">${offer.discount} OFF</div>
                    <div style="font-size: 14px; opacity: 0.9;">Tiempo restante: ${offer.timeLeft}</div>
                </div>
                
                <div style="text-align: left; background: #f9fafb; padding: 16px; border-radius: 8px;">
                    <h4 style="font-weight: 600; margin-bottom: 8px;">Productos incluidos:</h4>
                    <ul style="list-style: none; padding: 0; margin: 0;">
                        ${offer.products.map(product => `
                            <li style="display: flex; align-items: center; margin-bottom: 4px;">
                                <span style="color: #10b981; margin-right: 8px;">✓</span>
                                ${product}
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `,
        showCancelButton: true,
        confirmButtonText: '🛒 Aprovechar Oferta',
        cancelButtonText: 'Cerrar',
        confirmButtonColor: '#10b981',
        cancelButtonColor: '#6b7280'
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                title: '¡Excelente elección!',
                text: 'Te redirigiremos a los productos en oferta',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            });
            scrollToSection('#products');
        }
    });
}

// ==========================================
// FORM HANDLERS
// ==========================================

function handleContactForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;
    
    if (!name || !email || !message) {
        showNotification('Error', 'Por favor completa todos los campos', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('¡Mensaje enviado!', 'Nos contactaremos contigo pronto', 'success');
    
    // Reset form
    document.getElementById('contactForm').reset();
}

function handleNewsletterSubscription() {
    const email = document.getElementById('newsletterEmail').value;
    
    if (!email) {
        showNotification('Error', 'Por favor ingresa tu email', 'error');
        return;
    }
    
    if (!email.includes('@')) {
        showNotification('Error', 'Por favor ingresa un email válido', 'error');
        return;
    }
    
    showNotification('¡Suscrito!', 'Te has suscrito a nuestro newsletter', 'success');
    document.getElementById('newsletterEmail').value = '';
}

function handleCheckoutForm(event) {
    event.preventDefault();
    
    const customerName = document.getElementById('customerName').value;
    const customerEmail = document.getElementById('customerEmail').value;
    const customerPhone = document.getElementById('customerPhone').value;
    const customerAddress = document.getElementById('customerAddress').value;
    const invoiceRequired = document.getElementById('invoiceRequired').checked;
    
    // Validate required fields
    if (!customerName || !customerEmail || !customerPhone || !customerAddress) {
        Swal.fire({
            title: 'Campos incompletos',
            text: 'Por favor completa todos los campos obligatorios',
            icon: 'error',
            confirmButtonColor: '#3b82f6'
        });
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerEmail)) {
        Swal.fire({
            title: 'Email inválido',
            text: 'Por favor ingresa un email válido',
            icon: 'error',
            confirmButtonColor: '#3b82f6'
        });
        return;
    }
    
    // Validate invoice fields if required
    if (invoiceRequired) {
        const customerNIT = document.getElementById('customerNIT').value;
        const customerBusinessName = document.getElementById('customerBusinessName').value;
        
        if (!customerNIT || !customerBusinessName) {
            Swal.fire({
                title: 'Datos de factura incompletos',
                text: 'Por favor completa los campos de NIT y Razón Social',
                icon: 'error',
                confirmButtonColor: '#3b82f6'
            });
            return;
        }
    }
    
    const confirmBtn = document.getElementById('confirmOrder');
    const btnText = confirmBtn.querySelector('.btn-text');
    const btnLoading = confirmBtn.querySelector('.btn-loading');
    
    // Show loading state
    btnText.classList.add('hidden');
    btnLoading.classList.remove('hidden');
    confirmBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        const orderData = {
            customerName,
            customerEmail,
            customerPhone,
            customerAddress,
            invoiceRequired
        };
        
        // Handle different payment methods
        if (appState.selectedPaymentMethod === 'whatsapp') {
            const message = `¡Hola! Quiero realizar un pedido:
            
*Pedido #PE${Date.now().toString().slice(-6)}*
*Cliente:* ${customerName}
*Email:* ${customerEmail}
*Teléfono:* ${customerPhone}
*Dirección:* ${customerAddress}

*Productos:*
${appState.cart.map(item => `• ${item.name} x${item.quantity} - ${formatPrice(item.price * item.quantity)}`).join('\n')}

*Total: ${formatPrice(getCartTotal())}*

¿Pueden confirmar la disponibilidad y coordinar la entrega?`;

            const whatsappUrl = `https://wa.me/59176543210?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        }
        
        // Generate receipt
        const orderNumber = openReceiptModal(orderData);
        
        Swal.fire({
            title: '¡Pedido confirmado!',
            html: `
                <div style="text-align: center;">
                    <div style="font-size: 60px; margin-bottom: 16px;">🎉</div>
                    <h3 style="font-size: 20px; font-weight: bold; margin-bottom: 8px;">¡Gracias por tu compra!</h3>
                    <p style="color: #6b7280; margin-bottom: 16px;">Tu número de pedido es:</p>
                    <div style="background: #eff6ff; padding: 16px; border-radius: 8px; margin-bottom: 16px;">
                        <span style="font-size: 24px; font-weight: bold; color: #3b82f6;">${orderNumber}</span>
                    </div>
                    <p style="font-size: 14px; color: #6b7280;">Te contactaremos pronto para confirmar la entrega.</p>
                </div>
            `,
            icon: 'success',
            confirmButtonText: 'Aceptar',
            confirmButtonColor: '#10b981'
        }).then(() => {
            clearCart();
            closeCheckoutModal();
            closeCartModal();
        });
        
        // Reset loading state
        btnText.classList.remove('hidden');
        btnLoading.classList.add('hidden');
        confirmBtn.disabled = false;
        
    }, 2000);
}

function openWhatsApp() {
    const phone = '+59176543210';
    const message = 'Hola, estoy interesado en sus productos. ¿Podrían ayudarme?';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

function handleClearCart() {
    Swal.fire({
        title: '¿Vaciar carrito?',
        text: 'Se eliminarán todos los productos del carrito',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#dc2626',
        cancelButtonColor: '#6b7280',
        confirmButtonText: 'Sí, vaciar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            clearCart();
            Swal.fire({
                title: 'Carrito vacío',
                text: 'Todos los productos fueron removidos',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            });
        }
    });
}

// ==========================================
// INITIALIZATION
// ==========================================

function initializeApp() {
    // Check authentication first
    if (!checkAuthentication()) {
        return;
    }
    
    // Set current year in footer
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // Load cart from localStorage
    loadCart();
    updateCartCount();
    
    // Initialize data
    appState.categories = categories;
    
    // Simulate loading products
    appState.isLoading = true;
    renderProducts();
    
    setTimeout(() => {
        appState.products = products;
        appState.isLoading = false;
        renderProducts();
        renderCategories();
        renderOffers();
    }, 1000);
    
    // Set up event listeners
    setupEventListeners();
}

function setupEventListeners() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    
    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileNav.classList.toggle('hidden');
            const icon = mobileMenuBtn.querySelector('i');
            icon.className = mobileNav.classList.contains('hidden') ? 'fas fa-bars' : 'fas fa-times';
        });
    }
    
    // User menu toggle
    const userBtn = document.getElementById('userBtn');
    const userDropdown = document.getElementById('userDropdown');
    
    if (userBtn && userDropdown) {
        userBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            userDropdown.classList.toggle('hidden');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', () => {
            userDropdown.classList.add('hidden');
        });
    }
    
    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logoutUser);
    }
    
    // Navigation links
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            if (href) scrollToSection(href);
            
            // Close mobile menu
            if (mobileNav) {
                mobileNav.classList.add('hidden');
                const icon = mobileMenuBtn?.querySelector('i');
                if (icon) icon.className = 'fas fa-bars';
            }
        });
    });
    
    // Search modal
    const searchBtn = document.getElementById('searchBtn');
    const closeSearchModal = document.getElementById('closeSearchModal');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', openSearchModal);
    }
    
    if (closeSearchModal) {
        closeSearchModal.addEventListener('click', closeSearchModal);
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            performSearch(e.target.value);
        });
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = e.target.value.trim();
                if (query) {
                    appState.searchQuery = query;
                    appState.currentCategory = null;
                    closeSearchModal();
                    scrollToSection('#products');
                    renderProducts();
                }
            }
        });
    }
    
    // Cart modal
    const cartBtn = document.getElementById('cartBtn');
    const closeCartModalBtn = document.getElementById('closeCartModal');
    
    if (cartBtn) {
        cartBtn.addEventListener('click', openCartModal);
    }
    
    if (closeCartModalBtn) {
        closeCartModalBtn.addEventListener('click', closeCartModal);
    }
    
    // Cart actions
    const clearCartBtn = document.getElementById('clearCartBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', handleClearCart);
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            closeCartModal();
            openCheckoutModal();
        });
    }
    
    // Checkout modal
    const closeCheckoutModalBtn = document.getElementById('closeCheckoutModal');
    const cancelCheckout = document.getElementById('cancelCheckout');
    const checkoutForm = document.getElementById('checkoutForm');
    
    if (closeCheckoutModalBtn) {
        closeCheckoutModalBtn.addEventListener('click', closeCheckoutModal);
    }
    
    if (cancelCheckout) {
        cancelCheckout.addEventListener('click', closeCheckoutModal);
    }
    
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckoutForm);
    }
    
    // Payment method selection
    document.querySelectorAll('.payment-method').forEach(method => {
        method.addEventListener('click', () => {
            const paymentType = method.getAttribute('data-method');
            selectPaymentMethod(paymentType);
        });
    });
    
    // Invoice checkbox
    const invoiceRequired = document.getElementById('invoiceRequired');
    const invoiceFields = document.getElementById('invoiceFields');
    
    if (invoiceRequired && invoiceFields) {
        invoiceRequired.addEventListener('change', (e) => {
            if (e.target.checked) {
                invoiceFields.classList.remove('hidden');
            } else {
                invoiceFields.classList.add('hidden');
            }
        });
    }
    
    // Receipt modal
    const closeReceiptModalBtn = document.getElementById('closeReceiptModal');
    const printReceiptBtn = document.getElementById('printReceipt');
    const downloadReceiptBtn = document.getElementById('downloadReceipt');
    
    if (closeReceiptModalBtn) {
        closeReceiptModalBtn.addEventListener('click', closeReceiptModal);
    }
    
    if (printReceiptBtn) {
        printReceiptBtn.addEventListener('click', printReceipt);
    }
    
    if (downloadReceiptBtn) {
        downloadReceiptBtn.addEventListener('click', downloadReceipt);
    }
    
    // Category buttons
    const allCategoriesBtn = document.getElementById('allCategoriesBtn');
    if (allCategoriesBtn) {
        allCategoriesBtn.addEventListener('click', selectAllCategories);
    }
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Newsletter
    const newsletterBtn = document.getElementById('newsletterBtn');
    if (newsletterBtn) {
        newsletterBtn.addEventListener('click', handleNewsletterSubscription);
    }
    
    // WhatsApp button
    const whatsappBtn = document.getElementById('whatsappBtn');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', openWhatsApp);
    }
    
    // Footer links
    document.querySelectorAll('.footer-links a, .footer-links button').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            if (href) scrollToSection(href);
        });
    });
    
    // Close modals when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
            }
        });
    });
    
    // Escape key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal').forEach(modal => {
                modal.classList.add('hidden');
            });
        }
    });
    
    // Search shortcut (Ctrl + K or Cmd + K)
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            openSearchModal();
        }
    });
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);
