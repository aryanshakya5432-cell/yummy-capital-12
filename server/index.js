const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors({
  origin: process.env.ALLOWED_ORIGIN || '*',
  credentials: true
}));
app.use(express.json());

const menuItems = [
  // Biryani
  { id: 1, name: 'Chicken Biryani', category: 'Biryani', restaurant: 'Biryani House', rating: 4.8, price: 249, originalPrice: 329, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400', veg: false, spicy: true, badge: 'Bestseller' },
  { id: 2, name: 'Mutton Biryani', category: 'Biryani', restaurant: 'Biryani House', rating: 4.7, price: 349, originalPrice: 449, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400', veg: false, spicy: true, badge: 'Popular' },
  { id: 3, name: 'Veg Biryani', category: 'Biryani', restaurant: 'Green Bowl', rating: 4.5, price: 179, originalPrice: 229, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400', veg: true, spicy: false, badge: '' },
  { id: 4, name: 'Egg Biryani', category: 'Biryani', restaurant: 'Biryani House', rating: 4.4, price: 199, originalPrice: 259, image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400', veg: false, spicy: false, badge: '' },
  { id: 5, name: 'Hyderabadi Biryani', category: 'Biryani', restaurant: 'Nawab Kitchen', rating: 4.9, price: 299, originalPrice: 399, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400', veg: false, spicy: true, badge: 'Chef Special' },
  { id: 6, name: 'Dum Biryani', category: 'Biryani', restaurant: 'Nawab Kitchen', rating: 4.6, price: 279, originalPrice: 349, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400', veg: false, spicy: true, badge: '' },
  { id: 7, name: 'Chicken 65 Biryani', category: 'Biryani', restaurant: 'Spice Route', rating: 4.7, price: 289, originalPrice: 369, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400', veg: false, spicy: true, badge: '' },
  { id: 8, name: 'Prawns Biryani', category: 'Biryani', restaurant: 'Coastal Kitchen', rating: 4.8, price: 399, originalPrice: 499, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400', veg: false, spicy: true, badge: 'Premium' },
  // Pizza
  { id: 9, name: 'Margherita Pizza', category: 'Pizza', restaurant: 'Pizza Roma', rating: 4.5, price: 199, originalPrice: 249, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400', veg: true, spicy: false, badge: 'Classic' },
  { id: 10, name: 'Pepperoni Pizza', category: 'Pizza', restaurant: 'Pizza Roma', rating: 4.7, price: 299, originalPrice: 379, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400', veg: false, spicy: false, badge: 'Bestseller' },
  { id: 11, name: 'Chicken Supreme', category: 'Pizza', restaurant: 'Pizza Roma', rating: 4.6, price: 329, originalPrice: 419, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', veg: false, spicy: false, badge: '' },
  { id: 12, name: 'Veggie Delight', category: 'Pizza', restaurant: 'Green Bowl', rating: 4.4, price: 229, originalPrice: 299, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400', veg: true, spicy: false, badge: '' },
  { id: 13, name: 'BBQ Chicken Pizza', category: 'Pizza', restaurant: 'Pizza Roma', rating: 4.8, price: 349, originalPrice: 449, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400', veg: false, spicy: false, badge: 'Popular' },
  { id: 14, name: 'Mushroom Pizza', category: 'Pizza', restaurant: 'Funghi House', rating: 4.3, price: 249, originalPrice: 319, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400', veg: true, spicy: false, badge: '' },
  { id: 15, name: 'Paneer Tikka Pizza', category: 'Pizza', restaurant: 'Desi Pizza', rating: 4.6, price: 279, originalPrice: 359, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', veg: true, spicy: true, badge: '' },
  { id: 16, name: 'Four Cheese Pizza', category: 'Pizza', restaurant: 'Pizza Roma', rating: 4.9, price: 399, originalPrice: 499, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400', veg: true, spicy: false, badge: 'Premium' },
  // Burgers
  { id: 17, name: 'Classic Cheese Burger', category: 'Burgers', restaurant: 'Burger Nation', rating: 4.5, price: 149, originalPrice: 199, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', veg: false, spicy: false, badge: 'Classic' },
  { id: 18, name: 'Chicken Burger', category: 'Burgers', restaurant: 'Burger Nation', rating: 4.6, price: 169, originalPrice: 219, image: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?w=400', veg: false, spicy: false, badge: '' },
  { id: 19, name: 'Veggie Burger', category: 'Burgers', restaurant: 'Green Bowl', rating: 4.3, price: 129, originalPrice: 169, image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400', veg: true, spicy: false, badge: '' },
  { id: 20, name: 'Bacon Burger', category: 'Burgers', restaurant: 'Burger Nation', rating: 4.7, price: 199, originalPrice: 259, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', veg: false, spicy: false, badge: 'Popular' },
  { id: 21, name: 'Double Patty Burger', category: 'Burgers', restaurant: 'Burger Nation', rating: 4.8, price: 249, originalPrice: 319, image: 'https://images.unsplash.com/photo-1551782450-17144efb9c50?w=400', veg: false, spicy: false, badge: 'Loaded' },
  { id: 22, name: 'Crunch Burger', category: 'Burgers', restaurant: 'Crispy Bites', rating: 4.5, price: 179, originalPrice: 229, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400', veg: false, spicy: true, badge: '' },
  // Chinese
  { id: 23, name: 'Chicken Fried Rice', category: 'Chinese', restaurant: 'Dragon Palace', rating: 4.4, price: 179, originalPrice: 229, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400', veg: false, spicy: false, badge: '' },
  { id: 24, name: 'Veg Fried Rice', category: 'Chinese', restaurant: 'Dragon Palace', rating: 4.3, price: 149, originalPrice: 199, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400', veg: true, spicy: false, badge: '' },
  { id: 25, name: 'Chicken Manchurian', category: 'Chinese', restaurant: 'Dragon Palace', rating: 4.6, price: 199, originalPrice: 259, image: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400', veg: false, spicy: true, badge: 'Bestseller' },
  { id: 26, name: 'Veg Manchurian', category: 'Chinese', restaurant: 'Dragon Palace', rating: 4.4, price: 169, originalPrice: 219, image: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400', veg: true, spicy: true, badge: '' },
  { id: 27, name: 'Spring Rolls', category: 'Chinese', restaurant: 'Dragon Palace', rating: 4.5, price: 129, originalPrice: 169, image: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=400', veg: true, spicy: false, badge: '' },
  { id: 28, name: 'Dim Sum', category: 'Chinese', restaurant: 'Yum Cha', rating: 4.7, price: 219, originalPrice: 279, image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400', veg: false, spicy: false, badge: 'Premium' },
  // South Indian
  { id: 29, name: 'Masala Dosa', category: 'South Indian', restaurant: 'Udupi Delights', rating: 4.7, price: 99, originalPrice: 129, image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400', veg: true, spicy: false, badge: 'Classic' },
  { id: 30, name: 'Idli Sambar', category: 'South Indian', restaurant: 'Udupi Delights', rating: 4.5, price: 79, originalPrice: 99, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400', veg: true, spicy: false, badge: '' },
  { id: 31, name: 'Uttapam', category: 'South Indian', restaurant: 'Udupi Delights', rating: 4.4, price: 109, originalPrice: 139, image: 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=400', veg: true, spicy: false, badge: '' },
  { id: 32, name: 'Pongal', category: 'South Indian', restaurant: 'Madras Cafe', rating: 4.6, price: 89, originalPrice: 119, image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=400', veg: true, spicy: false, badge: '' },
  { id: 33, name: 'Filter Coffee', category: 'South Indian', restaurant: 'Madras Cafe', rating: 4.8, price: 49, originalPrice: 69, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400', veg: true, spicy: false, badge: 'Must Try' },
  // Desserts
  { id: 34, name: 'Gulab Jamun', category: 'Desserts', restaurant: 'Sweet Shop', rating: 4.8, price: 99, originalPrice: 129, image: 'https://images.unsplash.com/photo-1666190000-a8f8c2d1765a?w=400', veg: true, spicy: false, badge: 'Classic' },
  { id: 35, name: 'Rasgulla', category: 'Desserts', restaurant: 'Sweet Shop', rating: 4.6, price: 89, originalPrice: 119, image: 'https://images.unsplash.com/photo-1666190000-a8f8c2d1765a?w=400', veg: true, spicy: false, badge: '' },
  { id: 36, name: 'Ice Cream 3 Scoops', category: 'Desserts', restaurant: 'Frozen Dreams', rating: 4.7, price: 149, originalPrice: 199, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400', veg: true, spicy: false, badge: 'Popular' },
  { id: 37, name: 'Brownie', category: 'Desserts', restaurant: 'The Bakehouse', rating: 4.9, price: 129, originalPrice: 169, image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400', veg: true, spicy: false, badge: 'Bestseller' },
  { id: 38, name: 'Cheesecake', category: 'Desserts', restaurant: 'The Bakehouse', rating: 4.8, price: 179, originalPrice: 229, image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400', veg: true, spicy: false, badge: '' },
  // Beverages
  { id: 39, name: 'Coca Cola', category: 'Beverages', restaurant: 'Any Store', rating: 4.3, price: 49, originalPrice: 60, image: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=400', veg: true, spicy: false, badge: '' },
  { id: 40, name: 'Sprite', category: 'Beverages', restaurant: 'Any Store', rating: 4.2, price: 49, originalPrice: 60, image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400', veg: true, spicy: false, badge: '' },
  { id: 41, name: 'Mango Lassi', category: 'Beverages', restaurant: 'Desi Drinks', rating: 4.7, price: 89, originalPrice: 119, image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400', veg: true, spicy: false, badge: 'Must Try' },
  { id: 42, name: 'Fresh Lime Soda', category: 'Beverages', restaurant: 'Desi Drinks', rating: 4.5, price: 69, originalPrice: 89, image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400', veg: true, spicy: false, badge: '' },
  // Kebabs
  { id: 43, name: 'Chicken Seekh Kebab', category: 'Kebabs', restaurant: 'Grill Masters', rating: 4.7, price: 229, originalPrice: 299, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400', veg: false, spicy: true, badge: 'Bestseller' },
  { id: 44, name: 'Chicken Tikka', category: 'Kebabs', restaurant: 'Grill Masters', rating: 4.8, price: 249, originalPrice: 319, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400', veg: false, spicy: true, badge: 'Popular' },
  { id: 45, name: 'Paneer Tikka', category: 'Kebabs', restaurant: 'Green Grill', rating: 4.6, price: 199, originalPrice: 259, image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400', veg: true, spicy: true, badge: '' },
  { id: 46, name: 'Fish Tikka', category: 'Kebabs', restaurant: 'Coastal Kitchen', rating: 4.7, price: 279, originalPrice: 359, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400', veg: false, spicy: true, badge: '' },
  // Pasta
  { id: 47, name: 'White Sauce Pasta', category: 'Pasta', restaurant: 'Pasta Villa', rating: 4.5, price: 189, originalPrice: 249, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400', veg: true, spicy: false, badge: '' },
  { id: 48, name: 'Red Sauce Pasta', category: 'Pasta', restaurant: 'Pasta Villa', rating: 4.4, price: 179, originalPrice: 229, image: 'https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=400', veg: true, spicy: false, badge: '' },
  { id: 49, name: 'Chicken Pasta', category: 'Pasta', restaurant: 'Pasta Villa', rating: 4.6, price: 229, originalPrice: 299, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400', veg: false, spicy: false, badge: 'Popular' },
  { id: 50, name: 'Veggie Pasta', category: 'Pasta', restaurant: 'Green Bowl', rating: 4.3, price: 169, originalPrice: 219, image: 'https://images.unsplash.com/photo-1598866594230-a7c12756260f?w=400', veg: true, spicy: false, badge: '' },
  // Ice Cream
  { id: 51, name: 'Vanilla Ice Cream', category: 'Ice Cream', restaurant: 'Frozen Dreams', rating: 4.5, price: 99, originalPrice: 129, image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400', veg: true, spicy: false, badge: 'Classic' },
  { id: 52, name: 'Chocolate Ice Cream', category: 'Ice Cream', restaurant: 'Frozen Dreams', rating: 4.7, price: 109, originalPrice: 139, image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400', veg: true, spicy: false, badge: 'Bestseller' },
  { id: 53, name: 'Strawberry Ice Cream', category: 'Ice Cream', restaurant: 'Frozen Dreams', rating: 4.6, price: 109, originalPrice: 139, image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400', veg: true, spicy: false, badge: '' },
  // Rolls
  { id: 54, name: 'Chicken Roll', category: 'Rolls', restaurant: 'Roll Stop', rating: 4.5, price: 119, originalPrice: 149, image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400', veg: false, spicy: true, badge: '' },
  { id: 55, name: 'Egg Roll', category: 'Rolls', restaurant: 'Roll Stop', rating: 4.4, price: 99, originalPrice: 129, image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400', veg: false, spicy: false, badge: '' },
  { id: 56, name: 'Veggie Roll', category: 'Rolls', restaurant: 'Roll Stop', rating: 4.3, price: 89, originalPrice: 119, image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400', veg: true, spicy: false, badge: '' },
];

const orders = {};

app.get('/api/menu', (req, res) => {
  res.json(menuItems);
});

app.get('/api/menu/:id', (req, res) => {
  const item = menuItems.find(i => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ error: 'Item not found' });
  res.json(item);
});

app.get('/api/categories', (req, res) => {
  const cats = ['All', ...new Set(menuItems.map(i => i.category))];
  res.json(cats);
});

app.get('/api/search', (req, res) => {
  const q = (req.query.q || '').toLowerCase();
  const results = menuItems.filter(i => i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q));
  res.json(results);
});

app.post('/api/orders', (req, res) => {
  const { items, total } = req.body;
  const orderId = 'YC' + Date.now().toString().slice(-6);
  orders[orderId] = {
    id: orderId,
    items,
    total,
    status: 'Order Placed',
    statusIndex: 0,
    createdAt: new Date(),
  };
  // Auto-advance status
  const statuses = ['Order Placed', 'Confirmed', 'Preparing', 'Ready for Pickup', 'Out for Delivery', 'Delivered'];
  let idx = 0;
  const advance = () => {
    idx++;
    if (idx < statuses.length && orders[orderId]) {
      orders[orderId].status = statuses[idx];
      orders[orderId].statusIndex = idx;
      setTimeout(advance, 15000);
    }
  };
  setTimeout(advance, 10000);
  res.json({ orderId, status: 'Order Placed' });
});

app.get('/api/orders/:id', (req, res) => {
  const order = orders[req.params.id];
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🍔 Yummy Capital server running on port ${PORT}`));
