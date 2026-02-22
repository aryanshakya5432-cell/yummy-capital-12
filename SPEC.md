# Yummy Capital - Restaurant Website Specification

## 1. Project Overview

**Project Name:** Yummy Capital  
**Type:** Full-stack Food Delivery Website  
**Core Functionality:** A modern food ordering platform where customers can browse menu items, add to cart, and place orders with real-time status tracking  
**Target Users:** Food lovers looking for quick, convenient online ordering

## 2. Tech Stack

- **Frontend:** React 18 + Vite + Tailwind CSS
- **Backend:** Node.js + Express.js
- **Database:** In-memory JSON store (free, no setup required)
- **Icons:** Lucide React
- **Animations:** Framer Motion

## 3. UI/UX Specification

### Color Palette
- **Primary Black:** #0D0D0D
- **Secondary Black:** #1A1A1A
- **Accent Yellow:** #FFD700 (Gold)
- **Accent Yellow Light:** #FFE566
- **White:** #FFFFFF
- **Gray Dark:** #2D2D2D
- **Gray Light:** #F5F5F5
- **Success Green:** #22C55E
- **Error Red:** #EF4444

### Typography
- **Primary Font:** 'Playfair Display' for headings (elegant, premium feel)
- **Secondary Font:** 'Inter' for body text (clean, modern)
- **Heading Sizes:** 48px (hero), 36px (section), 24px (card title)
- **Body:** 16px Sizes (regular), 14px (small), 12px (tiny)

### Layout Structure
- **Header:** Fixed, glass-morphism effect, logo left, search center, cart right
- **Hero Section:** Full viewport height, animated background, CTA button
- **Categories:** Horizontal scrollable pills
- **Food Grid:** Responsive grid (4 cols desktop, 2 tablet, 1 mobile)
- **Cart Sidebar:** Slide-in from right
- **Footer:** Dark with links and social icons

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Visual Effects
- Glass-morphism on header and modals
- Smooth hover transitions (0.3s ease)
- Card hover: lift effect with shadow
- Button hover: scale(1.05) with glow
- Page load: staggered fade-in animations
- Cart add: bounce animation on item

## 4. Components

### Header
- Logo with flame icon
- Search bar with icon
- Location selector dropdown
- Cart icon with item count badge
- User profile icon

### Hero Section
- Large headline with yellow accent
- Subheadline with delivery promise
- Two CTA buttons: "Order Now" & "View Menu"
- Animated food illustrations
- Floating discount banner

### Category Pills
- Horizontal scrollable
- Active state: yellow background, black text
- Categories: All, Biryani, Pizza, Burgers, Chinese, South Indian, Desserts, Beverages, Kebabs, Pasta, Ice Cream, Rolls

### Food Card
- Food image (rounded top)
- Food name (bold)
- Restaurant name (gray)
- Rating with star icon
- Price with original/discount
- "Add to Cart" button
- Quick view icon
- Dietary badges (veg/non-veg/spicy)

### Cart Sidebar
- Slide-in panel
- Item list with quantity controls
- Remove item button
- Subtotal, delivery fee, taxes
- "Place Order" button
- Empty cart state

### Order Tracking Modal
- Order ID
- Status timeline (Confirmed → Preparing → Ready → Delivered)
- Estimated time countdown
- Order details summary

### Footer
- Logo and description
- Quick links
- Contact info
- Social media icons
- Copyright

## 5. Functionality Specification

### Core Features
1. **Browse Menu:** Filter by category, search by name
2. **Add to Cart:** Increment/decrement quantity, remove items
3. **Cart Management:** Persistent cart in localStorage
4. **Place Order:** Generate order ID, calculate totals
5. **Order Tracking:** Real-time status updates
6. **Search:** Filter food items by name
7. **Category Filter:** Filter by cuisine type
8. **Responsive Design:** Works on all devices

### Food Items (50+ items across categories)

**Biryani (8):**
1. Chicken Biryani, 2. Mutton Biryani, 3. Veg Biryani, 4. Egg Biryani, 5. Hyderabadi Biryani, 6. Dum Biryani, 7. Chicken 65 Biryani, 8. Prawns Biryani

**Pizza (8):**
1. Margherita, 2. Pepperoni, 3. Chicken Supreme, 4. Veggie Delight, 5. BBQ Chicken, 6. Mushroom, 7. Paneer Tikka, 8. Four Cheese

**Burgers (6):**
1. Classic Cheese Burger, 2. Chicken Burger, 3. Veggie Burger, 4. Bacon Burger, 5. Double Patty, 6. Crunch Burger

**Chinese (6):**
1. Chicken Fried Rice, 2. Veg Fried Rice, 3. Chicken Manchurian, 4. Veg Manchurian, 5. Spring Rolls, 6. Dim Sum

**South Indian (5):**
1. Masala Dosa, 2. Idli Sambar, 3. Uttapam, 4. Pongal, 5. Filter Coffee

**Desserts (5):**
1. Gulab Jamun, 2. Rasgulla, 3. Ice Cream (3 scoops), 4. Brownie, 5. Cheesecake

**Beverages (4):**
1. Coca Cola, 2. Sprite, 3. Mango Lassi, 4. Fresh Lime Soda

**Kebabs (4):**
1. Chicken Seekh Kebab, 2. Chicken Tikka, 3. Paneer Tikka, 4. Fish Tikka

**Pasta (4):**
1. White Sauce Pasta, 2. Red Sauce Pasta, 3. Chicken Pasta, 4. Veggie Pasta

**Ice Cream (3):**
1. Vanilla, 2. Chocolate, 3. Strawberry

**Rolls (3):**
1. Chicken Roll, 2. Egg Roll, 3. Veggie Roll

### Pricing Strategy
- Base prices: ₹99 - ₹499
- Discount: 10-30% off
- Delivery fee: ₹39 (free above ₹200)
- Platform fee: ₹19

### Order Status Flow
1. Order Placed (Yellow)
2. Confirmed (Blue)
3. Preparing (Orange)
4. Ready for Pickup (Green)
5. Out for Delivery (Purple)
6. Delivered (Green)

## 6. API Endpoints

### Backend Routes
- `GET /api/menu` - Get all food items
- `GET /api/menu/:id` - Get single item
- `GET /api/categories` - Get categories
- `GET /api/search?q=` - Search items
- `POST /api/orders` - Place order
- `GET /api/orders/:id` - Get order status

## 7. Acceptance Criteria

- [ ] Website loads with animated hero section
- [ ] All 50+ food items display correctly
- [ ] Category filtering works
- [ ] Search functionality works
- [ ] Add to cart updates badge count
- [ ] Cart sidebar opens/closes smoothly
- [ ] Quantity controls work
- [ ] Order placement generates ID
- [ ] Order tracking modal shows timeline
- [ ] Fully responsive on mobile/tablet/desktop
- [ ] Yellow accent color visible throughout
- [ ] Smooth animations on interactions
- [ ] No console errors on load
