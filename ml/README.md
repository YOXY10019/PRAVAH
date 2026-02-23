# ML Model Training

## Setup

```bash
pip install -r requirements.txt
```

## Train Model

```bash
python train_model.py
```

This will:
1. Generate synthetic training data (2000 samples)
2. Train multiple ML models (Linear Regression, Random Forest, Gradient Boosting)
3. Select best performing model
4. Save model and encoders to `../backend/`

## Output Files

- `../backend/model.pkl` - Trained model
- `../backend/location_encoder.pkl` - Location encoder
- `../data/navi_mumbai_houses.csv` - Training dataset

## Model Performance

Expected metrics:
- R² Score: >0.90
- MAE: <500,000 INR
- RMSE: <700,000 INR
