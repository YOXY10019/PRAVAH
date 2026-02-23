@echo off
echo Setting up Navi Mumbai House Price Predictor...

REM Create data directory
echo Creating data directory...
if not exist data mkdir data

REM Setup ML environment
echo Setting up ML environment...
cd ml
python -m venv venv
call venv\Scripts\activate
pip install -r requirements.txt
echo ML environment ready

REM Train model
echo Training ML model...
python train_model.py
call venv\Scripts\deactivate
cd ..

REM Setup backend
echo Setting up backend...
cd backend
python -m venv venv
call venv\Scripts\activate
pip install -r requirements.txt
echo Backend ready
call venv\Scripts\deactivate
cd ..

REM Setup frontend
echo Setting up frontend...
cd frontend
call npm install
echo Frontend ready
cd ..

echo.
echo Setup complete!
echo.
echo To run the application:
echo.
echo 1. Start backend (in terminal 1):
echo    cd backend
echo    venv\Scripts\activate
echo    uvicorn main:app --reload
echo.
echo 2. Start frontend (in terminal 2):
echo    cd frontend
echo    npm run dev
echo.
echo 3. Open http://localhost:3000 in your browser
echo.
pause
