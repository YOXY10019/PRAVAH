"""Test script for API endpoints."""

import requests
import json

BASE_URL = "http://localhost:8000"


def test_health():
    """Test health endpoint."""
    response = requests.get(f"{BASE_URL}/health")
    print("Health Check:", response.json())


def test_locations():
    """Test locations endpoint."""
    response = requests.get(f"{BASE_URL}/locations")
    print("Locations:", response.json())


def test_prediction():
    """Test prediction endpoint."""
    payload = {
        "area_sqft": 1200,
        "bedrooms": 2,
        "bathrooms": 2,
        "location": "Vashi",
        "age_years": 5,
        "parking": 1
    }
    
    response = requests.post(f"{BASE_URL}/predict", json=payload)
    print("Prediction:", json.dumps(response.json(), indent=2))


if __name__ == "__main__":
    print("Testing API endpoints...\n")
    test_health()
    print()
    test_locations()
    print()
    test_prediction()
