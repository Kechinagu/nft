#!/bin/bash

# Sandstonecoin Installation Script

echo "======================================"
echo "Sandstonecoin Platform Setup"
echo "======================================"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✓ Node.js version: $(node -v)"
echo "✓ NPM version: $(npm -v)"
echo ""

# Install backend dependencies
echo "Installing backend dependencies..."
cd backend
npm install

if [ $? -eq 0 ]; then
    echo "✓ Backend dependencies installed"
else
    echo "❌ Failed to install backend dependencies"
    exit 1
fi

cd ..
echo ""

# Check MongoDB
echo "Checking MongoDB connection..."
if command -v mongosh &> /dev/null; then
    echo "✓ MongoDB CLI found"
else
    echo "⚠ MongoDB CLI not found. Make sure MongoDB is running on localhost:27017"
fi

echo ""
echo "======================================"
echo "Setup Complete!"
echo "======================================"
echo ""
echo "To start the application:"
echo ""
echo "1. Backend:"
echo "   cd backend"
echo "   npm start (production)"
echo "   npm run dev (development)"
echo ""
echo "2. Frontend:"
echo "   Open frontend/index.html in browser"
echo "   or run: npx http-server ./frontend -p 8000"
echo ""
echo "3. Access:"
echo "   Frontend: http://localhost:8000"
echo "   Backend: http://localhost:5000"
echo ""
