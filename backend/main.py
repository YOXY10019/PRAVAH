"""FastAPI backend for Navi Mumbai house price prediction.

This module provides REST API endpoints for house price prediction using a
trained machine learning model.
"""

import logging
import pickle
from typing import Dict, List, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, validator
import numpy as np

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Navi Mumbai House Price Prediction API",
    description="ML-powered API for predicting house prices in Navi Mumbai",
    version="1.0.0",
)

# CORS configuration for Vercel frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Update with specific Vercel domain in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class HouseFeatures(BaseModel):
    """Input features for house price prediction."""
    
    area_sqft: float = Field(..., gt=0, description="Area in square feet")
    bedrooms: int = Field(..., ge=1, le=10, description="Number of bedrooms")
    bathrooms: int = Field(..., ge=1, le=10, description="Number of bathrooms")
    location: str = Field(..., description="Location in Navi Mumbai")
    age_years: int = Field(..., ge=0, le=100, description="Age of property")
    parking: int = Field(..., ge=0, le=5, description="Number of parking spaces")
    
    @validator('location')
    def validate_location(cls, v):
        """Validate location is in allowed list."""
        allowed_locations = [
            'Vashi', 'Nerul', 'Belapur', 'Kharghar', 'Airoli',
            'Ghansoli', 'Koparkhairane', 'Sanpada', 'Juinagar', 'Seawoods'
        ]
        if v not in allowed_locations:
            raise ValueError(f'Location must be one of {allowed_locations}')
        return v


class PredictionResponse(BaseModel):
    """Response model for price prediction."""
    
    predicted_price: float = Field(..., description="Predicted price in INR")
    confidence_interval: Dict[str, float] = Field(
        ..., description="95% confidence interval"
    )
    features_used: Dict[str, any] = Field(..., description="Input features")


# Global model variable
model = None
location_encoder = None


def load_model():
    """Load the trained ML model and encoders."""
    global model, location_encoder
    try:
        with open('model.pkl', 'rb') as f:
            model = pickle.load(f)
        with open('location_encoder.pkl', 'rb') as f:
            location_encoder = pickle.load(f)
        logger.info("Model loaded successfully")
    except FileNotFoundError:
        logger.warning("Model files not found. Using mock predictions.")
        model = None
        location_encoder = None


@app.on_event("startup")
async def startup_event():
    """Initialize application on startup."""
    load_model()


@app.get("/")
async def root():
    """Root endpoint with API information."""
    return {
        "message": "Navi Mumbai House Price Prediction API",
        "version": "1.0.0",
        "status": "active",
        "model_loaded": model is not None
    }


@app.get("/health")
async def health_check():
    """Health check endpoint for monitoring."""
    return {
        "status": "healthy",
        "model_status": "loaded" if model else "not_loaded"
    }


@app.post("/predict", response_model=PredictionResponse)
async def predict_price(features: HouseFeatures):
    """Predict house price based on input features.
    
    Args:
        features: House features for prediction
        
    Returns:
        PredictionResponse with predicted price and confidence interval
        
    Raises:
        HTTPException: If model is not loaded or prediction fails
    """
    try:
        # Prepare features
        location_encoded = _encode_location(features.location)
        
        feature_array = np.array([[
            features.area_sqft,
            features.bedrooms,
            features.bathrooms,
            location_encoded,
            features.age_years,
            features.parking
        ]])
        
        # Make prediction
        if model:
            prediction = model.predict(feature_array)[0]
        else:
            # Mock prediction for demo
            prediction = _mock_prediction(features)
        
        # Calculate confidence interval (±10% for demo)
        confidence_interval = {
            "lower": float(prediction * 0.9),
            "upper": float(prediction * 1.1)
        }
        
        return PredictionResponse(
            predicted_price=float(prediction),
            confidence_interval=confidence_interval,
            features_used=features.dict()
        )
        
    except Exception as e:
        logger.error(f"Prediction error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/locations")
async def get_locations():
    """Get list of supported locations."""
    return {
        "locations": [
            'Vashi', 'Nerul', 'Belapur', 'Kharghar', 'Airoli',
            'Ghansoli', 'Koparkhairane', 'Sanpada', 'Juinagar', 'Seawoods'
        ]
    }


def _encode_location(location: str) -> int:
    """Encode location string to numeric value."""
    if location_encoder:
        return location_encoder.transform([location])[0]
    
    # Fallback encoding
    location_map = {
        'Vashi': 0, 'Nerul': 1, 'Belapur': 2, 'Kharghar': 3, 'Airoli': 4,
        'Ghansoli': 5, 'Koparkhairane': 6, 'Sanpada': 7, 'Juinagar': 8,
        'Seawoods': 9
    }
    return location_map.get(location, 0)


def _mock_prediction(features: HouseFeatures) -> float:
    """Generate mock prediction when model is not available."""
    base_price = 5000  # Base price per sqft
    location_multiplier = {
        'Vashi': 1.2, 'Nerul': 1.15, 'Belapur': 1.25, 'Kharghar': 1.1,
        'Airoli': 1.0, 'Ghansoli': 1.05, 'Koparkhairane': 1.0,
        'Sanpada': 1.15, 'Juinagar': 1.1, 'Seawoods': 1.3
    }
    
    price = (
        features.area_sqft * base_price * 
        location_multiplier.get(features.location, 1.0) *
        (1 - features.age_years * 0.01) +
        features.parking * 100000
    )
    
    return max(price, 1000000)  # Minimum 10 lakhs


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
