# Complete Database Integration Guide

## What Has Been Setup

### 1. **Database Models** (models.py)
- **UserProfile**: Stores user information including role, phone, address, avatar
  - Roles: adopter, owner, shelter
  - Preferences for adopters
  - Shelter info for owners/shelters

- **Pet**: All pet information including images and vaccination certificates
  - Supports 4 species: dog, cat, rabbit, bird
  - Image uploads
  - Vaccination certificates (images/PDFs)

- **AdoptionApplication**: Adoption applications with assessment results
  - Tracks application status (pending, approved, rejected, completed)
  - Stores assessment scores and answers
  - Links applicant to pet

- **AdoptionAgreement**: Digital adoption agreements with signatures

- **AdoptionCertificate**: Generated certificates for completed adoptions

- **FollowupRequest**: Follow-up requests created by owners/shelters

- **FollowupResponse**: Adopter responses with images and documents

### 2. **API Views** (views.py)
All views have been implemented with proper authentication and authorization:

- User authentication (login, signup, logout)
- Pet management (list, add, filter)
- Application management (submit, approve, reject)
- Assessment submission
- Agreement handling
- Follow-up management
- User profile management

### 3. **URL Routes** (urls.py)
RESTful API endpoints for all operations

### 4. **Admin Panel** (admin.py)
Django admin interface for managing all data

## Step-by-Step Setup Instructions

### Step 1: Install Dependencies

```powershell
cd "c:\Users\karan\OneDrive\Desktop\PET"
pip install -r requirements.txt
```

### Step 2: Create Database Tables

```powershell
python manage.py makemigrations
python manage.py migrate
```

This creates all necessary tables in the SQLite database.

### Step 3: Create Directory Structure

```powershell
# Create media directories for file uploads
New-Item -ItemType Directory -Force -Path "media/avatars"
New-Item -ItemType Directory -Force -Path "media/pets"
New-Item -ItemType Directory -Force -Path "media/signatures"
New-Item -ItemType Directory -Force -Path "media/vaccination_certificates"
New-Item -ItemType Directory -Force -Path "media/vaccination_records"
New-Item -ItemType Directory -Force -Path "media/followup_responses"
```

### Step 4: Initialize Sample Data

```powershell
python manage.py init_db
```

This command will:
- Create 4 sample users (2 adopters, 1 owner, 1 shelter)
- Create 4 sample pets with images from the web
- Populate all necessary initial data

### Step 5: Start Development Server

```powershell
python manage.py runserver
```

Access the application at: `http://localhost:8000/`

### Step 6: (Optional) Create Admin User

```powershell
python manage.py createsuperuser
```

Then access admin at: `http://localhost:8000/admin/`

## How to Use

### User Registration

**Frontend:**
```javascript
fetch('/api/signup/', {
    method: 'POST',
    body: JSON.stringify({
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        phone: '555-1234',
        address: '123 Main St',
        role: 'adopter' // or 'owner', 'shelter'
    })
});
```

**Data saved to:**
- `auth_user` table (username, email, password, first_name)
- `UserProfile` table (role, phone, address, avatar)

### User Login

**Frontend:**
```javascript
fetch('/api/login/', {
    method: 'POST',
    body: JSON.stringify({
        email: 'john@example.com',
        password: 'password123',
        role: 'adopter'
    })
});
```

### Get Available Pets

**Frontend:**
```javascript
fetch('/api/pets/?species=dog&size=large&source=owner&search=buddy');
```

**Data retrieved from:**
- `Pet` table with status='available'

### Add Pet (Owner/Shelter)

**Frontend:**
```javascript
const formData = new FormData();
formData.append('name', 'Buddy');
formData.append('species', 'dog');
formData.append('breed', 'Golden Retriever');
formData.append('age', '2 years');
formData.append('gender', 'male');
formData.append('size', 'large');
formData.append('location', 'New York, NY');
formData.append('description', 'Friendly dog...');
formData.append('vaccination_status', 'vaccinated');
formData.append('adoption_fee', '5000');
formData.append('pet_image', file);
formData.append('vaccination_certificate', certFile);

fetch('/api/pets/add/', {
    method: 'POST',
    body: formData,
    headers: {
        'X-CSRFToken': getCookie('csrftoken')
    }
});
```

