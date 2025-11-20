# Quick Setup Script for PET Database Integration
# Run this script in PowerShell

Write-Host "====================================" -ForegroundColor Cyan
Write-Host "PET Database Setup Script" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

# Check if Python is installed
try {
    $pythonVersion = python --version
    Write-Host "Found Python: $pythonVersion" -ForegroundColor Green
}
catch {
    Write-Host "Error: Python is not installed or not in PATH" -ForegroundColor Red
    Exit 1
}

Write-Host "[1/5] Installing dependencies..." -ForegroundColor Yellow
pip install -r requirements.txt
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to install dependencies" -ForegroundColor Red
    Exit 1
}

Write-Host "[2/5] Creating database migrations..." -ForegroundColor Yellow
python manage.py makemigrations
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to create migrations" -ForegroundColor Red
    Exit 1
}

Write-Host "[3/5] Applying migrations..." -ForegroundColor Yellow
python manage.py migrate
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to apply migrations" -ForegroundColor Red
    Exit 1
}

Write-Host "[4/5] Creating media directories..." -ForegroundColor Yellow
@(
    "media/avatars",
    "media/pets",
    "media/signatures",
    "media/vaccination_certificates",
    "media/vaccination_records",
    "media/followup_responses"
) | ForEach-Object {
    if (!(Test-Path $_)) {
        New-Item -ItemType Directory -Force -Path $_ | Out-Null
        Write-Host "Created directory: $_" -ForegroundColor Green
    }
}

Write-Host "[5/5] Initializing sample data..." -ForegroundColor Yellow
python manage.py init_db
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to initialize sample data" -ForegroundColor Red
    Exit 1
}

Write-Host ""
Write-Host "====================================" -ForegroundColor Green
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "====================================" -ForegroundColor Green
Write-Host ""
Write-Host "Your database is ready!" -ForegroundColor Green
Write-Host ""
Write-Host "To start the development server, run:" -ForegroundColor Cyan
Write-Host "  python manage.py runserver" -ForegroundColor White
Write-Host ""
Write-Host "Sample Login Credentials:" -ForegroundColor Yellow
Write-Host "  Adopter: adopter1@example.com / password123" -ForegroundColor White
Write-Host "  Owner: owner1@example.com / password123" -ForegroundColor White
Write-Host "  Shelter: shelter1@example.com / password123" -ForegroundColor White
Write-Host ""
Write-Host "Access the application at: http://localhost:8000/" -ForegroundColor Cyan
Write-Host "Access admin at: http://localhost:8000/admin/" -ForegroundColor Cyan
Write-Host ""
