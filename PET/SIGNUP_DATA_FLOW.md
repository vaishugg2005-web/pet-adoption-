# User Registration Data Flow - Complete Documentation

## ✅ How the Signup Process Works

When a user fills out the signup form and clicks "Sign Up", here's exactly what happens:

### Frontend (HTML Form) → API → Database

```
┌─────────────────────────────────────┐
│ User fills signup form:             │
│  • Full Name: "Test Shelter"        │
│  • Email: test@example.com          │
│  • Password: shelter123             │
│  • Phone: 555-1234567              │
│  • Address: 123 Shelter Street      │
│  • Role: Shelter (selected)         │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ handleSignup() in main.js:          │
│  • Collects all form data           │
│  • Calls fetch('/api/signup/')      │
│  • Sends POST request with:         │
│    {                                │
│      name: "Test Shelter",          │
│      email: "test@example.com",     │
│      password: "shelter123",        │
│      phone: "555-1234567",          │
│      address: "123 Shelter St",     │
│      role: "shelter"                │
│    }                                │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ Django Backend - signup_view()      │
│ File: myapp/views.py (lines 68-115)│
│                                     │
│ 1. Receives JSON POST data          │
│ 2. Checks if email already exists   │
│ 3. Creates User account:            │
│    • username: auto-generated       │
│    • email: from form               │
│    • password: hashed by Django     │
│    • first_name: from "name" field  │
│                                     │
│ 4. Creates UserProfile with:        │
│    • user_id: link to User          │
│    • role: "shelter" (from form)    │
│    • phone: from form               │
│    • address: from form             │
│    • preferences: {} (default)      │
│                                     │
│ 5. Auto-logs in the user            │
│ 6. Returns JSON success response    │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ Database Writes:                    │
│                                     │
│ Table: auth_user                    │
│  • id: 6 (auto)                     │
│  • username: "test0"                │
│  • email: "test@example.com"        │
│  • password: (hashed)               │
│  • first_name: "Test Shelter"       │
│  • is_active: True                  │
│                                     │
│ Table: myapp_userprofile            │
│  • id: 5 (auto)                     │
│  • user_id: 6 (FK to User)          │
│  • role: "shelter"                  │
│  • phone: "555-1234567"             │
│  • address: "123 Shelter Street"    │
│  • preferences: {}                  │
│  • created_at: 2025-11-13 ...       │
│  • updated_at: 2025-11-13 ...       │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│ Frontend receives JSON response:    │
│ {                                   │
│   "success": true,                  │
│   "message": "Account created...",  │
│   "user": {                         │
│     "id": 6,                        │
│     "username": "test0",            │
│     "email": "test@example.com",    │
│     "role": "shelter"               │
│   }                                 │
│ }                                   │
│                                     │
│ • User stored in localStorage       │
│ • Redirected to home page           │
│ • Can now login to shelter-portal   │
└─────────────────────────────────────┘
```

## Code Implementation Details

### Backend - signup_view() in myapp/views.py

```python
def signup_view(request):
    """Handle user signup"""
    if request.method == 'POST':
        try:
            # 1. Parse incoming JSON data
            data = json.loads(request.body)
            name = data.get('name')
            email = data.get('email')
            password = data.get('password')
            phone = data.get('phone')
            address = data.get('address')
            role = data.get('role')  # 'adopter', 'owner', or 'shelter'
            
            # 2. Validate - email must not exist
            if User.objects.filter(email=email).exists():
                return JsonResponse({'success': False, 'message': 'Email already registered'})
            
            # 3. Create Django User (in auth_user table)
            username = email.split('@')[0] + str(User.objects.count())
            user = User.objects.create_user(
                username=username,
                email=email,
                password=password,  # Automatically hashed by Django
                first_name=name     # Stores full name here
            )
            
            # 4. Create UserProfile (in myapp_userprofile table)
            profile = UserProfile.objects.create(
                user=user,                          # Link to User
                role=role,                          # Stores: 'adopter', 'owner', or 'shelter'
                phone=phone,                        # Phone number from form
                address=address,                    # Address from form
                preferences={}                      # Default empty dict
            )
            
            # 5. Auto-login the user (set session)
            login(request, user)
            
            # 6. Return success with user data
            return JsonResponse({
                'success': True,
                'message': 'Account created successfully',
                'user': {
                    'id': user.id,
                    'username': user.username,
                    'email': user.email,
                    'role': profile.role
                }
            })
        except Exception as e:
            return JsonResponse({'success': False, 'message': str(e)})
```

