import express from 'express';
import cors from 'cors';
import { initDb } from './database.mjs';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = 'your-secret-key-change-in-production';

app.use(cors());
app.use(express.json());

let db;

// Initialize database
initDb().then(database => {
  db = database;
  console.log('✅ Database connected');
  // CHANGED: Database name from foodpanda.db to fooddelivery.db
  console.log('📁 Database location:', path.resolve('backend/fooddelivery.db'));
  seedData();
});

// Seed initial data
const seedData = async () => {
  try {
    const count = await db.get('SELECT COUNT(*) as count FROM restaurants');
    if (count.count === 0) {
      console.log('🌱 Seeding database...');
      
      // Seed categories
      await db.run(`INSERT INTO categories (name, icon) VALUES 
        ('All', '🍽️'), ('Fast Food', '🍔'), ('Pizza', '🍕'), 
        ('Sushi', '🍣'), ('Indian', '🍛'), ('Healthy', '🥗')`);
      
      // Seed restaurants
      await db.run(`INSERT INTO restaurants (name, cuisine, rating, delivery_time, delivery_fee, min_order, image, banner) VALUES 
        ('Burger King', 'Fast Food, Burgers', 4.5, '30-45 min', '2.99', '10', 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800 ', 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=1200 '),
        ('Pizza Hut', 'Pizza, Italian', 4.3, '40-55 min', '3.99', '15', 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=800 ', 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=1200 '),
        ('Sushi Master', 'Japanese, Sushi', 4.7, '25-40 min', '4.99', '20', 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800 ', 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1200 ')`);

      // Seed menu items
      await db.run(`INSERT INTO menu_items (restaurant_id, name, price, description, category, image) VALUES 
        (1, 'Whopper', 8.99, 'Flame-grilled beef patty with fresh veggies and mayo', 'Burgers', 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400 '),
        (1, 'Chicken Fries', 5.99, 'Crispy chicken fries with BBQ dipping sauce', 'Sides', 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400 '),
        (1, 'Onion Rings', 3.99, 'Golden crispy onion rings', 'Sides', 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400 '),
        (2, 'Pepperoni Pizza', 14.99, 'Classic pepperoni with mozzarella cheese', 'Pizza', 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400 '),
        (2, 'Margherita', 12.99, 'Fresh tomatoes, mozzarella, and basil', 'Pizza', 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400 '),
        (3, 'Salmon Roll', 16.99, 'Fresh salmon with avocado and rice', 'Sushi', 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400 ')`);
      
      console.log('✅ Database seeded successfully');
    } else {
      console.log('📊 Database already has data:', count.count, 'restaurants');
    }
    
    // Debug: Show current menu items
    const menuItems = await db.all('SELECT id, name, restaurant_id FROM menu_items LIMIT 5');
    console.log('📋 Available menu items:', menuItems);
    
  } catch (error) {
    console.error('❌ Seed error:', error);
  }
};

