# myapp/views.py
from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.views.decorators.csrf import csrf_exempt
from django.core.files.storage import default_storage
from django.utils.text import slugify
from django.db.models import Q
import json
import os
from datetime import datetime

from .models import (
    UserProfile, Pet, AdoptionApplication, AdoptionAgreement,
    FollowupRequest, FollowupResponse, AdoptionCertificate
)


def home(request):
    """Home page view"""
    context = {
        'total_pets': Pet.objects.filter(status='available').count(),
        'total_adoptions': AdoptionApplication.objects.filter(status='completed').count(),
    }
    return render(request, 'myapp/home.html', context)


def login_view(request):
    """Handle user login"""
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            email = data.get('email')
            password = data.get('password')
            role = data.get('role')
            
            # Find user by email
            user = User.objects.filter(email=email).first()
            if user:
                # Authenticate with username
                user = authenticate(username=user.username, password=password)
                if user:
                    # Check if role matches
                    profile = UserProfile.objects.get(user=user)
                    if profile.role == role:
                        login(request, user)
                        return JsonResponse({
                            'success': True,
                            'message': 'Login successful',
                            'user': {
                                'id': user.id,
                                'username': user.username,
                                'email': user.email,
                                'role': profile.role
                            }
                        })
                    else:
                        return JsonResponse({'success': False, 'message': 'Role does not match'})
            
            return JsonResponse({'success': False, 'message': 'Invalid credentials'})
        except Exception as e:
            return JsonResponse({'success': False, 'message': str(e)})
    
    return render(request, 'myapp/home.html')


def signup_view(request):
    """Handle user signup"""
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            name = data.get('name')
            email = data.get('email')
            password = data.get('password')
            phone = data.get('phone')
            address = data.get('address')
            role = data.get('role')
            
            # Check if user already exists
            if User.objects.filter(email=email).exists():
                return JsonResponse({'success': False, 'message': 'Email already registered'})
            
            # Create user
            username = email.split('@')[0] + str(User.objects.count())
            user = User.objects.create_user(
                username=username,
                email=email,
                password=password,
                first_name=name
            )
            
            # Create user profile
            profile = UserProfile.objects.create(
                user=user,
                role=role,
                phone=phone,
                address=address,
                preferences={}
            )
            
            # Auto-login the user
            login(request, user)
            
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
    
    return render(request, 'myapp/home.html')


def logout_view(request):
    """Handle user logout"""
    logout(request)
    return JsonResponse({'success': True, 'message': 'Logged out successfully'})


@require_http_methods(["GET"])
def get_pets(request):
    """Get list of available pets with filters"""
    try:
        pets = Pet.objects.filter(status='available')
        
        # Apply filters
        species = request.GET.get('species')
        size = request.GET.get('size')
        source = request.GET.get('source')
        search = request.GET.get('search', '')
        
        if species and species != 'all':
            pets = pets.filter(species=species)
        
        if size and size != 'all':
            pets = pets.filter(size=size)
        
        if source and source != 'all':
            pets = pets.filter(owner_type=source)
        
        if search:
            pets = pets.filter(
                Q(name__icontains=search) | 
                Q(breed__icontains=search)
            )
        
        data = [{
            'id': pet.id,
            'name': pet.name,
            'species': pet.species,
            'breed': pet.breed,
            'age': pet.age,
            'gender': pet.gender,
            'size': pet.size,
            'location': pet.location,
            'description': pet.description,
            'image': pet.image.url if pet.image else '',
            'vaccination_status': pet.vaccination_status,
            'adoption_fee': float(pet.adoption_fee),
            'owner_type': pet.owner_type,
            'rescue_location': pet.rescue_location,
            'medical_condition': pet.medical_condition,
        } for pet in pets]
        
        return JsonResponse({'success': True, 'data': data})
    except Exception as e:
        return JsonResponse({'success': False, 'message': str(e)})


