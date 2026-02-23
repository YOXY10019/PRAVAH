# Quick Start Guide

## Prerequisites

- Python 3.11+
- Node.js 18+
- npm or yarn

## Automated Setup (Recommended)

### Linux/Mac:
```bash
chmod +x setup.sh
./setup.sh
```

### Windows:
```bash
setup.bat
```

## Manual Setup

### 1. Train ML Model

```bash
cd ml
pip install -r requirements.txt
python train_model.py
cd ..
```

This creates:
- `backend/model.pkl`
- `backend/location_encoder.pkl`
- `data/navi_mumbai_houses.csv`

### 2. Setup Backend

```bash
cd backend
pip install -r requirements.txt
```

### 3. Setup Frontend

```bash
cd frontend
npm install
```

## Running the Application

### Terminal 1 - Backend:
```bash
cd backend
uvicorn main:app --reload
```

Backend runs at: http://localhost:8000
API docs: http://localhost:8000/docs

### Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

Frontend runs at: http://localhost:3000

## Testing

### Test Backend API:
```bash
cd backend
python test_api.py
```

### Test Frontend:
Open http://localhost:3000 and:
1. Enter property details
2. Click "Predict Price"
3. View prediction results

## Troubleshooting

### TypeScript Errors in Frontend

If you see TypeScript errors, run:
```bash
cd frontend
npm install
```

The errors will resolve once dependencies are installed.

### Model Not Found

If backend shows "model not found", ensure you ran:
```bash
cd ml
python train_model.py
```

### Port Already in Use

Backend (8000):
```bash
# Linux/Mac
lsof -ti:8000 | xargs kill -9

# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

Frontend (3000):
```bash
# Linux/Mac
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## Next Steps

- See [README.md](README.md) for full documentation
- See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment guide
- Customize locations in `ml/train_model.py`
- Adjust model parameters for better accuracy
- Customize UI in `frontend/components/`

## Support

For issues or questions:
1. Check the logs in terminal
2. Visit http://localhost:8000/docs for API documentation
3. Check browser console for frontend errors