// Auth middleware
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Auth routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name, phone } = req.body;
    
    const existingUser = await db.get('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUser) return res.status(400).json({ error: 'Email already registered' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await db.run(
      'INSERT INTO users (email, password, name, phone) VALUES (?, ?, ?, ?)',
      [email, hashedPassword, name, phone]
    );
    
    const token = jwt.sign({ userId: result.lastID }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: result.lastID, email, name, phone } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await db.get('SELECT * FROM users WHERE email = ?', [email]);
    
    if (!user || !await bcrypt.compare(password, user.password)) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ 
      token, 
      user: { id: user.id, email: user.email, name: user.name, phone: user.phone } 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/auth/me', authMiddleware, async (req, res) => {
  try {
    const user = await db.get('SELECT id, email, name, phone, address FROM users WHERE id = ?', [req.userId]);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get categories
app.get('/api/categories', async (req, res) => {
  try {
    const categories = await db.all('SELECT * FROM categories ORDER BY id');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get restaurants
app.get('/api/restaurants', async (req, res) => {
  try {
    const { category, search } = req.query;
    let query = 'SELECT * FROM restaurants WHERE 1=1';
    const params = [];

    if (category && category !== 'All') {
      query += ' AND cuisine LIKE ?';
      params.push(`%${category}%`);
    }

    if (search) {
      query += ' AND (name LIKE ? OR cuisine LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY rating DESC';
    const restaurants = await db.all(query, params);
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single restaurant
app.get('/api/restaurants/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const restaurant = await db.get('SELECT * FROM restaurants WHERE id = ?', [id]);
    
    if (!restaurant) return res.status(404).json({ error: 'Restaurant not found' });

    const menu = await db.all('SELECT * FROM menu_items WHERE restaurant_id = ?', [id]);
    res.json({ ...restaurant, menu });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========== DEBUG ORDER ENDPOINT ==========
app.post('/api/orders', authMiddleware, async (req, res) => {
  try {
    console.log('📥 Received order data:', JSON.stringify(req.body, null, 2));
    const { items, total_amount } = req.body;
    const userId = req.userId;
    
    console.log('👤 User ID:', userId);
    console.log('🛒 Items count:', items?.length);
    console.log('💰 Total:', total_amount);
    
    // Check if items exist
    if (!items || items.length === 0) {
      throw new Error('No items in cart');
    }

    const user = await db.get('SELECT id, name, phone, address FROM users WHERE id = ?', [userId]);
    console.log('👤 User data from DB:', user);
    
    if (!user) {
      throw new Error('User not found in database');
    }

    const address = user.address || user.phone || 'Pickup';
    console.log('📍 Using address:', address);

    // Insert order
    const orderResult = await db.run(
      `INSERT INTO orders (user_id, customer_name, customer_phone, address, total_amount, status) 
       VALUES (?, ?, ?, ?, ?, 'pending')`,
      [userId, user.name, user.phone || 'N/A', address, total_amount]
    );

    console.log('📝 Order created with ID:', orderResult.lastID);
    console.log('📦 Inserting', items.length, 'items...');

    // Insert items one by one
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      console.log(`📦 Item ${i + 1}:`, JSON.stringify(item));
      
      // Check if menu item exists in DB (foreign key constraint)
      const menuItem = await db.get('SELECT id, name FROM menu_items WHERE id = ?', [item.id]);
      if (!menuItem) {
        console.warn(`⚠️ Warning: Menu item ID ${item.id} not found in DB, but will try to insert anyway`);
      } else {
        console.log(`✅ Menu item found: ${menuItem.name}`);
      }

      try {
        await db.run(
          `INSERT INTO order_items (order_id, menu_item_id, quantity, price_at_time) 
           VALUES (?, ?, ?, ?)`,
          [orderResult.lastID, item.id, item.quantity || 1, item.price]
        );
        console.log(`✅ Item ${i + 1} inserted`);
      } catch (itemError) {
        console.error(`❌ Failed to insert item ${i + 1}:`, itemError.message);
        throw itemError;
      }
    }

    console.log('✅ Order saved successfully! Order ID:', orderResult.lastID);
    res.json({ success: true, orderId: orderResult.lastID, message: 'Order placed successfully' });
  } catch (error) {
    console.error('❌ ORDER ERROR:', error.message);
    console.error('Stack:', error.stack);
    res.status(500).json({ error: error.message, stack: error.stack });
  }
});

// Get User Orders (protected)
app.get('/api/orders', authMiddleware, async (req, res) => {
  try {
    const orders = await db.all(
      `SELECT o.*, 
        json_group_array(
          json_object(
            'id', oi.id,
            'menu_item_id', oi.menu_item_id,
            'quantity', oi.quantity,
            'price_at_time', oi.price_at_time,
            'item_name', mi.name
          )
        ) as items
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       LEFT JOIN menu_items mi ON oi.menu_item_id = mi.id
       WHERE o.user_id = ?
       GROUP BY o.id
       ORDER BY o.created_at DESC`,
      [req.userId]
    );
    
    // Parse the JSON string for each order
    const parsedOrders = orders.map(order => ({
      ...order,
      items: JSON.parse(order.items || '[]')
    }));
    
    res.json(parsedOrders);
  } catch (error) {
    console.error('❌ GET ORDERS ERROR:', error);
    res.status(500).json({ error: error.message });
  }
});

// Debug endpoint to check orders
app.get('/api/debug/orders', async (req, res) => {
  try {
    const orders = await db.all('SELECT * FROM orders ORDER BY id DESC LIMIT 5');
    const orderItems = await db.all('SELECT * FROM order_items ORDER BY id DESC LIMIT 10');
    res.json({ 
      ordersCount: orders.length,
      recentOrders: orders,
      recentItems: orderItems
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log('');
  // CHANGED: Updated server startup message
  console.log('🚀 Food Delivery Server running on port', PORT);
  console.log('');
  console.log('📌 API Endpoints:');
  console.log('   POST http://localhost:' + PORT + '/api/auth/register');
  console.log('   POST http://localhost:' + PORT + '/api/auth/login');
  console.log('   GET  http://localhost:' + PORT + '/api/restaurants');
  console.log('   POST http://localhost:' + PORT + '/api/orders (protected)');
  console.log('   GET  http://localhost:' + PORT + '/api/debug/orders');
  console.log('');
});