@login_required
@require_http_methods(["POST"])
def add_pet(request):
    """Add new pet for adoption (Owner/Shelter only)"""
    try:
        profile = UserProfile.objects.get(user=request.user)
        
        if profile.role not in ['owner', 'shelter']:
            return JsonResponse({'success': False, 'message': 'Unauthorized'})
        
        name = request.POST.get('name')
        species = request.POST.get('species')
        breed = request.POST.get('breed')
        age = request.POST.get('age')
        gender = request.POST.get('gender')
        size = request.POST.get('size')
        location = request.POST.get('location')
        description = request.POST.get('description')
        vaccination_status = request.POST.get('vaccination_status')
        adoption_fee = request.POST.get('adoption_fee')
        
        # Optional fields for shelter pets
        rescue_location = request.POST.get('rescue_location', '')
        medical_condition = request.POST.get('medical_condition', '')
        
        image = request.FILES.get('pet_image')
        vaccination_cert = request.FILES.get('vaccination_certificate', None)
        
        pet = Pet.objects.create(
            name=name,
            species=species,
            breed=breed,
            age=age,
            gender=gender,
            size=size,
            location=location,
            description=description,
            image=image,
            vaccination_status=vaccination_status,
            vaccination_certificate=vaccination_cert,
            adoption_fee=float(adoption_fee),
            owner=request.user,
            owner_type=profile.role,
            rescue_location=rescue_location,
            medical_condition=medical_condition,
            status='available'
        )
        
        return JsonResponse({
            'success': True,
            'message': 'Pet added successfully',
            'pet_id': pet.id
        })
    except Exception as e:
        return JsonResponse({'success': False, 'message': str(e)})


@login_required
@require_http_methods(["POST"])
def submit_application(request):
    """Submit adoption application"""
    try:
        data = json.loads(request.body)
        pet_id = data.get('pet_id')
        
        pet = get_object_or_404(Pet, id=pet_id, status='available')
        
        # Check if user already applied
        existing = AdoptionApplication.objects.filter(
            pet=pet,
            applicant=request.user
        ).first()
        
        if existing:
            return JsonResponse({
                'success': False,
                'message': 'You have already applied for this pet'
            })
        
        application = AdoptionApplication.objects.create(
            pet=pet,
            applicant=request.user,
            phone=data.get('phone'),
            address=data.get('address'),
            home_type=data.get('home_type'),
            has_yard=data.get('has_yard') == 'yes',
            has_other_pets=data.get('has_other_pets') == 'yes',
            pet_experience=data.get('pet_experience'),
            adoption_reason=data.get('adoption_reason'),
            status='pending'
        )
        
        return JsonResponse({
            'success': True,
            'message': 'Application submitted successfully',
            'application_id': application.id
        })
    except Exception as e:
        return JsonResponse({'success': False, 'message': str(e)})


@login_required
@require_http_methods(["POST"])
def submit_assessment(request):
    """Submit assessment results"""
    try:
        data = json.loads(request.body)
        application_id = data.get('application_id')
        assessment_score = data.get('assessment_score')
        assessment_answers = data.get('assessment_answers', [])
        
        application = get_object_or_404(
            AdoptionApplication,
            id=application_id,
            applicant=request.user
        )
        
        application.assessment_score = assessment_score
        application.assessment_answers = assessment_answers
        application.save()
        
        return JsonResponse({
            'success': True,
            'message': 'Assessment submitted successfully'
        })
    except Exception as e:
        return JsonResponse({'success': False, 'message': str(e)})


@login_required
@require_http_methods(["POST"])
def approve_application(request, application_id):
    """Approve adoption application (Owner/Shelter only)"""
    try:
        profile = UserProfile.objects.get(user=request.user)
        
        if profile.role not in ['owner', 'shelter']:
            return JsonResponse({'success': False, 'message': 'Unauthorized'})
        
        application = get_object_or_404(AdoptionApplication, id=application_id)
        
        # Verify ownership
        if application.pet.owner != request.user:
            return JsonResponse({'success': False, 'message': 'Unauthorized'})
        
        application.status = 'approved'
        application.save()
        
        return JsonResponse({
            'success': True,
            'message': 'Application approved'
        })
    except Exception as e:
        return JsonResponse({'success': False, 'message': str(e)})


