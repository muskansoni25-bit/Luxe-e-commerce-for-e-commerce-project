#!/bin/bash
# LUXE E-Commerce — Quick Start Script
echo ""
echo "🛍  LUXE E-Commerce"
echo "===================="
echo ""

cd "$(dirname "$0")/backend"

if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install from https://nodejs.org"
    exit 1
fi

echo "📦 Installing dependencies..."
npm install --silent

echo "🚀 Starting server..."
echo ""
echo "  ✓ Shop:   http://localhost:5000"
echo "  ✓ API:    http://localhost:5000/api"
echo ""
echo "  Demo login: demo@shop.com / password123"
echo "  Admin login: admin@shop.com / password123"
echo ""
echo "Press Ctrl+C to stop"
echo ""

node server.js
