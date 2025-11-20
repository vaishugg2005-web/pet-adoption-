# Database Integration Setup Guide

## Step 1: Install Dependencies
Run the following commands in PowerShell:

```powershell
# Navigate to your project directory
cd "c:\Users\karan\OneDrive\Desktop\PET"

# Install required packages
pip install -r requirements.txt
```

## Step 2: Run Migrations

```powershell
python manage.py makemigrations
python manage.py migrate
```

## Step 3: Create Media Directories

```powershell
# Create media folders
New-Item -ItemType Directory -Force -Path "media/avatars"
New-Item -ItemType Directory -Force -Path "media/pets"
New-Item -ItemType Directory -Force -Path "media/signatures"
New-Item -ItemType Directory -Force -Path "media/vaccination_certificates"
New-Item -ItemType Directory -Force -Path "media/vaccination_records"
New-Item -ItemType Directory -Force -Path "media/followup_responses"
```

## Step 4: Initialize Sample Data

```powershell
python manage.py init_db
```

This will create:
- 4 sample users (2 adopters, 1 owner, 1 shelter)
- 4 sample pets with images
- All necessary database tables

## Step 5: Create Admin User (Optional)

```powershell
python manage.py createsuperuser
```

Follow the prompts to create an admin account. You can then access the admin panel at:
`http://localhost:8000/admin/`

## Step 6: Run Development Server

```powershell
python manage.py runserver
```

The application will be available at: `http://localhost:8000/`

## API Endpoints

### Authentication
- POST `/api/login/` - Login user
- POST `/api/signup/` - Register new user
- GET `/api/logout/` - Logout user

### Pets
- GET `/api/pets/` - Get available pets (with filters)
- POST `/api/pets/add/` - Add new pet (Owner/Shelter only)

### Applications
- POST `/api/applications/submit/` - Submit adoption application
- GET `/api/applications/user/` - Get user's applications
- POST `/api/applications/approve/<id>/` - Approve application (Owner/Shelter)
- POST `/api/applications/reject/<id>/` - Reject application (Owner/Shelter)

### Assessment
- POST `/api/assessment/submit/` - Submit assessment results

### Agreement
- POST `/api/agreement/save/<id>/` - Save adoption agreement

### Follow-up
- POST `/api/followup/create/` - Create follow-up request (Owner/Shelter)
- POST `/api/followup/response/` - Submit follow-up response (Adopter)

### Profile
- GET `/api/profile/` - Get user profile
- POST `/api/profile/update/` - Update user profile

## Sample Login Credentials

**Adopter:**
- Email: adopter1@example.com
- Password: password123

**Pet Owner:**
- Email: owner1@example.com
- Password: password123

**Shelter:**
- Email: shelter1@example.com
- Password: password123

## Database Schema

The following tables will be created:

1. **UserProfile** - Extended user information with role (adopter/owner/shelter)
2. **Pet** - Pet listings with images and vaccination certificates
3. **AdoptionApplication** - Adoption applications with assessment results
4. **AdoptionAgreement** - Signed adoption agreements
5. **AdoptionCertificate** - Issued adoption certificates
6. **FollowupRequest** - Follow-up requests from owners
7. **FollowupResponse** - Adopter responses to follow-ups

## Features Implemented

✅ User authentication and authorization
✅ Role-based access control (Adopter, Owner, Shelter)
✅ Pet listing with images
✅ Adoption applications
✅ Assessment questionnaires
✅ Adoption agreements with digital signatures
✅ Follow-up requests and responses
✅ Vaccination certificate uploads
✅ Image file uploads (avatars, pets, signatures)
✅ Complete audit trail (created_at, updated_at)

## Next Steps

1. Replace the static JavaScript in `myapp/static/js/main.js` with API calls to these endpoints
2. Update the HTML forms to submit data to the API endpoints
3. Store authentication tokens in localStorage after login
4. Handle JWT tokens for stateless API authentication (optional)
