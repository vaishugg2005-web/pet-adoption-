from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from myapp.models import UserProfile, Pet
from django.core.files.base import ContentFile
from urllib.request import urlopen
import os

class Command(BaseCommand):
    help = 'Initialize database with sample data'

    def handle(self, *args, **options):
        self.stdout.write('Initializing database with sample data...')
        
        # Create sample users
        sample_users = [
            {
                'username': 'adopter1',
                'email': 'adopter1@example.com',
                'password': 'password123',
                'first_name': 'John',
                'last_name': 'Doe',
                'role': 'adopter',
                'phone': '(555) 123-4567',
                'address': '123 Main St, New York, NY 10001',
            },
            {
                'username': 'adopter2',
                'email': 'adopter2@example.com',
                'password': 'password123',
                'first_name': 'Emily',
                'last_name': 'Johnson',
                'role': 'adopter',
                'phone': '(555) 987-6543',
                'address': '456 Oak Ave, Los Angeles, CA 90001',
            },
            {
                'username': 'owner1',
                'email': 'owner1@example.com',
                'password': 'password123',
                'first_name': 'Jane',
                'last_name': 'Smith',
                'role': 'owner',
                'phone': '(555) 555-1234',
                'address': '789 Pine St, San Francisco, CA 94102',
            },
            {
                'username': 'shelter1',
                'email': 'shelter1@example.com',
                'password': 'password123',
                'first_name': 'Hope',
                'last_name': 'Shelter',
                'role': 'shelter',
                'phone': '(555) 444-9999',
                'address': '654 Rescue Rd, Seattle, WA 98101',
            },
        ]
        
        users = {}
        for user_data in sample_users:
            role = user_data.pop('role')
            phone = user_data.pop('phone')
            address = user_data.pop('address')
            
            user, created = User.objects.get_or_create(
                username=user_data['username'],
                defaults={
                    'email': user_data['email'],
                    'first_name': user_data['first_name'],
                    'last_name': user_data['last_name'],
                }
            )
            
            if created:
                user.set_password(user_data['password'])
                user.save()
                self.stdout.write(f'Created user: {user.username}')
            
            # Create user profile
            profile, created = UserProfile.objects.get_or_create(
                user=user,
                defaults={
                    'role': role,
                    'phone': phone,
                    'address': address,
                    'preferences': {},
                    'shelter_name': 'Hope Animal Shelter' if role == 'shelter' else '',
                    'experience_years': 10 if role == 'shelter' else None,
                    'specialization': 'All animals' if role == 'shelter' else '',
                }
            )
            
            users[user_data['username']] = user
        
        self.stdout.write(self.style.SUCCESS('Users created successfully'))
        
        # Create sample pets
        sample_pets = [
            {
                'name': 'Buddy',
                'species': 'dog',
                'breed': 'Golden Retriever',
                'age': '2 years',
                'gender': 'male',
                'size': 'large',
                'location': 'New York, NY',
                'description': 'Buddy is a friendly and energetic Golden Retriever who loves playing fetch and going for long walks.',
                'image_url': 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
                'vaccination_status': 'vaccinated',
                'adoption_fee': 5000,
                'owner': 'owner1',
                'owner_type': 'owner',
            },
            {
                'name': 'Luna',
                'species': 'cat',
                'breed': 'Siamese',
                'age': '1 year',
                'gender': 'female',
                'size': 'small',
                'location': 'Los Angeles, CA',
                'description': 'Luna is a graceful Siamese cat with beautiful blue eyes. She is affectionate once she warms up.',
                'image_url': 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
                'vaccination_status': 'vaccinated',
                'adoption_fee': 3000,
                'owner': 'owner1',
                'owner_type': 'owner',
            },
            {
                'name': 'Rocky',
                'species': 'dog',
                'breed': 'German Shepherd',
                'age': '4 years',
                'gender': 'male',
                'size': 'large',
                'location': 'Seattle, WA',
                'description': 'Rocky is a loyal and protective German Shepherd. He needs a patient owner.',
                'image_url': 'https://images.unsplash.com/photo-1560743641-3914f2c45636?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
                'vaccination_status': 'vaccinated',
                'adoption_fee': 4500,
                'owner': 'shelter1',
                'owner_type': 'shelter',
                'rescue_location': 'Downtown Seattle',
                'medical_condition': 'Recovering from past trauma',
            },
            {
                'name': 'Mittens',
                'species': 'cat',
                'breed': 'Domestic Shorthair',
                'age': '2 years',
                'gender': 'female',
                'size': 'small',
                'location': 'Portland, OR',
                'description': 'Mittens is a sweet and playful cat. She was found as a stray and gets along well with other cats.',
                'image_url': 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
                'vaccination_status': 'vaccinated',
                'adoption_fee': 2000,
                'owner': 'shelter1',
                'owner_type': 'shelter',
                'rescue_location': 'Found in a park',
                'medical_condition': 'Healthy, spayed',
            },
        ]
        
        for pet_data in sample_pets:
            image_url = pet_data.pop('image_url')
            owner_name = pet_data.pop('owner')
            
            owner = users[owner_name]
            
            pet, created = Pet.objects.get_or_create(
                name=pet_data['name'],
                owner=owner,
                defaults={**pet_data, 'status': 'available'}
            )
            
            if created:
                # Download and save image
                try:
                    response = urlopen(image_url)
                    image_name = f"{pet_data['name'].lower()}.jpg"
                    pet.image.save(image_name, ContentFile(response.read()), save=True)
                    self.stdout.write(f'Created pet: {pet.name}')
                except Exception as e:
                    self.stdout.write(f'Error downloading image for {pet.name}: {str(e)}')
        
        self.stdout.write(self.style.SUCCESS('Sample data initialized successfully!'))
        self.stdout.write('\nYou can now login with:')
        self.stdout.write('Adopter: adopter1@example.com / password123')
        self.stdout.write('Owner: owner1@example.com / password123')
        self.stdout.write('Shelter: shelter1@example.com / password123')
