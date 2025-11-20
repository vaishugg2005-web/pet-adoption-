@echo off
REM Quick Setup Script for PET Database Integration

echo ====================================
echo PET Database Setup Script
echo ====================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo Error: Python is not installed or not in PATH
    pause
    exit /b 1
)

echo [1/5] Installing dependencies...
pip install -r requirements.txt
if errorlevel 1 (
    echo Error: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo [2/5] Creating database migrations...
python manage.py makemigrations
if errorlevel 1 (
    echo Error: Failed to create migrations
    pause
    exit /b 1
)

echo.
echo [3/5] Applying migrations...
python manage.py migrate
if errorlevel 1 (
    echo Error: Failed to apply migrations
    pause
    exit /b 1
)

echo.
echo [4/5] Creating media directories...
if not exist "media\avatars" mkdir media\avatars
if not exist "media\pets" mkdir media\pets
if not exist "media\signatures" mkdir media\signatures
if not exist "media\vaccination_certificates" mkdir media\vaccination_certificates
if not exist "media\vaccination_records" mkdir media\vaccination_records
if not exist "media\followup_responses" mkdir media\followup_responses

echo.
echo [5/5] Initializing sample data...
python manage.py init_db
if errorlevel 1 (
    echo Error: Failed to initialize sample data
    pause
    exit /b 1
)

echo.
echo ====================================
echo Setup Complete!
echo ====================================
echo.
echo Your database is ready!
echo.
echo To start the development server, run:
echo   python manage.py runserver
echo.
echo Sample Login Credentials:
echo   Adopter: adopter1@example.com / password123
echo   Owner: owner1@example.com / password123
echo   Shelter: shelter1@example.com / password123
echo.
echo Access the application at: http://localhost:8000/
echo Access admin at: http://localhost:8000/admin/
echo.
pause
