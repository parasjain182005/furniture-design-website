# 🚀 INSTALLATION GUIDE
## Artisan Furniture Platform - Complete Setup Instructions

Follow these steps carefully to get your furniture design platform running.

---

## ⚡ QUICK START (5 Minutes)

### Step 1: Extract the ZIP file
Extract `furniture-platform-complete.zip` to your desired location.

### Step 2: Install Backend
```bash
# Open terminal/command prompt
# Navigate to backend folder
cd furniture-platform-complete/backend

# Install dependencies
npm install

# Start the backend server
npm start
```

✅ You should see:
```
╔═══════════════════════════════════════════╗
║   Artisan Furniture Platform API Server  ║
║   Server running on: http://localhost:3000║
╚═══════════════════════════════════════════╝
```

**⚠️ IMPORTANT: Keep this terminal window open!**

### Step 3: Install Frontend (New Terminal)
```bash
# Open a NEW terminal/command prompt window
# Navigate to frontend folder
cd furniture-platform-complete/frontend

# Install dependencies (this may take 2-3 minutes)
npm install

# Start the React app
npm start
```

✅ Browser will automatically open at `http://localhost:3001`

### Step 4: Login and Design!
- **Email:** demo@artisan.com
- **Password:** demo123

🎉 **That's it! You're ready to design furniture in 3D!**

---

## 📋 DETAILED INSTALLATION

### Prerequisites

Before you begin, make sure you have:

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/
   - Check version: `node --version`
   - Check npm version: `npm --version`

2. **A code editor** (optional but recommended)
   - VS Code: https://code.visualstudio.com/

3. **Modern web browser**
   - Chrome, Firefox, Safari, or Edge

---

## 🖥️ Windows Installation

### 1. Install Node.js
1. Download Node.js installer from https://nodejs.org/
2. Run the installer (.msi file)
3. Follow the installation wizard (accept defaults)
4. Restart your computer

### 2. Verify Installation
Open Command Prompt (Win+R, type `cmd`, press Enter):
```cmd
node --version
npm --version
```

### 3. Extract ZIP
1. Right-click `furniture-platform-complete.zip`
2. Click "Extract All..."
3. Choose destination folder
4. Click "Extract"

### 4. Start Backend
```cmd
cd furniture-platform-complete\backend
npm install
npm start
```

### 5. Start Frontend (New CMD Window)
```cmd
cd furniture-platform-complete\frontend
npm install
npm start
```

---

## 🍎 Mac Installation

### 1. Install Node.js
**Option A: Official Installer**
1. Download from https://nodejs.org/
2. Open the .pkg file
3. Follow installation wizard

**Option B: Homebrew (if installed)**
```bash
brew install node
```

### 2. Verify Installation
Open Terminal:
```bash
node --version
npm --version
```

### 3. Extract ZIP
Double-click `furniture-platform-complete.zip` to extract.

### 4. Start Backend
```bash
cd furniture-platform-complete/backend
npm install
npm start
```

### 5. Start Frontend (New Terminal Tab)
```bash
cd furniture-platform-complete/frontend
npm install
npm start
```

---

## 🐧 Linux Installation

### 1. Install Node.js

**Ubuntu/Debian:**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

**Fedora:**
```bash
sudo dnf install nodejs
```

### 2. Verify Installation
```bash
node --version
npm --version
```

### 3. Extract ZIP
```bash
unzip furniture-platform-complete.zip
cd furniture-platform-complete
```

### 4. Start Backend
```bash
cd backend
npm install
npm start
```

### 5. Start Frontend (New Terminal)
```bash
cd frontend
npm install
npm start
```

---

## 🔧 TROUBLESHOOTING

### Problem: "npm: command not found"
**Solution:** Node.js is not installed or not in PATH
- Reinstall Node.js
- Restart your terminal/command prompt
- Restart your computer

### Problem: "EACCES: permission denied"
**Solution (Mac/Linux):**
```bash
sudo chown -R $USER /usr/local/lib/node_modules
```

### Problem: "Port 3000 already in use"
**Solution:** Another app is using port 3000
- Stop other applications
- Or change port in `backend/server.js`:
  ```javascript
  const PORT = 3001; // Change to any available port
  ```

### Problem: "Port 3001 already in use" (Frontend)
**Solution:** React is trying to use occupied port
- The terminal will ask: "Would you like to run on another port?"
- Type `Y` and press Enter

### Problem: Browser doesn't open automatically
**Solution:** Manually open browser
- Go to: http://localhost:3001

### Problem: "Network error" on login
**Solution:** Backend is not running
- Make sure backend terminal is still running
- Check backend is on port 3000: http://localhost:3000/api/furniture
- Restart backend server

### Problem: 3D scene not loading
**Solution:** 
- Clear browser cache (Ctrl+Shift+Delete)
- Try a different browser
- Check browser console for errors (F12)

---

## 📁 PROJECT STRUCTURE

```
furniture-platform-complete/
├── backend/
│   ├── server.js          # Main server file
│   └── package.json       # Backend dependencies
│
├── frontend/
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── src/
│   │   ├── App.js         # Main React component
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Global styles
│   └── package.json       # Frontend dependencies
│
├── INSTALLATION.md        # This file
└── README.md              # Project documentation
```

---

## 🎯 WHAT TO DO AFTER INSTALLATION

1. **Login** with demo credentials
2. **Browse** the furniture gallery
3. **Click** "Customize" on any item
4. **Design** in 3D:
   - Rotate furniture automatically
   - Change materials and colors
   - Adjust dimensions
   - Save your designs
5. **Create** a new account
6. **Explore** the API at http://localhost:3000/api/furniture

---

## 🛑 HOW TO STOP THE SERVERS

### Backend:
- In the backend terminal, press `Ctrl+C`

### Frontend:
- In the frontend terminal, press `Ctrl+C`
- Type `Y` when asked to confirm

---

## 🚀 PRODUCTION DEPLOYMENT

For deploying to production:

1. **Backend:**
   - Use a real database (MongoDB, PostgreSQL)
   - Set secure JWT_SECRET environment variable
   - Enable HTTPS
   - Deploy to: Heroku, AWS, DigitalOcean, etc.

2. **Frontend:**
   ```bash
   cd frontend
   npm run build
   ```
   - Deploy the `build/` folder to: Netlify, Vercel, AWS S3, etc.

---

## 📞 SUPPORT

### Common Issues:
- Check backend is running on port 3000
- Check frontend is running on port 3001
- Make sure both terminals are open
- Clear browser cache if UI doesn't update

### Test Backend:
Open http://localhost:3000/api/furniture in browser
- Should see JSON with furniture data

### Test Frontend:
Open http://localhost:3001 in browser
- Should see login page

---

## ✅ CHECKLIST

Before asking for help, verify:

- [ ] Node.js is installed (`node --version`)
- [ ] npm is installed (`npm --version`)
- [ ] Backend dependencies installed (`npm install` in backend/)
- [ ] Frontend dependencies installed (`npm install` in frontend/)
- [ ] Backend server is running (port 3000)
- [ ] Frontend server is running (port 3001)
- [ ] Both terminal windows are open
- [ ] Browser is accessing http://localhost:3001
- [ ] No firewall blocking ports 3000 or 3001

---

## 🎨 DEMO CREDENTIALS

```
Email: demo@artisan.com
Password: demo123
```

---

**Enjoy designing beautiful furniture! 🪑✨**

Need help? Check the README.md for more details.