@login_required
@require_http_methods(["POST"])
def reject_application(request, application_id):
    """Reject adoption application"""
    try:
        profile = UserProfile.objects.get(user=request.user)
        
        if profile.role not in ['owner', 'shelter']:
            return JsonResponse({'success': False, 'message': 'Unauthorized'})
        
        application = get_object_or_404(AdoptionApplication, id=application_id)
        
        # Verify ownership
        if application.pet.owner != request.user:
            return JsonResponse({'success': False, 'message': 'Unauthorized'})
        
        application.status = 'rejected'
        application.save()
        
        return JsonResponse({
            'success': True,
            'message': 'Application rejected'
        })
    except Exception as e:
        return JsonResponse({'success': False, 'message': str(e)})


@login_required
@require_http_methods(["POST"])
def save_agreement(request, application_id):
    """Save adoption agreement"""
    try:
        application = get_object_or_404(
            AdoptionApplication,
            id=application_id,
            applicant=request.user
        )
        
        signature_image = request.FILES.get('signature')
        agreed_terms = request.POST.get('agreed_terms') == 'true'
        
        agreement, created = AdoptionAgreement.objects.update_or_create(
            application=application,
            defaults={
                'signature_image': signature_image,
                'agreed_terms': agreed_terms
            }
        )
        
        # Mark application as completed
        application.status = 'completed'
        application.save()
        
        # Create certificate
        cert_number = f"CERT-{application.id}-{datetime.now().strftime('%Y%m%d')}"
        certificate = AdoptionCertificate.objects.create(
            application=application,
            certificate_number=cert_number
        )
        
        return JsonResponse({
            'success': True,
            'message': 'Agreement saved successfully',
            'certificate_number': cert_number
        })
    except Exception as e:
        return JsonResponse({'success': False, 'message': str(e)})


@login_required
@require_http_methods(["GET"])
def get_user_applications(request):
    """Get user's adoption applications"""
    try:
        applications = AdoptionApplication.objects.filter(
            applicant=request.user
        ).select_related('pet')
        
        data = [{
            'id': app.id,
            'pet_id': app.pet.id,
            'pet_name': app.pet.name,
            'pet_image': app.pet.image.url if app.pet.image else '',
            'status': app.status,
            'created_at': app.created_at.isoformat(),
            'assessment_score': app.assessment_score
        } for app in applications]
        
        return JsonResponse({'success': True, 'data': data})
    except Exception as e:
        return JsonResponse({'success': False, 'message': str(e)})


@login_required
@require_http_methods(["GET"])
def get_owner_requests(request):
    """Get adoption requests for owner's/shelter's pets"""
    try:
        profile = UserProfile.objects.get(user=request.user)
        
        if profile.role not in ['owner', 'shelter']:
            return JsonResponse({'success': False, 'message': 'Unauthorized'})
        
        # Get all pets owned by this user
        pets = Pet.objects.filter(owner=request.user)
        
        # Get applications for these pets
        applications = AdoptionApplication.objects.filter(
            pet__in=pets
        ).select_related('applicant', 'pet')
        
        data = [{
            'id': app.id,
            'applicant_name': app.applicant.first_name or app.applicant.username,
            'applicant_email': app.applicant.email,
            'pet_name': app.pet.name,
            'status': app.status,
            'created_at': app.created_at.isoformat(),
            'assessment_score': app.assessment_score
        } for app in applications]
        
        return JsonResponse({'success': True, 'data': data})
    except Exception as e:
        return JsonResponse({'success': False, 'message': str(e)})