### Frontend - handleSignup() in main.js

```javascript
function handleSignup(e) {
    e.preventDefault();
    
    // 1. Collect form data
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const phone = document.getElementById('signup-phone').value;
    const address = document.getElementById('signup-address').value;
    const role = document.querySelector('.role-option.active').getAttribute('data-role');
    
    // 2. Send POST request to backend API
    fetch('/api/signup/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': getCookie('csrftoken')
        },
        body: JSON.stringify({
            name: name,
            email: email,
            password: password,
            phone: phone,
            address: address,
            role: role
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // 3. Save user to localStorage for UI state
            localStorage.setItem('currentUser', JSON.stringify(data.user));
            document.getElementById('signup-form').reset();
            checkLoginStatus();
            alert('Account created successfully! You are now logged in.');
            showPage('home');
        } else {
            alert('Signup failed: ' + data.message);
        }
    })
    .catch(error => {
        console.error('Signup error:', error);
        alert('An error occurred during signup. Please try again.');
    });
}
```

## What Gets Saved to Database

### For a Shelter User Registration:

**auth_user table:**
| id | username | email | password | first_name | is_active | is_staff |
|----|----------|-------|----------|-----------|-----------|---------|
| 6 | test0 | test@example.com | pbkdf2_sha256$... | Test Shelter | True | False |

**myapp_userprofile table:**
| id | user_id | role | phone | address | preferences | created_at | updated_at |
|----|---------|------|-------|---------|------------|-----------|-----------|
| 5 | 6 | shelter | 555-1234567 | 123 Shelter St | {} | 2025-11-13... | 2025-11-13... |

## How to Verify Data Is Saved

### Option 1: Check Django Admin
1. Go to http://localhost:8000/admin/
2. Login with superuser credentials (`karan` / your password)
3. Click **Myapp** → **User profiles**
4. Filter by Role = "Shelter" or search for email
5. You should see the new shelter user with:
   - User: test0
   - Role: Shelter
   - Phone: 555-1234567
   - Created at: [timestamp]

### Option 2: Django Shell Query
```bash
python manage.py shell
```

Then in the shell:
```python
from django.contrib.auth.models import User
from myapp.models import UserProfile

# Find the shelter user
user = User.objects.get(email='test@example.com')
profile = UserProfile.objects.get(user=user)

print(f"Username: {user.username}")
print(f"Email: {user.email}")
print(f"Name: {user.first_name}")
print(f"Password Hash: {user.password}")

print(f"\nProfile Role: {profile.role}")
print(f"Phone: {profile.phone}")
print(f"Address: {profile.address}")
```

### Option 3: SQL Query
```sql
SELECT u.id, u.username, u.email, u.first_name, p.role, p.phone, p.address
FROM auth_user u
INNER JOIN myapp_userprofile p ON u.id = p.user_id
WHERE p.role = 'shelter';
```

## Test Data Flow

**Test shelter registration:**
- Full Name: `Hope Animal Rescue`
- Email: `hope@animalshelter.com`
- Password: `hope123`
- Phone: `555-9999999`
- Address: `456 Hope Lane, Rescue City, CA 90210`
- Role: `Shelter` (selected from dropdown)

**Expected database result:**
- New User created with email `hope@animalshelter.com`
- New UserProfile created with role='shelter'
- Phone = `555-9999999`
- Address = `456 Hope Lane, Rescue City, CA 90210`
- Both visible in Django admin

## Summary

✅ **All form data from signup form IS saved to the database:**
- Name → `auth_user.first_name`
- Email → `auth_user.email` and `auth_user.username`
- Password → `auth_user.password` (hashed by Django)
- Phone → `myapp_userprofile.phone`
- Address → `myapp_userprofile.address`
- Role → `myapp_userprofile.role`

✅ **Data persists permanently in SQLite database**

✅ **Visible in Django admin at `/admin/myapp/userprofile/`**

✅ **Every role (adopter, owner, shelter) follows same process**
