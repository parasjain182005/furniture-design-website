const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());

// In-memory database (replace with real database in production)
const database = {
  users: [
    {
      id: 1,
      name: 'Demo User',
      email: 'demo@artisan.com',
      password: '$2a$10$YourHashedPasswordHere' // demo123
    }
  ],
  furniture: [
    {
      id: 1,
      name: 'Modern Lounge Chair',
      type: 'chair',
      description: 'A sleek, contemporary chair with ergonomic design and premium comfort.',
      basePrice: 599,
      category: 'seating',
      materials: ['wood', 'fabric', 'metal'],
      dimensions: { width: 80, height: 90, depth: 85 },
      inStock: true
    },
    {
      id: 2,
      name: 'Scandinavian Dining Table',
      type: 'table',
      description: 'Minimalist design with solid wood construction for timeless elegance.',
      basePrice: 1299,
      category: 'dining',
      materials: ['wood'],
      dimensions: { width: 200, height: 75, depth: 100 },
      inStock: true
    },
    {
      id: 3,
      name: 'Luxury Sectional Sofa',
      type: 'sofa',
      description: 'Spacious L-shaped sofa with plush cushioning and premium upholstery.',
      basePrice: 2499,
      category: 'living-room',
      materials: ['fabric', 'wood'],
      dimensions: { width: 280, height: 85, depth: 180 },
      inStock: true
    },
    {
      id: 4,
      name: 'Executive Office Chair',
      type: 'chair',
      description: 'Professional ergonomic chair with lumbar support and adjustable features.',
      basePrice: 799,
      category: 'office',
      materials: ['leather', 'metal'],
      dimensions: { width: 70, height: 120, depth: 70 },
      inStock: true
    },
    {
      id: 5,
      name: 'Artisan Coffee Table',
      type: 'table',
      description: 'Handcrafted coffee table with unique wood grain patterns.',
      basePrice: 699,
      category: 'living-room',
      materials: ['wood', 'glass'],
      dimensions: { width: 120, height: 45, depth: 70 },
      inStock: true
    },
    {
      id: 6,
      name: 'Contemporary Accent Chair',
      type: 'chair',
      description: 'Bold design statement piece with velvet upholstery.',
      basePrice: 499,
      category: 'living-room',
      materials: ['fabric', 'wood'],
      dimensions: { width: 75, height: 85, depth: 80 },
      inStock: true
    }
  ],
  designs: []
};

// Initialize demo user password
bcrypt.hash('demo123', 10).then(hash => {
  database.users[0].password = hash;
});

// Authentication Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ success: false, message: 'Access denied' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ success: false, message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// ==================== AUTH ROUTES ====================

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const existingUser = database.users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email already registered'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      id: database.users.length + 1,
      name,
      email,
      password: hashedPassword
    };

    database.users.push(newUser);

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'Registration successful',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration'
    });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    const user = database.users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
});

app.get('/api/auth/verify', authenticateToken, (req, res) => {
  const user = database.users.find(u => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  res.json({
    success: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  });
});

// ==================== FURNITURE ROUTES ====================

app.get('/api/furniture', (req, res) => {
  try {
    const { category, minPrice, maxPrice, search } = req.query;
    
    let filteredFurniture = [...database.furniture];

    if (category) {
      filteredFurniture = filteredFurniture.filter(f => f.category === category);
    }

    if (minPrice) {
      filteredFurniture = filteredFurniture.filter(f => f.basePrice >= parseInt(minPrice));
    }
    if (maxPrice) {
      filteredFurniture = filteredFurniture.filter(f => f.basePrice <= parseInt(maxPrice));
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filteredFurniture = filteredFurniture.filter(f => 
        f.name.toLowerCase().includes(searchLower) ||
        f.description.toLowerCase().includes(searchLower)
      );
    }

    res.json({
      success: true,
      furniture: filteredFurniture,
      total: filteredFurniture.length
    });
  } catch (error) {
    console.error('Get furniture error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching furniture'
    });
  }
});

app.get('/api/furniture/:id', (req, res) => {
  try {
    const furniture = database.furniture.find(f => f.id === parseInt(req.params.id));
    
    if (!furniture) {
      return res.status(404).json({
        success: false,
        message: 'Furniture not found'
      });
    }

    res.json({
      success: true,
      furniture
    });
  } catch (error) {
    console.error('Get furniture error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching furniture'
    });
  }
});

// ==================== DESIGN ROUTES ====================

app.post('/api/designs/save', authenticateToken, (req, res) => {
  try {
    const { furnitureId, customization } = req.body;

    const furniture = database.furniture.find(f => f.id === furnitureId);
    if (!furniture) {
      return res.status(404).json({
        success: false,
        message: 'Furniture not found'
      });
    }

    const newDesign = {
      id: database.designs.length + 1,
      userId: req.user.id,
      furnitureId,
      customization,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    database.designs.push(newDesign);

    res.json({
      success: true,
      message: 'Design saved successfully',
      design: newDesign
    });
  } catch (error) {
    console.error('Save design error:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving design'
    });
  }
});

app.get('/api/designs', authenticateToken, (req, res) => {
  try {
    const userDesigns = database.designs
      .filter(d => d.userId === req.user.id)
      .map(design => ({
        ...design,
        furniture: database.furniture.find(f => f.id === design.furnitureId)
      }));

    res.json({
      success: true,
      designs: userDesigns,
      total: userDesigns.length
    });
  } catch (error) {
    console.error('Get designs error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching designs'
    });
  }
});

app.get('/api/user/profile', authenticateToken, (req, res) => {
  try {
    const user = database.users.find(u => u.id === req.user.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching profile'
    });
  }
});

// ==================== SERVER ====================

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║   Artisan Furniture Platform API Server                  ║
║                                                           ║
║   Server running on: http://localhost:${PORT}              ║
║                                                           ║
║   Demo Credentials:                                       ║
║   Email: demo@artisan.com                                ║
║   Password: demo123                                      ║
╚═══════════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