@login_required
@require_http_methods(["POST"])
def create_followup_request(request):
    """Create follow-up request"""
    try:
        profile = UserProfile.objects.get(user=request.user)
        
        if profile.role not in ['owner', 'shelter']:
            return JsonResponse({'success': False, 'message': 'Unauthorized'})
        
        data = json.loads(request.body)
        application_id = data.get('application_id')
        
        application = get_object_or_404(AdoptionApplication, id=application_id)
        
        # Verify ownership
        if application.pet.owner != request.user:
            return JsonResponse({'success': False, 'message': 'Unauthorized'})
        
        followup = FollowupRequest.objects.create(
            application=application,
            title=data.get('title'),
            description=data.get('description'),
            request_type=data.get('request_type'),
            due_date=data.get('due_date'),
            created_by=request.user
        )
        
        return JsonResponse({
            'success': True,
            'message': 'Follow-up request created',
            'followup_id': followup.id
        })
    except Exception as e:
        return JsonResponse({'success': False, 'message': str(e)})


@login_required
@require_http_methods(["POST"])
def submit_followup_response(request):
    """Submit response to follow-up request"""
    try:
        data_json = request.POST.get('data', '{}')
        data = json.loads(data_json)
        followup_id = data.get('followup_id')
        
        followup = get_object_or_404(FollowupRequest, id=followup_id)
        
        # Verify this is the adopter
        if followup.application.applicant != request.user:
            return JsonResponse({'success': False, 'message': 'Unauthorized'})
        
        response_images = []
        uploaded_files = request.FILES.getlist('response_images')
        for file in uploaded_files:
            # Save file and store path
            path = default_storage.save(f'followup_responses/{file.name}', file)
            response_images.append(path)
        
        vaccination_records = request.FILES.get('vaccination_records', None)
        
        response = FollowupResponse.objects.create(
            followup_request=followup,
            message=data.get('message'),
            response_images=response_images,
            vaccination_records=vaccination_records
        )
        
        followup.status = 'responded'
        followup.save()
        
        return JsonResponse({
            'success': True,
            'message': 'Response submitted successfully'
        })
    except Exception as e:
        return JsonResponse({'success': False, 'message': str(e)})


@login_required
@require_http_methods(["GET"])
def get_user_profile(request):
    """Get user profile"""
    try:
        profile = UserProfile.objects.get(user=request.user)
        
        data = {
            'id': request.user.id,
            'username': request.user.username,
            'email': request.user.email,
            'first_name': request.user.first_name,
            'phone': profile.phone,
            'address': profile.address,
            'role': profile.role,
            'avatar': profile.avatar.url if profile.avatar else '',
            'preferences': profile.preferences if profile.role == 'adopter' else {},
            'shelter_name': profile.shelter_name,
            'experience_years': profile.experience_years,
            'specialization': profile.specialization,
            'capacity': profile.capacity,
        }
        
        return JsonResponse({'success': True, 'data': data})
    except Exception as e:
        return JsonResponse({'success': False, 'message': str(e)})


@login_required
@require_http_methods(["POST"])
def update_user_profile(request):
    """Update user profile"""
    try:
        profile = UserProfile.objects.get(user=request.user)
        
        # Update user fields
        request.user.first_name = request.POST.get('first_name', request.user.first_name)
        request.user.email = request.POST.get('email', request.user.email)
        request.user.save()
        
        # Update profile fields
        profile.phone = request.POST.get('phone', profile.phone)
        profile.address = request.POST.get('address', profile.address)
        
        if 'avatar' in request.FILES:
            profile.avatar = request.FILES['avatar']
        
        if profile.role == 'adopter':
            profile.preferences = {
                'pet_types': request.POST.get('pet_types', ''),
                'home_type': request.POST.get('home_type', ''),
                'yard': request.POST.get('yard', ''),
                'other_pets': request.POST.get('other_pets', '')
            }
        else:
            profile.shelter_name = request.POST.get('shelter_name', profile.shelter_name)
            profile.experience_years = request.POST.get('experience_years', profile.experience_years)
            profile.specialization = request.POST.get('specialization', profile.specialization)
            if profile.role == 'shelter':
                profile.capacity = request.POST.get('capacity', profile.capacity)
        
        profile.save()
        
        return JsonResponse({
            'success': True,
            'message': 'Profile updated successfully'
        })
    except Exception as e:
        return JsonResponse({'success': False, 'message': str(e)})


# Add other views as needed for different sections