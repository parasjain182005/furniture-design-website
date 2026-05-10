# 🪑 Artisan Furniture Studio
## Online Custom Furniture Design and 3D Visualization Platform

A full-stack web application that lets users design and customize furniture in stunning 3D, with real-time visualization and interactive controls.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-green.svg)
![React](https://img.shields.io/badge/react-18.2.0-61dafb.svg)
![License](https://img.shields.io/badge/license-MIT-orange.svg)

---

## ✨ Features

### 🔐 Authentication System
- User registration and login
- JWT-based secure authentication
- Password hashing with bcrypt
- Session persistence

### 🏠 Home Page
- Elegant furniture gallery
- 6 pre-loaded furniture items (chairs, tables, sofa)
- Category filtering
- Search functionality
- Responsive design

### 🎨 3D Visualization
- Real-time 3D rendering with Three.js
- Interactive camera controls
- Auto-rotation mode
- Professional lighting and shadows
- Realistic materials and textures

### ⚙️ Customization Options
- **Materials:** Oak, Walnut, Maple, Steel, Brass, Fabric (8 options)
- **Colors:** Custom color picker with hex input
- **Dimensions:** Adjustable width, height, and depth
- Real-time preview
- Price calculation

### 💾 Design Management
- Save custom designs
- View saved designs
- User profile management

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. **Backend Setup**
   ```bash
   cd backend
   npm install
   npm start
   ```
   Server runs on `http://localhost:3000`

2. **Frontend Setup** (New Terminal)
   ```bash
   cd frontend
   npm install
   npm start
   ```
   App opens at `http://localhost:3001`

3. **Login**
   - Email: `demo@artisan.com`
   - Password: `demo123`

📖 **For detailed installation instructions, see [INSTALLATION.md](INSTALLATION.md)**

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Verify JWT token

### Furniture
- `GET /api/furniture` - Get all furniture
- `GET /api/furniture/:id` - Get single furniture item

### Designs (Authenticated)
- `POST /api/designs/save` - Save new design
- `GET /api/designs` - Get user's designs
- `GET /api/user/profile` - Get user profile

---

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI framework
- **Three.js r128** - 3D rendering engine
- **Tailwind CSS** - Styling
- **Google Fonts** - Typography (Playfair Display, Crimson Pro)

### Backend
- **Node.js** - Runtime
- **Express 4** - Web framework
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin support

---

## 📁 Project Structure

```
furniture-platform-complete/
│
├── backend/
│   ├── server.js              # Express server & API
│   └── package.json           # Backend dependencies
│
├── frontend/
│   ├── public/
│   │   └── index.html         # HTML template
│   ├── src/
│   │   ├── App.js             # Main React component
│   │   ├── index.js           # Entry point
│   │   └── index.css          # Global styles
│   └── package.json           # Frontend dependencies
│
├── INSTALLATION.md            # Detailed setup guide
└── README.md                  # This file
```

---

## 🎨 Design System

### Color Palette
- **Primary:** Amber (#d97706, #b45309)
- **Background:** Warm gradients (#1a1410, #2d2419)
- **Neutrals:** Grays and beiges

### Typography
- **Headings:** Playfair Display (serif, luxury)
- **Body:** Crimson Pro (readable, elegant)
- **UI Elements:** Inter (clean, modern)

### UI Philosophy
- Editorial-inspired design
- Warm, sophisticated aesthetic
- Generous white space
- Smooth transitions
- Tactile interactions

---

## 💡 How It Works

### 1. User Authentication
- Users register or login
- JWT tokens stored in localStorage
- Tokens sent with authenticated requests

### 2. Browse Furniture
- Fetch furniture catalog from API
- Display in responsive grid
- Filter by category or search

### 3. 3D Visualization
- Three.js creates 3D scene
- Furniture rendered with realistic materials
- Camera and lighting setup
- Real-time customization updates

### 4. Customization
- Select material preset
- Pick custom colors
- Adjust dimensions with sliders
- Changes update 3D model instantly

### 5. Save Designs
- Send customization data to API
- Store with user ID
- Retrieve later from database

---

## 🔒 Security Features

- Password hashing with bcrypt (10 rounds)
- JWT tokens with 7-day expiration
- CORS enabled for cross-origin requests
- Input validation on all endpoints
- SQL injection prevention (uses objects, not SQL)

---

## 🌟 Screenshots

### Login Page
Elegant dark-themed authentication with split-screen design

### Home Gallery
Browse furniture collection with beautiful card-based layout

### 3D Visualizer
Interactive 3D scene with customization panel

---

## 📊 Database Schema

### Users
```javascript
{
  id: Number,
  name: String,
  email: String,
  password: String (hashed)
}
```

### Furniture
```javascript
{
  id: Number,
  name: String,
  type: String,        // 'chair', 'table', 'sofa'
  description: String,
  basePrice: Number,
  category: String,
  materials: Array,
  dimensions: Object,
  inStock: Boolean
}
```

### Designs
```javascript
{
  id: Number,
  userId: Number,
  furnitureId: Number,
  customization: {
    material: String,
    color: String,
    dimensions: {
      width: Number,
      height: Number,
      depth: Number
    }
  },
  createdAt: String,
  updatedAt: String
}
```

---

## 🚧 Roadmap / Future Features

- [ ] Load custom 3D models (.glb, .obj)
- [ ] Multiple camera angles/presets
- [ ] Screenshot/export functionality
- [ ] Shopping cart and checkout
- [ ] Order history
- [ ] Admin panel
- [ ] Email notifications
- [ ] Social sharing
- [ ] AR visualization (mobile)
- [ ] Real-time collaboration
- [ ] Advanced textures and materials
- [ ] Room visualization
- [ ] Custom dimensions input
- [ ] Price calculator based on size
- [ ] User reviews and ratings

---

## ⚠️ Known Limitations

- In-memory database (data resets on server restart)
- Basic geometric 3D models (can be replaced with .glb)
- No file upload for textures yet
- Single user session (no multi-device sync)
- No payment integration

---

## 🔧 Configuration

### Change API Port
Edit `backend/server.js`:
```javascript
const PORT = 3000; // Change to your preferred port
```

Update `frontend/src/App.js`:
```javascript
const API_URL = 'http://localhost:3000/api';
```

### Change JWT Secret
Edit `backend/server.js`:
```javascript
const JWT_SECRET = 'your-super-secure-secret-key';
```

---

## 🏭 Production Deployment

### Backend
1. Replace in-memory DB with MongoDB/PostgreSQL
2. Set JWT_SECRET as environment variable
3. Enable HTTPS
4. Add rate limiting
5. Set up logging
6. Deploy to Heroku/AWS/DigitalOcean

### Frontend
1. Build: `npm run build`
2. Serve static files
3. Update API_URL to production URL
4. Deploy to Netlify/Vercel/AWS S3

---

## 🤝 Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📝 License

MIT License - Free to use for personal or commercial projects

---

## 🙏 Credits

- **Three.js** - 3D graphics library
- **React** - UI framework
- **Express** - Backend framework
- **Tailwind CSS** - Styling utilities
- **Google Fonts** - Beautiful typography

---

## 📧 Support

For issues or questions:
- Check [INSTALLATION.md](INSTALLATION.md) for setup help
- Review API endpoints in `backend/server.js`
- Check browser console for errors (F12)

---

## 🎯 Demo Credentials

```
Email: demo@artisan.com
Password: demo123
```

---

**Built with ❤️ for furniture designers and enthusiasts**

🪑 Happy Designing! ✨
