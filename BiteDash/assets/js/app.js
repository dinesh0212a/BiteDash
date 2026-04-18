// Mock Menu Data
const menuItems = [
    // Burgers
    {
        id: 1,
        name: 'Classic Cheeseburger',
        category: 'burgers',
        price: 8.99,
        description: 'Juicy beef patty with melted cheddar, lettuce, tomato',
        emoji: '🍔'
    },
    {
        id: 2,
        name: 'Bacon Burger',
        category: 'burgers',
        price: 10.99,
        description: 'Premium beef with crispy bacon and special sauce',
        emoji: '🍔'
    },
    {
        id: 3,
        name: 'Double Deluxe',
        category: 'burgers',
        price: 12.99,
        description: 'Two patties, double cheese, all the toppings',
        emoji: '🍔'
    },
    // Pizza
    {
        id: 4,
        name: 'Margherita Pizza',
        category: 'pizza',
        price: 11.99,
        description: 'Fresh basil, mozzarella, tomato sauce',
        emoji: '🍕'
    },
    {
        id: 5,
        name: 'Pepperoni Pizza',
        category: 'pizza',
        price: 12.99,
        description: 'Classic pepperoni with extra cheese',
        emoji: '🍕'
    },
    {
        id: 6,
        name: 'Veggie Paradise',
        category: 'pizza',
        price: 11.99,
        description: 'Bell peppers, mushrooms, onions, olives',
        emoji: '🍕'
    },
    // Sushi
    {
        id: 7,
        name: 'California Roll',
        category: 'sushi',
        price: 9.99,
        description: 'Crab, avocado, cucumber rolls',
        emoji: '🍣'
    },
    {
        id: 8,
        name: 'Spicy Tuna Roll',
        category: 'sushi',
        price: 10.99,
        description: 'Tuna, spicy mayo, sriracha',
        emoji: '🍣'
    },
    {
        id: 9,
        name: 'Dragon Roll',
        category: 'sushi',
        price: 13.99,
        description: 'Shrimp tempura, avocado, eel sauce',
        emoji: '🍣'
    },
    // Desserts
    {
        id: 10,
        name: 'Chocolate Cake',
        category: 'desserts',
        price: 5.99,
        description: 'Rich, moist chocolate cake with frosting',
        emoji: '🍰'
    },
    {
        id: 11,
        name: 'Strawberry Cheesecake',
        category: 'desserts',
        price: 6.99,
        description: 'Creamy cheesecake with fresh strawberries',
        emoji: '🍰'
    },
    {
        id: 12,
        name: 'Tiramisu',
        category: 'desserts',
        price: 5.99,
        description: 'Classic Italian dessert with mascarpone',
        emoji: '🍰'
    },
    // Drinks
    {
        id: 13,
        name: 'Iced Tea',
        category: 'drinks',
        price: 2.99,
        description: 'Refreshing cold iced tea',
        emoji: '🧋'
    },
    {
        id: 14,
        name: 'Coca Cola',
        category: 'drinks',
        price: 2.49,
        description: 'Classic soft drink',
        emoji: '🥤'
    },
    {
        id: 15,
        name: 'Fresh Orange Juice',
        category: 'drinks',
        price: 3.99,
        description: 'Freshly squeezed orange juice',
        emoji: '🧃'
    }
];

// State
let cart = [];
let currentFilter = 'all';

// DOM Elements
const menuGrid = document.getElementById('menuGrid');
const cartItems = document.getElementById('cartItems');
const cartSummary = document.getElementById('cartSummary');
const clearCartBtn = document.getElementById('clearCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const confirmationModal = document.getElementById('confirmationModal');
const checkoutForm = document.getElementById('checkoutForm');
const closeModal = document.getElementById('closeModal');
const continueShoppingBtn = document.getElementById('continueShoppingBtn');
const filterBtns = document.querySelectorAll('.filter-btn');

// Initialize App
function init() {
    renderMenu(menuItems);
    attachFilterListeners();
    attachModalListeners();
}

// Render Menu Items
function renderMenu(items) {
    menuGrid.innerHTML = '';
    items.forEach(item => {
        const menuItemEl = document.createElement('div');
        menuItemEl.className = 'menu-item';
        menuItemEl.innerHTML = `
            <div class="item-image">${item.emoji}</div>
            <div class="item-info">
                <div class="item-name">${item.name}</div>
                <span class="item-category">${item.category}</span>
                <p class="item-description">${item.description}</p>
                <div class="item-footer">
                    <span class="item-price">$${item.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${item.id})">Add</button>
                </div>
            </div>
        `;
        menuGrid.appendChild(menuItemEl);
    });
}

// Filter Menu
function filterMenu(category) {
    currentFilter = category;
    const filtered = category === 'all' ? menuItems : menuItems.filter(item => item.category === category);
    renderMenu(filtered);
}

// Attach Filter Listeners
function attachFilterListeners() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterMenu(btn.dataset.category);
        });
    });
}

// Add to Cart
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    const cartItem = cart.find(c => c.id === itemId);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    updateCart();
    showAddedNotification();
}

// Remove from Cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCart();
}

// Update Quantity
function updateQuantity(itemId, change) {
    const cartItem = cart.find(item => item.id === itemId);
    if (cartItem) {
        cartItem.quantity += change;
        if (cartItem.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCart();
        }
    }
}

// Update Cart Display
function updateCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart-message">Your cart is empty</p>';
        cartSummary.style.display = 'none';
        clearCartBtn.style.display = 'none';
        return;
    }

    cartItems.innerHTML = '';
    cart.forEach(item => {
        const cartItemEl = document.createElement('div');
        cartItemEl.className = 'cart-item';
        cartItemEl.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
            </div>
            <div class="cart-item-qty">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
        `;
        cartItems.appendChild(cartItemEl);
    });

    updateCartSummary();
    cartSummary.style.display = 'block';
    clearCartBtn.style.display = 'inline-block';
}

// Update Cart Summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Clear Cart
clearCartBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        updateCart();
    }
});

// Checkout
checkoutBtn.addEventListener('click', () => {
    if (cart.length > 0) {
        checkoutModal.style.display = 'flex';
    }
});

// Close Modal
closeModal.addEventListener('click', () => {
    checkoutModal.style.display = 'none';
});

// Close Modal on Outside Click
checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) {
        checkoutModal.style.display = 'none';
    }
});

// Submit Order
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;
    const phone = document.getElementById('phone').value;
    const payment = document.querySelector('input[name="payment"]:checked').value;

    // Simulate order processing
    checkoutModal.style.display = 'none';
    checkoutForm.reset();

    // Show confirmation
    const orderTotal = document.getElementById('total').textContent;
    const itemCount = cart.length;
    const confirmationMsg = `Thank you, ${name}! Your order for ${itemCount} item(s) totaling ${orderTotal} has been confirmed. Delivery to: ${address}`;
    
    document.getElementById('confirmationMessage').textContent = confirmationMsg;
    confirmationModal.style.display = 'flex';

    // Reset cart
    setTimeout(() => {
        cart = [];
        updateCart();
    }, 500);
});

// Continue Shopping
continueShoppingBtn.addEventListener('click', () => {
    confirmationModal.style.display = 'none';
});

// Close confirmation modal on outside click
confirmationModal.addEventListener('click', (e) => {
    if (e.target === confirmationModal) {
        confirmationModal.style.display = 'none';
    }
});

// Attach Modal Listeners
function attachModalListeners() {
    // Already handled above
}

// Show Added Notification (simple feedback)
function showAddedNotification() {
    // Could be enhanced with a toast notification
    console.log('Item added to cart!');
}

// Start App
init();
