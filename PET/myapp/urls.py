# myapp/urls.py
from django.urls import path
from . import views

urlpatterns = [
    # Main pages
    path('', views.home, name='home'),
    
    # Authentication
    path('api/login/', views.login_view, name='login'),
    path('api/signup/', views.signup_view, name='signup'),
    path('api/logout/', views.logout_view, name='logout'),
    
    # Pets
    path('api/pets/', views.get_pets, name='get_pets'),
    path('api/pets/add/', views.add_pet, name='add_pet'),
    
    # Applications
    path('api/applications/submit/', views.submit_application, name='submit_application'),
    path('api/applications/user/', views.get_user_applications, name='get_user_applications'),
    path('api/applications/approve/<int:application_id>/', views.approve_application, name='approve_application'),
    path('api/applications/reject/<int:application_id>/', views.reject_application, name='reject_application'),
    
    # Assessment
    path('api/assessment/submit/', views.submit_assessment, name='submit_assessment'),
    
    # Agreement
    path('api/agreement/save/<int:application_id>/', views.save_agreement, name='save_agreement'),
    
    # Follow-up
    path('api/followup/create/', views.create_followup_request, name='create_followup'),
    path('api/followup/response/', views.submit_followup_response, name='followup_response'),
    
    # Owner/Shelter
    path('api/owner/requests/', views.get_owner_requests, name='get_owner_requests'),
    
    # User Profile
    path('api/profile/', views.get_user_profile, name='get_profile'),
    path('api/profile/update/', views.update_user_profile, name='update_profile'),
]