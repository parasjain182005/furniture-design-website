#!/bin/bash

echo "========================================"
echo "  Artisan Furniture Platform Starter"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "Node.js found: $(node --version)"
echo ""

# Backend setup
echo "========================================"
echo "  Installing Backend Dependencies..."
echo "========================================"
cd backend
if [ ! -d "node_modules" ]; then
    echo "Installing backend packages..."
    npm install
else
    echo "Backend dependencies already installed."
fi

# Frontend setup
echo ""
echo "========================================"
echo "  Installing Frontend Dependencies..."
echo "========================================"
cd ../frontend
if [ ! -d "node_modules" ]; then
    echo "Installing frontend packages (this may take 2-3 minutes)..."
    npm install
else
    echo "Frontend dependencies already installed."
fi

# Start backend
echo ""
echo "========================================"
echo "  Starting Backend Server..."
echo "========================================"
cd ../backend

# For Mac, use 'open -a Terminal' to start new terminal
# For Linux, try common terminal emulators
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    osascript -e 'tell application "Terminal" to do script "cd '"$(pwd)"' && echo \"Backend Server\" && npm start"'
else
    # Linux - try common terminals
    if command -v gnome-terminal &> /dev/null; then
        gnome-terminal -- bash -c "cd $(pwd) && echo 'Backend Server' && npm start; exec bash"
    elif command -v xterm &> /dev/null; then
        xterm -e "cd $(pwd) && echo 'Backend Server' && npm start" &
    else
        echo "Please manually run: cd backend && npm start"
    fi
fi

sleep 3

# Start frontend
echo ""
echo "========================================"
echo "  Starting Frontend App..."
echo "========================================"
cd ../frontend

if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    osascript -e 'tell application "Terminal" to do script "cd '"$(pwd)"' && echo \"Frontend App\" && npm start"'
else
    # Linux
    if command -v gnome-terminal &> /dev/null; then
        gnome-terminal -- bash -c "cd $(pwd) && echo 'Frontend App' && npm start; exec bash"
    elif command -v xterm &> /dev/null; then
        xterm -e "cd $(pwd) && echo 'Frontend App' && npm start" &
    else
        echo "Please manually run: cd frontend && npm start"
    fi
fi

echo ""
echo "========================================"
echo "  SUCCESS!"
echo "========================================"
echo ""
echo "Backend: http://localhost:3000"
echo "Frontend: http://localhost:3001"
echo ""
echo "Login with:"
echo "  Email: demo@artisan.com"
echo "  Password: demo123"
echo ""
echo "Keep all terminal windows open!"
echo ""
