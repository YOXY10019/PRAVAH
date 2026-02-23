"""Train machine learning model for house price prediction.

This module handles data preprocessing, model training, and evaluation
for the Navi Mumbai house price prediction system.
"""

import logging
import pickle
from typing import Tuple

import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


def generate_synthetic_data(n_samples: int = 1000) -> pd.DataFrame:
    """Generate synthetic house price data for Navi Mumbai.
    
    Args:
        n_samples: Number of samples to generate
        
    Returns:
        DataFrame with synthetic house data
    """
    np.random.seed(42)
    
    locations = [
        'Vashi', 'Nerul', 'Belapur', 'Kharghar', 'Airoli',
        'Ghansoli', 'Koparkhairane', 'Sanpada', 'Juinagar', 'Seawoods'
    ]
    
    location_base_prices = {
        'Vashi': 6000, 'Nerul': 5800, 'Belapur': 6500, 'Kharghar': 5500,
        'Airoli': 5000, 'Ghansoli': 5200, 'Koparkhairane': 5000,
        'Sanpada': 5800, 'Juinagar': 5500, 'Seawoods': 6800
    }
    
    data = []
    for _ in range(n_samples):
        location = np.random.choice(locations)
        area_sqft = np.random.randint(500, 2500)
        bedrooms = np.random.randint(1, 5)
        bathrooms = np.random.randint(1, 4)
        age_years = np.random.randint(0, 30)
        parking = np.random.randint(0, 3)
        
        # Calculate price with some noise
        base_price = location_base_prices[location]
        price = (
            area_sqft * base_price *
            (1 - age_years * 0.01) +
            parking * 100000 +
            np.random.normal(0, 200000)
        )
        price = max(price, 1000000)  # Minimum price
        
        data.append({
            'area_sqft': area_sqft,
            'bedrooms': bedrooms,
            'bathrooms': bathrooms,
            'location': location,
            'age_years': age_years,
            'parking': parking,
            'price': price
        })
    
    return pd.DataFrame(data)


def preprocess_data(df: pd.DataFrame) -> Tuple[np.ndarray, np.ndarray, LabelEncoder]:
    """Preprocess data for model training.
    
    Args:
        df: Raw dataframe
        
    Returns:
        Tuple of (features, target, location_encoder)
    """
    # Encode location
    location_encoder = LabelEncoder()
    df['location_encoded'] = location_encoder.fit_transform(df['location'])
    
    # Prepare features and target
    feature_columns = [
        'area_sqft', 'bedrooms', 'bathrooms',
        'location_encoded', 'age_years', 'parking'
    ]
    
    X = df[feature_columns].values
    y = df['price'].values
    
    return X, y, location_encoder


def train_and_evaluate_models(X_train, X_test, y_train, y_test):
    """Train multiple models and select the best one.
    
    Args:
        X_train: Training features
        X_test: Test features
        y_train: Training target
        y_test: Test target
        
    Returns:
        Best trained model
    """
    models = {
        'Linear Regression': LinearRegression(),
        'Random Forest': RandomForestRegressor(
            n_estimators=100,
            max_depth=15,
            random_state=42,
            n_jobs=-1
        ),
        'Gradient Boosting': GradientBoostingRegressor(
            n_estimators=100,
            max_depth=5,
            random_state=42
        )
    }
    
    best_model = None
    best_score = float('-inf')
    
    for name, model in models.items():
        logger.info(f"Training {name}...")
        model.fit(X_train, y_train)
        
        # Evaluate
        y_pred = model.predict(X_test)
        mae = mean_absolute_error(y_test, y_pred)
        rmse = np.sqrt(mean_squared_error(y_test, y_pred))
        r2 = r2_score(y_test, y_pred)
        
        logger.info(f"{name} - MAE: {mae:.2f}, RMSE: {rmse:.2f}, R²: {r2:.4f}")
        
        if r2 > best_score:
            best_score = r2
            best_model = model
            best_model_name = name
    
    logger.info(f"Best model: {best_model_name} (R²: {best_score:.4f})")
    return best_model


def main():
    """Main training pipeline."""
    logger.info("Starting model training pipeline...")
    
    # Generate data
    logger.info("Generating synthetic data...")
    df = generate_synthetic_data(n_samples=2000)
    logger.info(f"Generated {len(df)} samples")
    
    # Save dataset
    df.to_csv('../data/navi_mumbai_houses.csv', index=False)
    logger.info("Dataset saved to ../data/navi_mumbai_houses.csv")
    
    # Preprocess
    logger.info("Preprocessing data...")
    X, y, location_encoder = preprocess_data(df)
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    logger.info(f"Train size: {len(X_train)}, Test size: {len(X_test)}")
    
    # Train models
    best_model = train_and_evaluate_models(X_train, X_test, y_train, y_test)
    
    # Save model and encoder
    with open('../backend/model.pkl', 'wb') as f:
        pickle.dump(best_model, f)
    logger.info("Model saved to ../backend/model.pkl")
    
    with open('../backend/location_encoder.pkl', 'wb') as f:
        pickle.dump(location_encoder, f)
    logger.info("Location encoder saved to ../backend/location_encoder.pkl")
    
    logger.info("Training pipeline completed successfully!")


if __name__ == "__main__":
    main()