**Data saved to:**
- `Pet` table with all fields including image path
- Image stored in `media/pets/` directory
- Vaccination certificate stored in `media/vaccination_certificates/`

### Submit Adoption Application

**Frontend:**
```javascript
fetch('/api/applications/submit/', {
    method: 'POST',
    body: JSON.stringify({
        pet_id: 1,
        phone: '555-1234',
        address: '456 Oak Ave',
        home_type: 'apartment',
        has_yard: 'no',
        has_other_pets: 'no',
        pet_experience: 'I have had dogs...',
        adoption_reason: 'I want a companion...'
    })
});
```

**Data saved to:**
- `AdoptionApplication` table
- Links applicant (user) to pet

### Submit Assessment

**Frontend:**
```javascript
fetch('/api/assessment/submit/', {
    method: 'POST',
    body: JSON.stringify({
        application_id: 1,
        assessment_score: 85,
        assessment_answers: [
            {question: '...', answer: '...', score: 10},
            // ... more answers
        ]
    })
});
```

**Data saved to:**
- Updates `AdoptionApplication` table with assessment results

### Save Adoption Agreement

**Frontend:**
```javascript
const formData = new FormData();
formData.append('signature', signatureFile);
formData.append('agreed_terms', 'true');

fetch('/api/agreement/save/1/', {
    method: 'POST',
    body: formData
});
```

**Data saved to:**
- `AdoptionAgreement` table with signature image
- `AdoptionCertificate` table (auto-generated)
- Updates `AdoptionApplication` status to 'completed'
- Signature stored in `media/signatures/` directory

### Create Follow-up Request (Owner/Shelter)

**Frontend:**
```javascript
fetch('/api/followup/create/', {
    method: 'POST',
    body: JSON.stringify({
        application_id: 1,
        title: 'Health Check-up Update',
        description: 'Please provide health updates...',
        request_type: 'health', // 'health', 'behavior', 'vaccination', 'general'
        due_date: '2025-12-31'
    })
});
```

**Data saved to:**
- `FollowupRequest` table

### Submit Follow-up Response (Adopter)

**Frontend:**
```javascript
const formData = new FormData();
formData.append('data', JSON.stringify({
    followup_id: 1,
    message: 'The pet is doing great!'
}));
formData.append('response_images', imageFile1);
formData.append('response_images', imageFile2);
formData.append('vaccination_records', certFile);

fetch('/api/followup/response/', {
    method: 'POST',
    body: formData
});
```

**Data saved to:**
- `FollowupResponse` table
- Images stored in `media/followup_responses/`
- Files stored in `media/vaccination_records/`

## Database File Location

The SQLite database file is located at:
```
c:\Users\karan\OneDrive\Desktop\PET\db.sqlite3
```

This file contains all your data. Back it up regularly!

## Data Flow Summary

### Registration Flow
User Data → Django Views → Database (User + UserProfile) → JSON Response

### Pet Adoption Flow
1. Pet Listed → Image uploaded to media/pets/
2. Adoption Application → Assessment Results saved
3. Agreement Signed → Signature saved to media/signatures/
4. Certificate Generated → Certificate ID stored

### Follow-up Flow
Owner/Shelter Creates Request → Adopter Responds with Images/Documents → All saved to database

## Important Notes

1. **Authentication**: Users are authenticated using Django's built-in User model
2. **Authorization**: Role-based access control prevents unauthorized operations
3. **File Uploads**: All images and documents are stored in the media directory
4. **Database Backup**: Regularly backup `db.sqlite3` file
5. **CSRF Protection**: Django's CSRF middleware protects against attacks

## Troubleshooting

### Migration Issues
```powershell
# Reset migrations (only for development!)
python manage.py migrate myapp zero
python manage.py migrate
```

### Media Files Not Showing
- Check that media folder exists
- Check that MEDIA_URL and MEDIA_ROOT are configured in settings.py
- Restart development server

### Permission Denied on Uploads
- Ensure `media/` folder has proper permissions
- Check Windows file permissions if needed

## Next: Frontend Integration

Update your `myapp/static/js/main.js` to replace all localStorage operations with API calls to these endpoints. The database is now ready to receive and store all data!
