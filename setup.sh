#!/bin/bash

# Quizzizz Setup Script
# This script sets up the entire project for development

echo "🚀 Starting Quizzizz Setup..."
echo ""

# Check Node.js
echo "✓ Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v14+"
    exit 1
fi
echo "  Node version: $(node --version)"

# Check npm
echo "✓ Checking npm..."
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm v6+"
    exit 1
fi
echo "  npm version: $(npm --version)"

# Check MongoDB or Docker
echo "✓ Checking MongoDB setup..."
if command -v docker &> /dev/null && command -v docker-compose &> /dev/null; then
    echo "  Docker found - Will use docker-compose for MongoDB"
    DOCKER_AVAILABLE=true
elif command -v mongod &> /dev/null; then
    echo "  MongoDB found - Will use local MongoDB"
    DOCKER_AVAILABLE=false
else
    echo "⚠️  MongoDB not found locally. Install MongoDB or Docker to continue."
    exit 1
fi

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm run install-all

# Setup environment
echo ""
echo "⚙️  Setting up environment..."
if [ ! -f "server/.env" ]; then
    cp server/.env.example server/.env
    echo "  Created server/.env"
fi

# Create MongoDB setup instructions
echo ""
echo "🗄️  MongoDB Setup"
if [ "$DOCKER_AVAILABLE" = true ]; then
    echo "  To start MongoDB with Docker, run:"
    echo "  docker-compose up -d mongodb"
else
    echo "  To start MongoDB locally, run:"
    echo "  mongod"
fi

echo ""
echo "✅ Setup Complete!"
echo ""
echo "🎮 To start the application:"
echo "  npm run dev"
echo ""
echo "📖 For detailed instructions, see QUICK_START.md"
