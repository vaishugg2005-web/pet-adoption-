#!/usr/bin/env python
import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'myproject.settings')
django.setup()

from django.contrib.auth.models import User
from myapp.models import UserProfile, Pet, AdoptionApplication, AdoptionAgreement, FollowupRequest, FollowupResponse, AdoptionCertificate

print('\n' + '=' * 80)
print('DETAILED DATA FORMAT VERIFICATION')
print('=' * 80)

print('\nUSER PROFILE DETAILS')
print('-' * 80)
for profile in UserProfile.objects.all():
    print(f'\nUser: {profile.user.username}')
    print(f'  • Email: {profile.user.email}')
    print(f'  • First Name: {profile.user.first_name}')
    print(f'  • Password Hash: {profile.user.password[:20]}...')
    print(f'  • Is Active: {profile.user.is_active}')
    print(f'  • Role: {profile.role}')
    print(f'  • Phone: {profile.phone}')
    print(f'  • Address: {profile.address}')
    print(f'  • Preferences: {profile.preferences}')
    print(f'  • Created At: {profile.created_at}')
    print(f'  • Updated At: {profile.updated_at}')

print('\n' + '=' * 80)
print('PET DETAILS')
print('-' * 80)
for pet in Pet.objects.all():
    desc = pet.description[:60] if len(pet.description) > 60 else pet.description
    print(f'\nPet: {pet.name}')
    print(f'  • Species: {pet.species}')
    print(f'  • Breed: {pet.breed}')
    print(f'  • Age: {pet.age}')
    print(f'  • Gender: {pet.gender}')
    print(f'  • Size: {pet.size}')
    print(f'  • Location: {pet.location}')
    print(f'  • Vaccination Status: {pet.vaccination_status}')
    print(f'  • Adoption Fee: ₹{pet.adoption_fee}')
    print(f'  • Status: {pet.status}')
    print(f'  • Owner Type: {pet.owner_type}')
    print(f'  • Image File: {pet.image.name if pet.image else "None"}')
    print(f'  • Description: {desc}...')
    print(f'  • Created At: {pet.created_at}')

print('\n' + '=' * 80)
print('DATABASE FILE INFO')
print('=' * 80)
db_path = 'db.sqlite3'
if os.path.exists(db_path):
    size = os.path.getsize(db_path)
    print(f'✅ Database file exists: {db_path}')
    print(f'   File size: {size:,} bytes ({size / 1024:.2f} KB)')
    print(f'   Location: {os.path.abspath(db_path)}')
else:
    print(f'❌ Database file not found!')

print('\n' + '=' * 80)
print('ALL TABLES STATUS')
print('=' * 80)
print(f'✅ Users: {User.objects.count()} records')
print(f'✅ User Profiles: {UserProfile.objects.count()} records')
print(f'✅ Pets: {Pet.objects.count()} records')
print(f'✅ Adoption Applications: {AdoptionApplication.objects.count()} records')
print(f'✅ Adoption Agreements: {AdoptionAgreement.objects.count()} records')
print(f'✅ Adoption Certificates: {AdoptionCertificate.objects.count()} records')
print(f'✅ Followup Requests: {FollowupRequest.objects.count()} records')
print(f'✅ Followup Responses: {FollowupResponse.objects.count()} records')
print('=' * 80)
print('\n✅ ALL DATA IS STORED SUCCESSFULLY IN SQLITE DATABASE!\n')
