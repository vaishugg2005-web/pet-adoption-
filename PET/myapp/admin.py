from django.contrib import admin
from .models import (
    UserProfile, Pet, AdoptionApplication, AdoptionAgreement,
    FollowupRequest, FollowupResponse, AdoptionCertificate
)

# Register your models here.

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'role', 'phone', 'created_at']
    list_filter = ['role', 'created_at']
    search_fields = ['user__username', 'user__email', 'phone']


@admin.register(Pet)
class PetAdmin(admin.ModelAdmin):
    list_display = ['name', 'species', 'breed', 'owner_type', 'status', 'vaccination_status', 'created_at']
    list_filter = ['species', 'status', 'vaccination_status', 'owner_type', 'created_at']
    search_fields = ['name', 'breed', 'location']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(AdoptionApplication)
class AdoptionApplicationAdmin(admin.ModelAdmin):
    list_display = ['applicant', 'pet', 'status', 'assessment_score', 'created_at']
    list_filter = ['status', 'created_at', 'home_type']
    search_fields = ['applicant__username', 'pet__name']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(AdoptionAgreement)
class AdoptionAgreementAdmin(admin.ModelAdmin):
    list_display = ['application', 'agreed_terms', 'created_at']
    list_filter = ['agreed_terms', 'created_at']
    readonly_fields = ['created_at']


@admin.register(FollowupRequest)
class FollowupRequestAdmin(admin.ModelAdmin):
    list_display = ['title', 'application', 'request_type', 'status', 'due_date', 'created_at']
    list_filter = ['status', 'request_type', 'due_date', 'created_at']
    search_fields = ['title', 'application__pet__name']
    readonly_fields = ['created_at']


@admin.register(FollowupResponse)
class FollowupResponseAdmin(admin.ModelAdmin):
    list_display = ['followup_request', 'responded_at']
    readonly_fields = ['responded_at']


@admin.register(AdoptionCertificate)
class AdoptionCertificateAdmin(admin.ModelAdmin):
    list_display = ['certificate_number', 'application', 'issued_date']
    readonly_fields = ['issued_date']
