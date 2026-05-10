# 📋 QUICK REFERENCE CARD

## 🚀 ONE-CLICK START

### Windows
Double-click: `START.bat`

### Mac/Linux
```bash
./START.sh
```

---

## 📝 MANUAL START

### Terminal 1 - Backend
```bash
cd backend
npm install    # First time only
npm start
```

### Terminal 2 - Frontend  
```bash
cd frontend
npm install    # First time only
npm start
```

---

## 🔑 LOGIN

```
Email:    demo@artisan.com
Password: demo123
```

---

## 🌐 URLs

- Frontend: http://localhost:3001
- Backend:  http://localhost:3000
- API Test: http://localhost:3000/api/furniture

---

## ⌨️ COMMON COMMANDS

### Stop Servers
Press `Ctrl+C` in each terminal

### Restart Backend
```bash
cd backend
npm start
```

### Restart Frontend
```bash
cd frontend
npm start
```

### Clear Cache
```bash
# Backend
cd backend
rm -rf node_modules
npm install

# Frontend
cd frontend
rm -rf node_modules
npm install
```

---

## 🛠️ TROUBLESHOOTING

### "Port already in use"
- Kill process on port 3000/3001
- Or change port in server.js

### "Cannot find module"
```bash
npm install
```

### "Network error"
- Check backend is running
- Visit: http://localhost:3000/api/furniture

### Clear Browser Cache
- Press: Ctrl+Shift+Delete
- Or: Cmd+Shift+Delete (Mac)

---

## 📁 FILE LOCATIONS

```
backend/server.js     - API server
frontend/src/App.js   - Main React app
```

---

## 🎨 FEATURES

✅ User Authentication
✅ 3D Furniture Viewer
✅ Material Customization
✅ Color Picker
✅ Dimension Scaling
✅ Design Saving
✅ Auto Rotation

---

## 📞 NEED HELP?

1. Read INSTALLATION.md
2. Check README.md
3. View browser console (F12)
4. Verify both servers running

---

**Keep both terminal windows open while using the app!**
