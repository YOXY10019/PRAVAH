#!/bin/bash

echo "🚀 Setting up Navi Mumbai House Price Predictor..."

# Create data directory
echo "📁 Creating data directory..."
mkdir -p data

# Setup ML environment
echo "🤖 Setting up ML environment..."
cd ml
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
echo "✅ ML environment ready"

# Train model
echo "🎯 Training ML model..."
python train_model.py
deactivate
cd ..

# Setup backend
echo "🔧 Setting up backend..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
echo "✅ Backend ready"
deactivate
cd ..

# Setup frontend
echo "🎨 Setting up frontend..."
cd frontend
npm install
echo "✅ Frontend ready"
cd ..

echo ""
echo "✨ Setup complete!"
echo ""
echo "To run the application:"
echo ""
echo "1. Start backend (in terminal 1):"
echo "   cd backend"
echo "   source venv/bin/activate"
echo "   uvicorn main:app --reload"
echo ""
echo "2. Start frontend (in terminal 2):"
echo "   cd frontend"
echo "   npm run dev"
echo ""
echo "3. Open http://localhost:3000 in your browser"
echo ""
