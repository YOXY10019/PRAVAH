# Navi Mumbai House Price Predictor

A production-ready machine learning application for predicting house prices in Navi Mumbai using FastAPI backend and Next.js frontend.

## Features

- 🤖 ML-powered price predictions using Random Forest/Gradient Boosting
- ⚡ Fast and responsive Next.js frontend with Tailwind CSS
- 🚀 RESTful API built with FastAPI
- 📊 Real-time predictions with confidence intervals
- 🎨 Modern, accessible UI following Google's Material Design principles
- 🔒 Production-ready with proper error handling and validation
- 📦 Deployment-ready for Render (backend) and Vercel (frontend)

## Project Structure

```
├── backend/          # FastAPI backend
│   ├── main.py      # API endpoints
│   ├── requirements.txt
│   ├── Dockerfile
│   └── render.yaml  # Render deployment config
├── frontend/         # Next.js frontend
│   ├── app/         # Next.js 14 app directory
│   ├── components/  # React components
│   └── package.json
├── ml/              # ML model training
│   ├── train_model.py
│   └── requirements.txt
└── data/            # Dataset storage
```

## Quick Start

### 1. Train the ML Model

```bash
cd ml
pip install -r requirements.txt
python train_model.py
```

This generates:
- `backend/model.pkl` - Trained model
- `backend/location_encoder.pkl` - Location encoder
- `data/navi_mumbai_houses.csv` - Training dataset

### 2. Run Backend (FastAPI)

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs at: http://localhost:8000
API docs: http://localhost:8000/docs

### 3. Run Frontend (Next.js)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: http://localhost:3000

## Deployment

### Backend (Render)

1. Push code to GitHub
2. Create new Web Service on Render
3. Connect your repository
4. Render will auto-detect `render.yaml`
5. Set environment variables:
   - `PYTHON_VERSION=3.11.0`
   - `ENVIRONMENT=production`

### Frontend (Vercel)

1. Push code to GitHub
2. Import project on Vercel
3. Set root directory to `frontend`
4. Add environment variable:
   - `NEXT_PUBLIC_API_URL=https://your-backend.onrender.com`
5. Deploy

## API Endpoints

### `POST /predict`
Predict house price based on features.

**Request:**
```json
{
  "area_sqft": 1200,
  "bedrooms": 2,
  "bathrooms": 2,
  "location": "Vashi",
  "age_years": 5,
  "parking": 1
}
```

**Response:**
```json
{
  "predicted_price": 7500000,
  "confidence_interval": {
    "lower": 6750000,
    "upper": 8250000
  },
  "features_used": {...}
}
```

### `GET /locations`
Get list of supported locations.

### `GET /health`
Health check endpoint.

## Supported Locations

- Vashi
- Nerul
- Belapur
- Kharghar
- Airoli
- Ghansoli
- Koparkhairane
- Sanpada
- Juinagar
- Seawoods

## Technology Stack

### Backend
- FastAPI - Modern Python web framework
- Scikit-learn - ML model training
- Pydantic - Data validation
- Uvicorn - ASGI server

### Frontend
- Next.js 14 - React framework
- TypeScript - Type safety
- Tailwind CSS - Styling
- Axios - HTTP client
- Lucide React - Icons

## Development Guidelines

This project follows Google's Python and TypeScript style guides:

- Type hints for all Python functions
- Comprehensive docstrings
- Proper error handling
- Input validation with Pydantic
- Responsive design with accessibility
- Clean component architecture

## Model Details

- Algorithm: Random Forest / Gradient Boosting (best performer selected)
- Features: Area, bedrooms, bathrooms, location, age, parking
- Training: 80/20 train-test split
- Evaluation: MAE, RMSE, R² score
- Confidence intervals: ±10% of predicted price

## Environment Variables

### Backend
```
ENVIRONMENT=production
ALLOWED_ORIGINS=https://your-frontend.vercel.app
LOG_LEVEL=INFO
```

### Frontend
```
NEXT_PUBLIC_API_URL=https://your-backend.onrender.com
```

## License"

MIT

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request
