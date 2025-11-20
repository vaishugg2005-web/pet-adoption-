from django.contrib.auth.models import User
from myapp.models import UserProfile

print("=" * 70)
print("ALL USERS IN DATABASE")
print("=" * 70)
users = User.objects.all().values('id', 'username', 'email', 'first_name', 'is_active', 'is_staff')
for u in users:
    print(u)

print("\n" + "=" * 70)
print("ALL USER PROFILES IN DATABASE")
print("=" * 70)
profiles = UserProfile.objects.all().select_related('user').values('user_id', 'user__username', 'user__email', 'role', 'phone', 'address')
for p in profiles:
    print(p)

print("\n" + "=" * 70)
print("VERIFICATION: Shelter users specifically")
print("=" * 70)
shelter_profiles = UserProfile.objects.filter(role='shelter').select_related('user')
for sp in shelter_profiles:
    print(f"  Username: {sp.user.username}")
    print(f"  Email: {sp.user.email}")
    print(f"  Name: {sp.user.first_name}")
    print(f"  Phone: {sp.phone}")
    print(f"  Address: {sp.address}")
    print(f"  Role: {sp.role}")
    print()
