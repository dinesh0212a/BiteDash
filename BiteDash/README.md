# 🍔 BiteDash - Food Ordering Interface

A modern, responsive mock front-end for a food ordering application built with vanilla HTML, CSS, and JavaScript.

## Features

✨ **Core Features:**
- 🍽️ Dynamic menu with 15 food items across 5 categories
- 🛒 Shopping cart with add/remove/quantity adjustment
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎨 Modern gradient UI with smooth animations
- 🔍 Category filtering
- 💳 Checkout form with customer details
- ✓ Order confirmation modal

## Project Structure

```
BiteDash/
├── index.html          # Main HTML file
├── assets/
│   ├── css/
│   │   └── styles.css  # All styling
│   ├── js/
│   │   └── app.js      # Application logic
│   └── images/         # Image assets folder
└── README.md           # This file
```

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or server required!

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start ordering!

**That's it!** No npm install, no build process—just pure vanilla JavaScript.

## Usage

### Browsing the Menu
- Browse all items or filter by category: Burgers, Pizza, Sushi, Desserts, Drinks
- Click **Add** button to add items to your cart

### Managing Your Cart
- Adjust quantities using **+** and **−** buttons
- Remove items with the **✕** button
- Click **Clear** to empty your entire cart
- View real-time total with tax calculation

### Checkout
1. Click **Proceed to Checkout**
2. Fill in your details:
   - Full Name
   - Email
   - Delivery Address
   - Phone Number
   - Payment Method (Credit Card / Cash on Delivery)
3. Click **Place Order**
4. See your order confirmation!

## Menu Items

### Burgers 🍔
- Classic Cheeseburger - $8.99
- Bacon Burger - $10.99
- Double Deluxe - $12.99

### Pizza 🍕
- Margherita Pizza - $11.99
- Pepperoni Pizza - $12.99
- Veggie Paradise - $11.99

### Sushi 🍣
- California Roll - $9.99
- Spicy Tuna Roll - $10.99
- Dragon Roll - $13.99

### Desserts 🍰
- Chocolate Cake - $5.99
- Strawberry Cheesecake - $6.99
- Tiramisu - $5.99

### Drinks 🧋
- Iced Tea - $2.99
- Coca Cola - $2.49
- Fresh Orange Juice - $3.99

## Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox/grid, gradients, animations
- **Vanilla JavaScript** - No frameworks or libraries

### Key Features
- **Responsive Design** - Mobile-first approach with media queries
- **Local State Management** - Cart data stored in JavaScript variables
- **Event-Driven** - Smooth interactions with event listeners
- **Modal System** - Checkout and confirmation modals

### Browser Compatibility
- ✓ Chrome 90+
- ✓ Firefox 88+
- ✓ Safari 14+
- ✓ Edge 90+

## Customization

### Adding New Items
Edit `assets/js/app.js` and add items to the `menuItems` array:

```javascript
{
    id: 16,
    name: 'Your Item Name',
    category: 'your_category',
    price: 9.99,
    description: 'Item description',
    emoji: '🍟'
}
```

### Styling
- Colors are defined in `assets/css/styles.css`
- Main gradient: `#667eea` to `#764ba2`
- Modify CSS variables for quick theme changes

### Tax Rate
Change the tax rate in `updateCartSummary()` function (currently 10%):
```javascript
const tax = subtotal * 0.1; // Change 0.1 to your desired rate
```

## Future Enhancements

Possible improvements for a production version:
- 🔐 User authentication & accounts
- 💾 Order history
- 🔔 Real-time order tracking
- 📍 Address autocomplete
- ⭐ Product reviews & ratings
- 🎁 Coupon/discount codes
- 🔄 Payment gateway integration
- 📊 Admin dashboard
- 🗄️ Database backend
- 🔐 Secure checkout

## Notes

This is a **mock/demo** interface designed to showcase frontend development skills. It does not:
- Connect to a real backend
- Process actual payments
- Store orders persistently
- Send real delivery notifications

## License

This project is open source and available for educational purposes.

## Author

Created as a demonstration of modern web development practices with vanilla JavaScript.

---

**Enjoy your BiteDash experience!** 🚀
