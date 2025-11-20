from django.db import models
from django.contrib.auth.models import User
from django.core.validators import MinValueValidator
from django.utils import timezone
import os

# Create your models here.

class UserProfile(models.Model):
    ROLE_CHOICES = [
        ('adopter', 'Adopter'),
        ('owner', 'Pet Owner'),
        ('shelter', 'Shelter'),
    ]
    
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='adopter')
    phone = models.CharField(max_length=15, blank=True)
    address = models.TextField(blank=True)
    avatar = models.ImageField(upload_to='avatars/', null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    # For adopters
    preferences = models.JSONField(default=dict, blank=True)
    
    # For owners/shelters
    shelter_name = models.CharField(max_length=255, blank=True)
    experience_years = models.IntegerField(null=True, blank=True)
    specialization = models.CharField(max_length=255, blank=True)
    capacity = models.IntegerField(null=True, blank=True)
    
    class Meta:
        verbose_name_plural = "User Profiles"
    
    def __str__(self):
        return f"{self.user.first_name or self.user.username} - {self.get_role_display()}"


class Pet(models.Model):
    SPECIES_CHOICES = [
        ('dog', 'Dog'),
        ('cat', 'Cat'),
        ('rabbit', 'Rabbit'),
        ('bird', 'Bird'),
    ]
    
    SIZE_CHOICES = [
        ('small', 'Small'),
        ('medium', 'Medium'),
        ('large', 'Large'),
    ]
    
    VACCINATION_CHOICES = [
        ('vaccinated', 'Vaccinated'),
        ('not-vaccinated', 'Not Vaccinated'),
    ]
    
    STATUS_CHOICES = [
        ('available', 'Available'),
        ('adopted', 'Adopted'),
    ]
    
    name = models.CharField(max_length=255)
    species = models.CharField(max_length=50, choices=SPECIES_CHOICES)
    breed = models.CharField(max_length=255)
    age = models.CharField(max_length=100)
    gender = models.CharField(max_length=20, choices=[('male', 'Male'), ('female', 'Female')])
    size = models.CharField(max_length=20, choices=SIZE_CHOICES)
    location = models.CharField(max_length=255)
    description = models.TextField()
    image = models.ImageField(upload_to='pets/')
    vaccination_status = models.CharField(max_length=20, choices=VACCINATION_CHOICES)
    vaccination_certificate = models.FileField(upload_to='vaccination_certificates/', null=True, blank=True)
    adoption_fee = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(0)])
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='available')
    
    # Owner information
    owner = models.ForeignKey(User, on_delete=models.CASCADE, related_name='owned_pets')
    owner_type = models.CharField(max_length=20, choices=[('owner', 'Owner'), ('shelter', 'Shelter')])
    
    # For shelter pets only
    rescue_location = models.CharField(max_length=255, blank=True)
    medical_condition = models.TextField(blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.name} - {self.get_species_display()}"


class AdoptionApplication(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
        ('completed', 'Completed'),
    ]
    
    pet = models.ForeignKey(Pet, on_delete=models.CASCADE, related_name='applications')
    applicant = models.ForeignKey(User, on_delete=models.CASCADE, related_name='adoption_applications')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    
    # Applicant details
    phone = models.CharField(max_length=15)
    address = models.TextField()
    home_type = models.CharField(max_length=50, choices=[('apartment', 'Apartment'), ('house', 'House'), ('farm', 'Farm')])
    has_yard = models.BooleanField()
    has_other_pets = models.BooleanField()
    pet_experience = models.TextField()
    adoption_reason = models.TextField()
    
    # Assessment results
    assessment_score = models.IntegerField(null=True, blank=True)
    assessment_answers = models.JSONField(default=list, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        unique_together = ('pet', 'applicant')
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.applicant.first_name or self.applicant.username} - {self.pet.name} ({self.get_status_display()})"


class AdoptionAgreement(models.Model):
    application = models.OneToOneField(AdoptionApplication, on_delete=models.CASCADE, related_name='agreement')
    signature_image = models.ImageField(upload_to='signatures/')
    agreed_terms = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Agreement for {self.application.applicant.username} - {self.application.pet.name}"


class FollowupRequest(models.Model):
    TYPE_CHOICES = [
        ('health', 'Health Update'),
        ('behavior', 'Behavior Update'),
        ('vaccination', 'Vaccination Records'),
        ('general', 'General Update'),
    ]
    
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('responded', 'Responded'),
    ]
    
    application = models.ForeignKey(AdoptionApplication, on_delete=models.CASCADE, related_name='followup_requests')
    title = models.CharField(max_length=255)
    description = models.TextField()
    request_type = models.CharField(max_length=50, choices=TYPE_CHOICES)
    due_date = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='created_followups')
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.title} - {self.application.pet.name}"


class FollowupResponse(models.Model):
    followup_request = models.OneToOneField(FollowupRequest, on_delete=models.CASCADE, related_name='response')
    message = models.TextField()
    response_images = models.JSONField(default=list, blank=True)
    vaccination_records = models.FileField(upload_to='vaccination_records/', null=True, blank=True)
    responded_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Response to {self.followup_request.title}"


class AdoptionCertificate(models.Model):
    application = models.OneToOneField(AdoptionApplication, on_delete=models.CASCADE, related_name='certificate')
    certificate_number = models.CharField(max_length=50, unique=True)
    issued_date = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Certificate {self.certificate_number}"
