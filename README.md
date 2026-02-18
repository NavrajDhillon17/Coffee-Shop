# Brew Haven Coffee Shop Website

A modern, responsive coffee shop website built with HTML, CSS, Bootstrap 5, and JavaScript. This multi-page website features interactive functionality, shopping cart, and beautiful design.

## Features

- **Multi-page Structure**: Separate pages for Home, Menu, About, Gallery, and Contact
- **Responsive Design**: Works perfectly on all devices (desktop, tablet, mobile)
- **Shopping Cart**: Full e-commerce functionality with add to cart, quantity controls, and checkout
- **Interactive Gallery**: Filterable image gallery with lightbox modal
- **Form Validation**: Contact form with client-side validation and success feedback
- **Smooth Animations**: Scroll effects, hover animations, and counter animations
- **Modern UI**: Clean and elegant design with smooth transitions
- **Bootstrap 5**: Utilizes the latest Bootstrap framework for responsive grid and components
- **Custom CSS**: Additional styling for a unique coffee shop aesthetic
- **JavaScript Functionality**: Rich interactive features and dynamic content

## Pages

1. **Home (index.html)**: Hero section, about preview, menu preview, gallery preview, contact info
2. **Menu (menu.html)**: Full menu with categories (Coffee, Tea, Pastries, Sandwiches) and shopping cart
3. **About (about.html)**: Company story, values, team members, statistics, testimonials
4. **Gallery (gallery.html)**: Filterable image gallery with categories and lightbox view
5. **Contact (contact.html)**: Contact information, map, hours, contact form, FAQ section

## Interactive Features

### Shopping Cart System
- Add items to cart from menu page
- View cart modal with item details
- Quantity controls (increase/decrease)
- Remove items from cart
- Persistent cart using localStorage
- Checkout functionality

### Gallery Features
- Category filtering (Coffee, Interior, People, Events)
- Lightbox modal for full-size image viewing
- Smooth transitions and hover effects
- Responsive grid layout

### Form Features
- Client-side validation
- Success modal feedback
- Newsletter subscription option
- FAQ accordion section

### Animations
- Smooth scrolling navigation
- Counter animations for statistics
- Hover effects on cards and buttons
- Page transitions
- Loading animations

## Technologies Used

- HTML5
- CSS3
- Bootstrap 5.3.0
- Bootstrap Icons
- JavaScript (ES6+)
- Google Fonts (Playfair Display & Roboto)
- Unsplash Images
- LocalStorage for cart persistence

## File Structure

```
Coffee-Shop/
├── index.html          # Home page
├── menu.html           # Menu page with shopping cart
├── about.html          # About page
├── gallery.html        # Gallery page with filtering
├── contact.html        # Contact page with form
├── styles.css          # Custom CSS styles
├── script.js           # JavaScript functionality
└── README.md          # This file
```

## Color Scheme

- Primary: Coffee Brown (#8B4513)
- Secondary: Chocolate (#D2691E)
- Accent: Gold (#FFD700)
- Dark: Dark Coffee (#2C1810)
- Light: Cream (#F5F5DC)

## JavaScript Features

### Cart Management
- `addToCart(name, price)` - Add items to shopping cart
- `removeFromCart(index)` - Remove items from cart
- `updateCartQuantity(index, quantity)` - Update item quantities
- `displayCart()` - Display cart contents in modal
- Cart persistence using localStorage

### Gallery Functions
- `initGalleryFilter()` - Initialize category filtering
- `initImageModal()` - Setup lightbox functionality
- Smooth filtering animations

### Form Handling
- `initContactForm()` - Setup form validation
- Success modal display
- Form data processing

### Animations
- `animateCounters()` - Animate statistics counters
- `initSmoothScrolling()` - Smooth scroll navigation
- `initNavbarScroll()` - Navbar scroll effects
- Loading animations and transitions

## How to Use

1. **View the Website**: Open `index.html` in your web browser
2. **Navigate**: Use the navigation menu to explore different pages
3. **Shop**: On the menu page, add items to cart and proceed to checkout
4. **Gallery**: Filter images by category and click to view full-size
5. **Contact**: Fill out the contact form or browse FAQ section

## Browser Compatibility

- Chrome (Recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Customization

- **Colors**: Modify CSS variables in `styles.css`
- **Content**: Update HTML files with your own text and images
- **Products**: Edit menu items and prices in `menu.html`
- **Styling**: Customize CSS for different themes and layouts
- **Functionality**: Extend JavaScript features as needed

## Future Enhancements

- Backend integration for order processing
- Payment gateway integration
- User account system
- Product search functionality
- Advanced filtering options
- Social media integration
- Online ordering system
