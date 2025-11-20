        // Helper function to get cookie value
        function getCookie(name) {
            let cookieValue = null;
            if (document.cookie && document.cookie !== '') {
                const cookies = document.cookie.split(';');
                for (let i = 0; i < cookies.length; i++) {
                    const cookie = cookies[i].trim();
                    if (cookie.substring(0, name.length + 1) === (name + '=')) {
                        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                        break;
                    }
                }
            }
            return cookieValue;
        }

        // Assessment Questions Data
        const assessmentQuestions = [
            {
                id: 1,
                question: "How much time can you dedicate to your pet daily?",
                options: [
                    { text: "Less than 1 hour", score: 2 },
                    { text: "1-2 hours", score: 5 },
                    { text: "2-4 hours", score: 8 },
                    { text: "More than 4 hours", score: 10 }
                ]
            },
            {
                id: 2,
                question: "Do you have previous experience with pets?",
                options: [
                    { text: "No experience", score: 3 },
                    { text: "Some experience with family pets", score: 6 },
                    { text: "Experience with my own pets", score: 9 },
                    { text: "Extensive experience with multiple pets", score: 10 }
                ]
            },
            {
                id: 3,
                question: "What is your living situation?",
                options: [
                    { text: "Apartment with no yard", score: 4 },
                    { text: "Apartment with shared yard", score: 6 },
                    { text: "House with small yard", score: 8 },
                    { text: "House with large yard", score: 10 }
                ]
            },
            {
                id: 4,
                question: "How would you handle veterinary expenses?",
                options: [
                    { text: "I would struggle with unexpected vet bills", score: 2 },
                    { text: "I could handle routine care but not emergencies", score: 5 },
                    { text: "I have savings for routine and some emergency care", score: 8 },
                    { text: "I have pet insurance or dedicated emergency fund", score: 10 }
                ]
            },
            {
                id: 5,
                question: "Are there other pets in your household?",
                options: [
                    { text: "No other pets", score: 8 },
                    { text: "Yes, and they are friendly with other animals", score: 10 },
                    { text: "Yes, but they might need time to adjust", score: 6 },
                    { text: "Yes, and they don't get along with other animals", score: 2 }
                ]
            },
            {
                id: 6,
                question: "Do you have children in your household?",
                options: [
                    { text: "No children", score: 8 },
                    { text: "Children over 12 years old", score: 10 },
                    { text: "Children 5-12 years old", score: 7 },
                    { text: "Children under 5 years old", score: 4 }
                ]
            },
            {
                id: 7,
                question: "How will you handle pet care when traveling?",
                options: [
                    { text: "I haven't thought about it", score: 2 },
                    { text: "I would ask family/friends occasionally", score: 5 },
                    { text: "I have reliable pet sitters", score: 8 },
                    { text: "I have professional boarding options", score: 10 }
                ]
            },
            {
                id: 8,
                question: "What training approach do you prefer?",
                options: [
                    { text: "I'm not sure about training methods", score: 3 },
                    { text: "I would try basic training myself", score: 6 },
                    { text: "I would attend training classes", score: 9 },
                    { text: "I have experience with professional training", score: 10 }
                ]
            },
            {
                id: 9,
                question: "How do you plan to exercise your pet?",
                options: [
                    { text: "Mostly indoor play", score: 4 },
                    { text: "Short daily walks", score: 6 },
                    { text: "Regular walks and outdoor play", score: 8 },
                    { text: "Active outdoor activities and training", score: 10 }
                ]
            },
            {
                id: 10,
                question: "What is your long-term commitment level?",
                options: [
                    { text: "I'm not sure about long-term plans", score: 2 },
                    { text: "I can commit for a few years", score: 5 },
                    { text: "I can commit for the pet's lifetime", score: 9 },
                    { text: "I'm fully prepared for a lifetime commitment", score: 10 }
                ]
            }
        ];

        // Global variables for assessment
        let currentQuestionIndex = 0;
        let assessmentAnswers = [];
        let assessmentPetId = null;

        // Global variable for agreement
        let agreementApplicationId = null;

        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize data if not present
            initializeData();
            
            // Set up event listeners
            setupEventListeners();
            
            // Check if user is logged in
            checkLoginStatus();
            
            // Add fade-in animation to elements
            addFadeInAnimation();
            
            // Initialize signature pad
            initializeSignaturePad();
        });

        // Add fade-in animation to elements
        function addFadeInAnimation() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in');
                    }
                });
            });
            
            document.querySelectorAll('.feature-card, .stat-item, .auth-container').forEach(el => {
                observer.observe(el);
            });
        }

        // Initialize localStorage with sample data if empty
        function initializeData() {
            if (!localStorage.getItem('pets')) {
                const samplePets = [
                    {
                        id: 1,
                        name: "Buddy",
                        species: "dog",
                        breed: "Golden Retriever",
                        age: "2 years",
                        gender: "male",
                        size: "large",
                        location: "New York, NY",
                        vaccinated: "vaccinated",
                        amount: 5000,
                        description: "Buddy is a friendly and energetic Golden Retriever who loves playing fetch and going for long walks. He's great with kids and other dogs.",
                        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        ownerId: "owner1",
                        ownerType: "owner",
                        status: "available",
                        vaccinationCertificate: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        vaccinationCertificateType: "image"
                    },
                    {
                        id: 2,
                        name: "Luna",
                        species: "cat",
                        breed: "Siamese",
                        age: "1 year",
                        gender: "female",
                        size: "small",
                        location: "Los Angeles, CA",
                        vaccinated: "vaccinated",
                        amount: 3000,
                        description: "Luna is a graceful Siamese cat with beautiful blue eyes. She's a bit shy at first but becomes very affectionate once she warms up to you.",
                        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        ownerId: "owner1",
                        ownerType: "owner",
                        status: "available",
                        vaccinationCertificate: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        vaccinationCertificateType: "image"
                    },
                    {
                        id: 3,
                        name: "Coco",
                        species: "rabbit",
                        breed: "Holland Lop",
                        age: "6 months",
                        gender: "female",
                        size: "small",
                        location: "Chicago, IL",
                        vaccinated: "not-vaccinated",
                        amount: 1500,
                        description: "Coco is an adorable Holland Lop rabbit with floppy ears. She's very gentle and enjoys munching on fresh vegetables.",
                        image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        ownerId: "owner2",
                        ownerType: "owner",
                        status: "available"
                    },
                    {
                        id: 4,
                        name: "Max",
                        species: "dog",
                        breed: "Beagle",
                        age: "3 years",
                        gender: "male",
                        size: "medium",
                        location: "Miami, FL",
                        vaccinated: "vaccinated",
                        amount: 4000,
                        description: "Max is a curious and friendly Beagle with a great sense of smell. He loves exploring and would make a great companion for an active family.",
                        image: "https://images.unsplash.com/photo-1517423447168-cb804aafa6e0?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        ownerId: "owner2",
                        ownerType: "owner",
                        status: "available",
                        vaccinationCertificate: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        vaccinationCertificateType: "image"
                    },
                    {
                        id: 5,
                        name: "Rocky",
                        species: "dog",
                        breed: "German Shepherd",
                        age: "4 years",
                        gender: "male",
                        size: "large",
                        location: "Seattle, WA",
                        vaccinated: "vaccinated",
                        amount: 4500,
                        description: "Rocky is a loyal and protective German Shepherd who was rescued from an abusive situation. He needs a patient owner who can help him regain trust.",
                        image: "https://images.unsplash.com/photo-1560743641-3914f2c45636?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        ownerId: "shelter1",
                        ownerType: "shelter",
                        status: "available",
                        vaccinationCertificate: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        vaccinationCertificateType: "image",
                        rescueLocation: "Abandoned in downtown Seattle",
                        medicalCondition: "Recovering from past trauma, needs patient handling"
                    },
                    {
                        id: 6,
                        name: "Mittens",
                        species: "cat",
                        breed: "Domestic Shorthair",
                        age: "2 years",
                        gender: "female",
                        size: "small",
                        location: "Portland, OR",
                        vaccinated: "vaccinated",
                        amount: 2000,
                        description: "Mittens is a sweet and playful cat who was found as a stray. She gets along well with other cats and would make a great addition to any home.",
                        image: "https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        ownerId: "shelter1",
                        ownerType: "shelter",
                        status: "available",
                        vaccinationCertificate: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        vaccinationCertificateType: "image",
                        rescueLocation: "Found in a park in Portland",
                        medicalCondition: "Healthy, spayed"
                    }
                ];
                localStorage.setItem('pets', JSON.stringify(samplePets));
            }
            
            if (!localStorage.getItem('applications')) {
                const sampleApplications = [
                    {
                        id: 1,
                        petId: 1,
                        applicantId: "adopter1",
                        applicantName: "John Doe",
                        applicantEmail: "john.doe@example.com",
                        applicantPhone: "(555) 123-4567",
                        applicantAddress: "123 Main St, New York, NY 10001",
                        homeType: "apartment",
                        hasYard: "no",
                        hasPets: "no",
                        petExperience: "I've had dogs growing up but this will be my first pet as an adult.",
                        adoptionReason: "I've always wanted a Golden Retriever and I now have the time and space to care for one properly.",
                        status: "pending",
                        appliedDate: "2023-05-15"
                    },
                    {
                        id: 2,
                        petId: 2,
                        applicantId: "adopter2",
                        applicantName: "Emily Johnson",
                        applicantEmail: "emily.j@example.com",
                        applicantPhone: "(555) 987-6543",
                        applicantAddress: "456 Oak Ave, Los Angeles, CA 90001",
                        homeType: "house",
                        hasYard: "yes",
                        hasPets: "yes",
                        petExperience: "I've had cats my whole life and currently have one other cat.",
                        adoptionReason: "I'm looking for a companion for my current cat and fell in love with Luna's photo.",
                        status: "approved",
                        appliedDate: "2023-05-10"
                    }
                ];
                localStorage.setItem('applications', JSON.stringify(sampleApplications));
            }
            
            if (!localStorage.getItem('users')) {
                const sampleUsers = [
                    {
                        id: "adopter1",
                        name: "John Doe",
                        email: "john.doe@example.com",
                        password: "password123",
                        role: "adopter",
                        phone: "(555) 123-4567",
                        address: "123 Main St, New York, NY 10001",
                        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        preferences: {
                            petTypes: "Dogs, Cats",
                            homeType: "Apartment",
                            hasYard: "No",
                            hasPets: "None"
                        }
                    },
                    {
                        id: "adopter2",
                        name: "Emily Johnson",
                        email: "emily.j@example.com",
                        password: "password123",
                        role: "adopter",
                        phone: "(555) 987-6543",
                        address: "456 Oak Ave, Los Angeles, CA 90001",
                        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        preferences: {
                            petTypes: "Cats",
                            homeType: "House",
                            hasYard: "Yes",
                            hasPets: "1 cat"
                        }
                    },
                    {
                        id: "owner1",
                        name: "Jane Smith",
                        email: "jane.smith@example.com",
                        password: "password123",
                        role: "owner",
                        phone: "(555) 555-1234",
                        address: "789 Pine St, San Francisco, CA 94102",
                        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        shelterInfo: {
                            name: "Happy Paws Rescue",
                            experience: "5 years",
                            specialization: "Dogs and Cats"
                        }
                    },
                    {
                        id: "owner2",
                        name: "Mike Johnson",
                        email: "mike.j@example.com",
                        password: "password123",
                        role: "owner",
                        phone: "(555) 555-5678",
                        address: "321 Elm St, Chicago, IL 60601",
                        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        shelterInfo: {
                            name: "Second Chance Pets",
                            experience: "3 years",
                            specialization: "All small animals"
                        }
                    },
                    {
                        id: "shelter1",
                        name: "Hope Animal Shelter",
                        email: "hope.shelter@example.com",
                        password: "password123",
                        role: "shelter",
                        phone: "(555) 444-9999",
                        address: "654 Rescue Rd, Seattle, WA 98101",
                        avatar: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                        shelterInfo: {
                            name: "Hope Animal Shelter",
                            experience: "10 years",
                            specialization: "All animals",
                            capacity: "50 animals"
                        }
                    }
                ];
                localStorage.setItem('users', JSON.stringify(sampleUsers));
            }
            
            if (!localStorage.getItem('nextPetId')) {
                localStorage.setItem('nextPetId', '7');
            }
            
            if (!localStorage.getItem('nextApplicationId')) {
                localStorage.setItem('nextApplicationId', '3');
            }
            
            if (!localStorage.getItem('nextUserId')) {
                localStorage.setItem('nextUserId', '6');
            }
            
            if (!localStorage.getItem('followupRequests')) {
                const sampleFollowups = [
                    {
                        id: 1,
                        adopterId: "adopter1",
                        petId: 1,
                        ownerId: "owner1",
                        title: "Health Check-up Update",
                        description: "We would like to check on how Buddy is doing. Please provide recent photos and an update on his health and behavior.",
                        type: "health",
                        dueDate: "2023-07-15",
                        status: "pending",
                        createdDate: "2023-06-15",
                        response: null
                    },
                    {
                        id: 2,
                        adopterId: "adopter2",
                        petId: 2,
                        ownerId: "owner1",
                        title: "Vaccination Records Request",
                        description: "Please share Luna's recent vaccination records and any health certificates from your veterinarian.",
                        type: "vaccination",
                        dueDate: "2023-07-10",
                        status: "responded",
                        createdDate: "2023-06-10",
                        response: {
                            message: "Luna is doing great! She had her annual check-up last week and received all necessary vaccinations. She's healthy and happy.",
                            images: [
                                "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
                                "https://images.unsplash.com/photo-1543852786-1cf6624b9987?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
                            ],
                            documents: [],
                            respondedDate: "2023-06-20"
                        }
                    }
                ];
                localStorage.setItem('followupRequests', JSON.stringify(sampleFollowups));
            }
            
            if (!localStorage.getItem('nextFollowupId')) {
                localStorage.setItem('nextFollowupId', '3');
            }
            
            if (!localStorage.getItem('agreements')) {
                localStorage.setItem('agreements', JSON.stringify([]));
            }
        }

        // Set up all event listeners
        function setupEventListeners() {
            // Navigation
            document.querySelectorAll('.nav-link, .auth-link, [data-page], .footer-links a').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const pageId = this.getAttribute('data-page');
                    if (pageId) {
                        showPage(pageId);
                    }
                });
            });
            
            // Mobile menu toggle
            document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
                document.querySelector('.nav-links').classList.toggle('active');
            });
            
            // Portal navigation
            document.querySelectorAll('.portal-nav-link').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const sectionId = this.getAttribute('data-section');
                    if (sectionId === 'logout') return;
                    
                    showPortalSection(sectionId);
                });
            });
            
            // Role selection
            document.querySelectorAll('.role-option').forEach(option => {
                option.addEventListener('click', function() {
                    document.querySelectorAll('.role-option').forEach(o => o.classList.remove('active'));
                    this.classList.add('active');
                });
            });
            
            // Auth forms
            document.getElementById('login-form').addEventListener('submit', handleLogin);
            document.getElementById('signup-form').addEventListener('submit', handleSignup);
            
            // Logout buttons
            document.getElementById('logout-nav').addEventListener('click', logout);
            document.getElementById('adopter-logout').addEventListener('click', logout);
            document.getElementById('owner-logout').addEventListener('click', logout);
            document.getElementById('shelter-logout').addEventListener('click', logout);
            
            // Search and filter
            document.querySelector('.search-btn').addEventListener('click', filterPets);
            document.querySelector('.search-input').addEventListener('keyup', filterPets);
            document.getElementById('species-filter').addEventListener('change', filterPets);
            document.getElementById('size-filter').addEventListener('change', filterPets);
            document.getElementById('source-filter').addEventListener('change', filterPets);
            
            // Modal controls
            document.getElementById('close-pet-modal').addEventListener('click', () => {
                document.getElementById('pet-detail-modal').classList.remove('active');
            });
            
            document.getElementById('cancel-pet-modal').addEventListener('click', () => {
                document.getElementById('pet-detail-modal').classList.remove('active');
            });
            
            document.getElementById('apply-adoption-btn').addEventListener('click', () => {
                document.getElementById('pet-detail-modal').classList.remove('active');
                document.getElementById('adoption-form-modal').classList.add('active');
            });
            
            document.getElementById('close-form-modal').addEventListener('click', () => {
                document.getElementById('adoption-form-modal').classList.remove('active');
            });
            
            document.getElementById('cancel-form').addEventListener('click', () => {
                document.getElementById('adoption-form-modal').classList.remove('active');
            });
            
            document.getElementById('adoption-form').addEventListener('submit', submitAdoptionForm);
            
            // Owner portal modals
            document.getElementById('add-pet-btn').addEventListener('click', () => {
                openAddPetModal('owner');
            });
            
            // Shelter portal modals
            document.getElementById('add-shelter-pet-btn').addEventListener('click', () => {
                openAddPetModal('shelter');
            });
            
            document.getElementById('close-add-pet-modal').addEventListener('click', () => {
                document.getElementById('add-pet-modal').classList.remove('active');
            });
            
            document.getElementById('cancel-add-pet').addEventListener('click', () => {
                document.getElementById('add-pet-modal').classList.remove('active');
            });
            
            document.getElementById('add-pet-form').addEventListener('submit', savePet);
            
            // Contact details modal
            document.getElementById('close-contact-modal').addEventListener('click', () => {
                document.getElementById('contact-details-modal').classList.remove('active');
            });
            
            document.getElementById('close-contact-btn').addEventListener('click', () => {
                document.getElementById('contact-details-modal').classList.remove('active');
            });
            
            // Certificate
            document.getElementById('close-certificate-modal').addEventListener('click', () => {
                document.getElementById('certificate-modal').classList.remove('active');
            });
            
            document.getElementById('close-certificate').addEventListener('click', () => {
                document.getElementById('certificate-modal').classList.remove('active');
            });
            
            document.getElementById('print-certificate').addEventListener('click', () => {
                window.print();
            });
            
            // Edit profile
            document.getElementById('edit-adopter-profile').addEventListener('click', () => {
                openEditProfileModal('adopter');
            });
            
            document.getElementById('edit-owner-profile').addEventListener('click', () => {
                openEditProfileModal('owner');
            });
            
            document.getElementById('edit-shelter-profile').addEventListener('click', () => {
                openEditProfileModal('shelter');
            });
            
            document.getElementById('close-edit-profile-modal').addEventListener('click', () => {
                document.getElementById('edit-profile-modal').classList.remove('active');
            });
            
            document.getElementById('cancel-edit-profile').addEventListener('click', () => {
                document.getElementById('edit-profile-modal').classList.remove('active');
            });
            
            document.getElementById('edit-profile-form').addEventListener('submit', saveProfileChanges);
            
            // Edit application
            document.getElementById('close-edit-application-modal').addEventListener('click', () => {
                document.getElementById('edit-application-modal').classList.remove('active');
            });
            
            document.getElementById('cancel-edit-application').addEventListener('click', () => {
                document.getElementById('edit-application-modal').classList.remove('active');
            });
            
            document.getElementById('edit-application-form').addEventListener('submit', updateApplication);
            
            // Delete confirmation
            document.getElementById('close-delete-modal').addEventListener('click', () => {
                document.getElementById('delete-confirmation-modal').classList.remove('active');
            });
            
            document.getElementById('cancel-delete').addEventListener('click', () => {
                document.getElementById('delete-confirmation-modal').classList.remove('active');
            });
            
            document.getElementById('confirm-delete').addEventListener('click', confirmDelete);
            
            // Profile avatar click
            document.getElementById('adopter-avatar').addEventListener('click', () => {
                openEditProfileModal('adopter');
            });
            
            document.getElementById('owner-avatar').addEventListener('click', () => {
                openEditProfileModal('owner');
            });
            
            document.getElementById('shelter-avatar').addEventListener('click', () => {
                openEditProfileModal('shelter');
            });
            
            // File upload handlers
            document.getElementById('profile-image-upload').addEventListener('change', handleProfileImageUpload);
            document.getElementById('pet-image-upload').addEventListener('change', handlePetImageUpload);
            
            // Vaccination certificate handlers
            document.getElementById('pet-vaccination').addEventListener('change', function() {
                const vaccinationSection = document.getElementById('vaccination-certificate-section');
                if (this.value === 'vaccinated') {
                    vaccinationSection.style.display = 'block';
                } else {
                    vaccinationSection.style.display = 'none';
                    // Clear any uploaded certificate when status changes to not vaccinated
                    document.getElementById('vaccination-certificate-upload').value = '';
                    document.getElementById('vaccination-certificate-preview').style.display = 'none';
                    document.getElementById('vaccination-file-upload-text').textContent = 'Upload Vaccination Certificate (Image or PDF)';
                }
            });
            
            document.getElementById('vaccination-certificate-upload').addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(event) {
                        // Check if it's an image or PDF
                        if (file.type.startsWith('image/')) {
                            document.getElementById('vaccination-certificate-preview').src = event.target.result;
                            document.getElementById('vaccination-certificate-preview').style.display = 'block';
                        } else if (file.type === 'application/pdf') {
                            // For PDF, we'll show a placeholder image
                            document.getElementById('vaccination-certificate-preview').src = 'https://cdn-icons-png.flaticon.com/512/337/337946.png';
                            document.getElementById('vaccination-certificate-preview').style.display = 'block';
                        }
                        document.getElementById('vaccination-file-upload-text').textContent = 'Change certificate';
                    };
                    reader.readAsDataURL(file);
                }
            });
            
            // Vaccination certificate modal
            document.getElementById('view-vaccination-certificate').addEventListener('click', function() {
                const petId = parseInt(document.getElementById('apply-adoption-btn').getAttribute('data-pet-id'));
                const pets = JSON.parse(localStorage.getItem('pets')) || [];
                const pet = pets.find(p => p.id === petId);
                
                if (!pet || !pet.vaccinationCertificate) return;
                
                const certificateContent = document.getElementById('vaccination-certificate-content');
                certificateContent.innerHTML = '';
                
                // Check if certificate is an image or PDF
                if (pet.vaccinationCertificateType === 'image') {
                    const img = document.createElement('img');
                    img.src = pet.vaccinationCertificate;
                    img.alt = 'Vaccination Certificate';
                    img.className = 'certificate-image';
                    certificateContent.appendChild(img);
                    
                    // Set up download for image
                    document.getElementById('download-vaccination-certificate').setAttribute('data-certificate', pet.vaccinationCertificate);
                    document.getElementById('download-vaccination-certificate').setAttribute('data-filename', `vaccination_certificate_${pet.name}.jpg`);
                    document.getElementById('download-vaccination-certificate').setAttribute('data-type', 'image');
                } else if (pet.vaccinationCertificateType === 'pdf') {
                    // For PDF, we'll show a message and download button
                    const message = document.createElement('p');
                    message.textContent = 'This is a PDF vaccination certificate. Click download to view the full document.';
                    certificateContent.appendChild(message);
                    
                    // Store the PDF data for download
                    document.getElementById('download-vaccination-certificate').setAttribute('data-certificate', pet.vaccinationCertificate);
                    document.getElementById('download-vaccination-certificate').setAttribute('data-filename', `vaccination_certificate_${pet.name}.pdf`);
                    document.getElementById('download-vaccination-certificate').setAttribute('data-type', 'pdf');
                }
                
                document.getElementById('vaccination-certificate-modal').classList.add('active');
            });
            
            document.getElementById('close-vaccination-certificate-modal').addEventListener('click', function() {
                document.getElementById('vaccination-certificate-modal').classList.remove('active');
            });
            
            document.getElementById('close-vaccination-certificate').addEventListener('click', function() {
                document.getElementById('vaccination-certificate-modal').classList.remove('active');
            });
            
            // Dynamic vaccination certificate download
            document.getElementById('download-vaccination-certificate').addEventListener('click', function() {
                const certificateData = this.getAttribute('data-certificate');
                const filename = this.getAttribute('data-filename');
                const type = this.getAttribute('data-type');
                
                if (certificateData) {
                    if (type === 'image') {
                        // For images, create a download link
                        const link = document.createElement('a');
                        link.href = certificateData;
                        link.download = filename;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                    } else if (type === 'pdf') {
                        // For PDFs stored as base64
                        try {
                            // Convert base64 to blob
                            const byteCharacters = atob(certificateData.split(',')[1]);
                            const byteNumbers = new Array(byteCharacters.length);
                            for (let i = 0; i < byteCharacters.length; i++) {
                                byteNumbers[i] = byteCharacters.charCodeAt(i);
                            }
                            const byteArray = new Uint8Array(byteNumbers);
                            const blob = new Blob([byteArray], {type: 'application/pdf'});
                            
                            // Create download link
                            const url = window.URL.createObjectURL(blob);
                            const link = document.createElement('a');
                            link.href = url;
                            link.download = filename;
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                            window.URL.revokeObjectURL(url);
                        } catch (error) {
                            console.error('Error downloading PDF:', error);
                            alert('Error downloading certificate. Please try again.');
                        }
                    }
                }
            });
            
            // Assessment modal controls
            document.getElementById('close-assessment-modal').addEventListener('click', () => {
                document.getElementById('assessment-modal').classList.remove('active');
            });
            
            document.getElementById('prev-question').addEventListener('click', prevQuestion);
            document.getElementById('next-question').addEventListener('click', nextQuestion);
            document.getElementById('retake-assessment').addEventListener('click', retakeAssessment);
            document.getElementById('assessment-form').addEventListener('submit', submitAssessment);
            
            // Agreement modal controls
            document.getElementById('close-agreement-modal').addEventListener('click', () => {
                document.getElementById('agreement-modal').classList.remove('active');
            });
            
            document.getElementById('cancel-agreement').addEventListener('click', () => {
                document.getElementById('agreement-modal').classList.remove('active');
            });
            
            document.getElementById('clear-signature').addEventListener('click', clearSignature);
            document.getElementById('agree-terms').addEventListener('change', toggleAgreementSubmit);
            document.getElementById('submit-agreement').addEventListener('click', submitAgreement);
            
            // Follow-up modal controls
            document.getElementById('close-followup-response-modal').addEventListener('click', () => {
                document.getElementById('followup-response-modal').classList.remove('active');
            });
            
            document.getElementById('followup-upload-area').addEventListener('click', () => {
                document.getElementById('followup-files').click();
            });
            
            document.getElementById('followup-files').addEventListener('change', handleFollowupFileUpload);
            document.getElementById('cancel-response').addEventListener('click', cancelResponse);
            document.getElementById('submit-response').addEventListener('click', submitResponse);
            
            // Create follow-up modal controls
            document.getElementById('close-create-followup-modal').addEventListener('click', () => {
                document.getElementById('create-followup-modal').classList.remove('active');
            });
            
            document.getElementById('cancel-create-followup').addEventListener('click', () => {
                document.getElementById('create-followup-modal').classList.remove('active');
            });
            
            document.getElementById('create-followup-form').addEventListener('submit', createFollowupRequest);
            
            // Owner/Shelter portal follow-up section
            document.querySelectorAll('.create-followup-btn').forEach(btn => {
                btn.addEventListener('click', openCreateFollowupModal);
            });
        }

        // Initialize signature pad
        function initializeSignaturePad() {
            const canvas = document.getElementById('signature-pad');
            if (!canvas) return;
            
            const ctx = canvas.getContext('2d');
            let isDrawing = false;
            let lastX = 0;
            let lastY = 0;
            
            // Set canvas size
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
            
            // Set canvas style
            ctx.strokeStyle = '#333';
            ctx.lineWidth = 2;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            
            // Drawing functions
            function startDrawing(e) {
                isDrawing = true;
                [lastX, lastY] = getCoordinates(e);
            }
            
            function draw(e) {
                if (!isDrawing) return;
                
                const [x, y] = getCoordinates(e);
                
                ctx.beginPath();
                ctx.moveTo(lastX, lastY);
                ctx.lineTo(x, y);
                ctx.stroke();
                
                [lastX, lastY] = [x, y];
                
                // Enable submit button if signature exists
                const submitBtn = document.getElementById('submit-agreement');
                if (submitBtn) {
                    submitBtn.disabled = false;
                }
            }
            
            function stopDrawing() {
                isDrawing = false;
            }
            
            function getCoordinates(e) {
                let x, y;
                
                if (e.type.includes('touch')) {
                    x = e.touches[0].clientX - canvas.getBoundingClientRect().left;
                    y = e.touches[0].clientY - canvas.getBoundingClientRect().top;
                } else {
                    x = e.offsetX;
                    y = e.offsetY;
                }
                
                return [x, y];
            }
            
            // Event listeners for drawing
            canvas.addEventListener('mousedown', startDrawing);
            canvas.addEventListener('mousemove', draw);
            canvas.addEventListener('mouseup', stopDrawing);
            canvas.addEventListener('mouseout', stopDrawing);
            
            // Touch events for mobile
            canvas.addEventListener('touchstart', startDrawing);
            canvas.addEventListener('touchmove', draw);
            canvas.addEventListener('touchend', stopDrawing);
        }

        // Clear signature
        function clearSignature() {
            const canvas = document.getElementById('signature-pad');
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Disable submit button
            const submitBtn = document.getElementById('submit-agreement');
            if (submitBtn) {
                submitBtn.disabled = true;
            }
        }

        // Toggle agreement submit button
        function toggleAgreementSubmit() {
            const agreeCheckbox = document.getElementById('agree-terms');
            const submitBtn = document.getElementById('submit-agreement');
            const canvas = document.getElementById('signature-pad');
            
            if (agreeCheckbox.checked && canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data.some(channel => channel !== 0)) {
                submitBtn.disabled = false;
            } else {
                submitBtn.disabled = true;
            }
        }

        // Handle profile image upload
        function handleProfileImageUpload(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    document.getElementById('profile-image-preview').src = event.target.result;
                    document.getElementById('profile-image-preview').style.display = 'block';
                    document.getElementById('profile-file-upload-text').textContent = 'Change image';
                };
                reader.readAsDataURL(file);
            }
        }

        // Handle pet image upload
        function handlePetImageUpload(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    document.getElementById('pet-image-preview').src = event.target.result;
                    document.getElementById('pet-image-preview').style.display = 'block';
                    document.getElementById('file-upload-text').textContent = 'Change image';
                    };
                reader.readAsDataURL(file);
            }
        }

        // Check if user is logged in
        function isLoggedIn() {
            return localStorage.getItem('currentUser') !== null;
        }

        // Check login status and update UI
        function checkLoginStatus() {
            const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
            
            if (currentUser) {
                // User is logged in
                document.getElementById('login-nav').style.display = 'none';
                document.getElementById('signup-nav').style.display = 'none';
                document.getElementById('auth-buttons').style.display = 'none';
                document.getElementById('logout-nav').style.display = 'block';
                
                // Show appropriate portal based on role
                if (currentUser.role === 'adopter') {
                    document.getElementById('adopter-portal-nav').style.display = 'block';
                    document.getElementById('owner-portal-nav').style.display = 'none';
                    document.getElementById('shelter-portal-nav').style.display = 'none';
                    showPage('adopter-portal');
                    loadPets();
                    loadAdopterProfile(); // Load profile data immediately
                    loadFollowupRequests(); // Load follow-up requests
                } else if (currentUser.role === 'owner') {
                    document.getElementById('owner-portal-nav').style.display = 'block';
                    document.getElementById('adopter-portal-nav').style.display = 'none';
                    document.getElementById('shelter-portal-nav').style.display = 'none';
                    showPage('owner-portal');
                    loadOwnerPets();
                    loadOwnerProfile(); // Load profile data immediately
                    loadFollowupManagement(); // Load follow-up management
                } else if (currentUser.role === 'shelter') {
                    document.getElementById('shelter-portal-nav').style.display = 'block';
                    document.getElementById('adopter-portal-nav').style.display = 'none';
                    document.getElementById('owner-portal-nav').style.display = 'none';
                    showPage('shelter-portal');
                    loadShelterPets();
                    loadShelterProfile(); // Load profile data immediately
                    loadShelterFollowupManagement(); // Load follow-up management
                }
            } else {
                // User is not logged in
                document.getElementById('login-nav').style.display = 'block';
                document.getElementById('signup-nav').style.display = 'block';
                document.getElementById('auth-buttons').style.display = 'flex';
                document.getElementById('adopter-portal-nav').style.display = 'none';
                document.getElementById('owner-portal-nav').style.display = 'none';
                document.getElementById('shelter-portal-nav').style.display = 'none';
                document.getElementById('logout-nav').style.display = 'none';
                showPage('home');
            }
        }

        // Show the selected page and hide others
        function showPage(pageId) {
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            document.getElementById(pageId).classList.add('active');
            
            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-page') === pageId) {
                    link.classList.add('active');
                }
            });
            
            // Close mobile menu if open
            document.querySelector('.nav-links').classList.remove('active');
            
            // Load appropriate data for the page
            if (pageId === 'adopter-portal') {
                loadPets();
                loadAdopterProfile();
                loadFollowupRequests();
            } else if (pageId === 'owner-portal') {
                loadOwnerPets();
                loadOwnerProfile();
                loadFollowupManagement();
            } else if (pageId === 'shelter-portal') {
                loadShelterPets();
                loadShelterProfile();
                loadShelterFollowupManagement();
            }
        }

        // Show portal section and hide others
        function showPortalSection(sectionId) {
            // Get the parent portal
            const portal = document.querySelector('.page.active');
            
            // Hide all sections in this portal
            portal.querySelectorAll('.portal-section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Show the selected section
            portal.querySelector(`#${sectionId}`).classList.add('active');
            
            // Update active portal nav link
            portal.querySelectorAll('.portal-nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === sectionId) {
                    link.classList.add('active');
                }
            });
            
            // Load appropriate data for the section
            if (sectionId === 'browse-pets') {
                loadPets();
            } else if (sectionId === 'my-applications') {
                loadApplications();
            } else if (sectionId === 'my-profile') {
                loadAdopterProfile();
                loadFollowupRequests();
            } else if (sectionId === 'my-pets') {
                loadOwnerPets();
            } else if (sectionId === 'adoption-requests') {
                loadAdoptionRequests();
            } else if (sectionId === 'owner-profile') {
                loadOwnerProfile();
                loadFollowupManagement();
            } else if (sectionId === 'shelter-pets') {
                loadShelterPets();
            } else if (sectionId === 'shelter-requests') {
                loadShelterRequests();
            } else if (sectionId === 'shelter-profile') {
                loadShelterProfile();
                loadShelterFollowupManagement();
            }
        }

        // Handle login
        function handleLogin(e) {
            e.preventDefault();
            
            const email = document.getElementById('login-email').value;
            const password = document.getElementById('login-password').value;
            const role = document.querySelector('.role-option.active').getAttribute('data-role');
            
                // Send login request to backend API
                fetch('/api/login/', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': getCookie('csrftoken')
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password,
                        role: role
                    })
                })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        // Store current user in localStorage
                        localStorage.setItem('currentUser', JSON.stringify(data.user));
                        document.getElementById('login-form').reset();
                        checkLoginStatus();
                        alert('Login successful!');
                        // Redirect to appropriate portal
                        if (role === 'adopter') {
                            showPage('adopter-portal');
                        } else if (role === 'owner') {
                            showPage('owner-portal');
                        } else if (role === 'shelter') {
                            showPage('shelter-portal');
                        }
                    } else {
                        alert('Login failed: ' + data.message);
                    }
                })
                .catch(error => {
                    console.error('Login error:', error);
                    alert('An error occurred during login. Please try again.');
                });
        }

        // Handle signup
        function handleSignup(e) {
            e.preventDefault();
            
            const name = document.getElementById('signup-name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const phone = document.getElementById('signup-phone').value;
            const address = document.getElementById('signup-address').value;
            const role = document.querySelector('.role-option.active').getAttribute('data-role');
            
                // Send signup request to backend API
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
                        // Store current user in localStorage
                        localStorage.setItem('currentUser', JSON.stringify(data.user));
                        document.getElementById('signup-form').reset();
                        checkLoginStatus();
                        alert('Account created successfully! You are now logged in.');
                        // Redirect to home page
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

        // Logout user
        function logout() {
            localStorage.removeItem('currentUser');
            checkLoginStatus();
            alert('You have been logged out.');
        }

        // Load and display pets for adopters
        function loadPets() {
            const petsContainer = document.getElementById('pets-container');
            const pets = JSON.parse(localStorage.getItem('pets')) || [];
            const availablePets = pets.filter(pet => pet.status === 'available');
            
            petsContainer.innerHTML = '';
            
            if (availablePets.length === 0) {
                petsContainer.innerHTML = '<p style="text-align: center; grid-column: 1 / -1; padding: 2rem;">No pets available for adoption at the moment.</p>';
                return;
            }
            
            availablePets.forEach(pet => {
                const petCard = document.createElement('div');
                petCard.className = 'pet-card fade-in';
                
                // Add shelter tag if pet is from a shelter
                const shelterTag = pet.ownerType === 'shelter' ? '<span class="shelter-tag">Shelter Pet</span>' : '';
                
                petCard.innerHTML = `
                    <img src="${pet.image}" alt="${pet.name}" class="pet-image">
                    <div class="pet-info">
                        <h3 class="pet-name">${pet.name} ${shelterTag}</h3>
                        <div class="pet-details">
                            <span class="pet-detail">${pet.breed}</span>
                            <span class="pet-detail">${pet.age}</span>
                            <span class="pet-detail">${pet.gender}</span>
                        </div>
                        <div class="pet-location">
                            <span>📍 ${pet.location}</span>
                        </div>
                        <span class="vaccination-status ${pet.vaccinated === 'vaccinated' ? 'vaccinated' : 'not-vaccinated'}">
                            ${pet.vaccinated === 'vaccinated' ? 'Vaccinated' : 'Not Vaccinated'}
                        </span>
                        <div class="card-actions">
                            <button class="btn btn-outline view-details-btn" data-pet-id="${pet.id}">View Details</button>
                        </div>
                    </div>
                `;
                petsContainer.appendChild(petCard);
            });
            
            // Add event listeners to view details buttons
            document.querySelectorAll('.view-details-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const petId = parseInt(this.getAttribute('data-pet-id'));
                    showPetDetails(petId);
                });
            });
        }

        // Filter pets based on search and filter criteria
        function filterPets() {
            const searchTerm = document.querySelector('.search-input').value.toLowerCase();
            const speciesFilter = document.getElementById('species-filter').value;
            const sizeFilter = document.getElementById('size-filter').value;
            const sourceFilter = document.getElementById('source-filter').value;
            
            const pets = JSON.parse(localStorage.getItem('pets')) || [];
            const availablePets = pets.filter(pet => pet.status === 'available');
            const filteredPets = availablePets.filter(pet => {
                const matchesSearch = pet.name.toLowerCase().includes(searchTerm) || 
                                     pet.breed.toLowerCase().includes(searchTerm);
                const matchesSpecies = speciesFilter === 'all' || pet.species === speciesFilter;
                const matchesSize = sizeFilter === 'all' || pet.size === sizeFilter;
                const matchesSource = sourceFilter === 'all' || pet.ownerType === sourceFilter;
                
                return matchesSearch && matchesSpecies && matchesSize && matchesSource;
            });
            
            const petsContainer = document.getElementById('pets-container');
            petsContainer.innerHTML = '';
            
            if (filteredPets.length === 0) {
                petsContainer.innerHTML = '<p style="text-align: center; grid-column: 1 / -1; padding: 2rem;">No pets found matching your criteria.</p>';
                return;
            }
            
            filteredPets.forEach(pet => {
                const petCard = document.createElement('div');
                petCard.className = 'pet-card fade-in';
                
                // Add shelter tag if pet is from a shelter
                const shelterTag = pet.ownerType === 'shelter' ? '<span class="shelter-tag">Shelter Pet</span>' : '';
                
                petCard.innerHTML = `
                    <img src="${pet.image}" alt="${pet.name}" class="pet-image">
                    <div class="pet-info">
                        <h3 class="pet-name">${pet.name} ${shelterTag}</h3>
                        <div class="pet-details">
                            <span class="pet-detail">${pet.breed}</span>
                            <span class="pet-detail">${pet.age}</span>
                            <span class="pet-detail">${pet.gender}</span>
                        </div>
                        <div class="pet-location">
                            <span>📍 ${pet.location}</span>
                        </div>
                        <span class="vaccination-status ${pet.vaccinated === 'vaccinated' ? 'vaccinated' : 'not-vaccinated'}">
                            ${pet.vaccinated === 'vaccinated' ? 'Vaccinated' : 'Not Vaccinated'}
                        </span>
                        <div class="card-actions">
                            <button class="btn btn-outline view-details-btn" data-pet-id="${pet.id}">View Details</button>
                        </div>
                    </div>
                `;
                petsContainer.appendChild(petCard);
            });
            
            // Add event listeners to view details buttons
            document.querySelectorAll('.view-details-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const petId = parseInt(this.getAttribute('data-pet-id'));
                    showPetDetails(petId);
                });
            });
        }

        // Show pet details in modal
        function showPetDetails(petId) {
            const pets = JSON.parse(localStorage.getItem('pets')) || [];
            const pet = pets.find(p => p.id === petId);
            
            if (!pet) return;
            
            document.getElementById('pet-modal-name').textContent = pet.name;
            document.getElementById('pet-modal-image').src = pet.image;
            document.getElementById('pet-modal-image').alt = pet.name;
            document.getElementById('pet-modal-breed').textContent = pet.breed;
            document.getElementById('pet-modal-age').textContent = pet.age;
            document.getElementById('pet-modal-gender').textContent = pet.gender;
            document.getElementById('pet-modal-size').textContent = pet.size;
            document.getElementById('pet-modal-location').textContent = pet.location;
            document.getElementById('pet-modal-vaccination').textContent = 
                pet.vaccinated === 'vaccinated' ? 'Vaccinated' : 'Not Vaccinated';
            document.getElementById('pet-modal-amount').textContent = `Adoption Fee: ₹${pet.amount ? pet.amount.toLocaleString('en-IN') : '0'}`;
            document.getElementById('pet-modal-description').textContent = pet.description;
            
            // Show/hide rescue location and medical condition for shelter pets
            const rescueLocationContainer = document.getElementById('pet-modal-rescue-location-container');
            const medicalConditionContainer = document.getElementById('pet-modal-medical-condition-container');
            
            if (pet.ownerType === 'shelter') {
                rescueLocationContainer.style.display = 'flex';
                medicalConditionContainer.style.display = 'flex';
                document.getElementById('pet-modal-rescue-location').textContent = pet.rescueLocation || 'Not specified';
                document.getElementById('pet-modal-medical-condition').textContent = pet.medicalCondition || 'Not specified';
            } else {
                rescueLocationContainer.style.display = 'none';
                medicalConditionContainer.style.display = 'none';
            }
            
            // Show/hide vaccination certificate section based on vaccination status
            const vaccinationSection = document.getElementById('pet-modal-vaccination-certificate');
            if (pet.vaccinated === 'vaccinated' && pet.vaccinationCertificate) {
                vaccinationSection.style.display = 'block';
                document.getElementById('view-vaccination-certificate').setAttribute('data-pet-id', petId);
            } else {
                vaccinationSection.style.display = 'none';
            }
            
            // Store the current pet ID for the adoption form
            document.getElementById('apply-adoption-btn').setAttribute('data-pet-id', petId);
            
            document.getElementById('pet-detail-modal').classList.add('active');
        }

        // Load and display adoption applications for adopters
        function loadApplications() {
            const applicationsContainer = document.getElementById('applications-container');
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            const pets = JSON.parse(localStorage.getItem('pets')) || [];
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            
            const userApplications = applications.filter(app => app.applicantId === currentUser.id);
            
            applicationsContainer.innerHTML = '';
            
            if (userApplications.length === 0) {
                applicationsContainer.innerHTML = '<p style="text-align: center; padding: 2rem;">You haven\'t submitted any adoption applications yet.</p>';
                return;
            }
            
            userApplications.forEach(application => {
                const pet = pets.find(p => p.id === application.petId);
                if (!pet) return;
                
                const applicationCard = document.createElement('div');
                applicationCard.className = 'application-card fade-in';
                
                let actionButtons = '';
                if (application.status === 'pending') {
                    actionButtons = `
                        <div class="application-actions">
                            <button class="action-btn edit-application-btn" data-application-id="${application.id}" title="Edit Application">✏️</button>
                            <button class="action-btn delete-application-btn" data-application-id="${application.id}" title="Delete Application">🗑️</button>
                        </div>
                    `;
                } else if (application.status === 'approved') {
                    actionButtons = `
                        <button class="btn btn-primary view-contact-btn" data-application-id="${application.id}" style="margin-top: 1rem;">View Owner Contact</button>
                        <div class="application-actions">
                            <button class="action-btn delete-application-btn" data-application-id="${application.id}" title="Delete Application">🗑️</button>
                        </div>
                    `;
                } else if (application.status === 'completed') {
                    actionButtons = `
                        <button class="btn btn-primary view-certificate-btn" data-application-id="${application.id}" style="margin-top: 1rem;">View Certificate</button>
                        <div class="application-actions">
                            <button class="action-btn delete-application-btn" data-application-id="${application.id}" title="Delete Application">🗑️</button>
                        </div>
                    `;
                } else {
                    actionButtons = `
                        <div class="application-actions">
                            <button class="action-btn delete-application-btn" data-application-id="${application.id}" title="Delete Application">🗑️</button>
                        </div>
                    `;
                }
                
                applicationCard.innerHTML = `
                    <img src="${pet.image}" alt="${pet.name}" class="application-pet-image">
                    <div class="application-details">
                        <h3 class="application-pet-name">${pet.name}</h3>
                        <div class="application-info">
                            <span><strong>Applied:</strong> ${application.appliedDate}</span>
                            <span class="application-status status-${application.status}">
                                ${application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                            </span>
                        </div>
                        <p><strong>Applicant:</strong> ${application.applicantName}</p>
                        <p><strong>Email:</strong> ${application.applicantEmail}</p>
                        <p><strong>Phone:</strong> ${application.applicantPhone}</p>
                        ${actionButtons}
                    </div>
                `;
                applicationsContainer.appendChild(applicationCard);
            });
            
            // Add event listeners to view contact buttons
            document.querySelectorAll('.view-contact-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const applicationId = parseInt(this.getAttribute('data-application-id'));
                    showOwnerContact(applicationId);
                });
            });
            
            // Add event listeners to view certificate buttons
            document.querySelectorAll('.view-certificate-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const applicationId = parseInt(this.getAttribute('data-application-id'));
                    showAdoptionCertificate(applicationId);
                });
            });
            
            // Add event listeners to edit application buttons
            document.querySelectorAll('.edit-application-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const applicationId = parseInt(this.getAttribute('data-application-id'));
                    openEditApplicationModal(applicationId);
                });
            });
            
            // Add event listeners to delete application buttons
            document.querySelectorAll('.delete-application-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const applicationId = parseInt(this.getAttribute('data-application-id'));
                    openDeleteConfirmation('application', applicationId);
                });
            });
        }

        // Submit adoption form
        function submitAdoptionForm(e) {
            e.preventDefault();
            
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const petId = parseInt(document.getElementById('apply-adoption-btn').getAttribute('data-pet-id'));
            const today = new Date();
            const formattedDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
            
            const application = {
                id: parseInt(localStorage.getItem('nextApplicationId')),
                petId: petId,
                applicantId: currentUser.id,
                applicantName: document.getElementById('applicant-name').value,
                applicantEmail: document.getElementById('applicant-email').value,
                applicantPhone: document.getElementById('applicant-phone').value,
                applicantAddress: document.getElementById('applicant-address').value,
                homeType: document.getElementById('home-type').value,
                hasYard: document.getElementById('has-yard').value,
                hasPets: document.getElementById('has-pets').value,
                petExperience: document.getElementById('pet-experience').value,
                adoptionReason: document.getElementById('adoption-reason').value,
                status: 'pending',
                appliedDate: formattedDate
            };
            
            // Save application to localStorage
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            applications.push(application);
            localStorage.setItem('applications', JSON.stringify(applications));
            
            // Increment next application ID
            localStorage.setItem('nextApplicationId', (application.id + 1).toString());
            
            // Close modal and reset form
            document.getElementById('adoption-form-modal').classList.remove('active');
            document.getElementById('adoption-form').reset();
            
            // Show assessment after application submission
            showAssessment(petId);
        }

        // Show assessment after application submission
        function showAssessment(petId) {
            // Reset assessment state
            currentQuestionIndex = 0;
            assessmentAnswers = [];
            
            // Store the pet ID for later use
            assessmentPetId = petId;
            
            // Show the assessment modal
            document.getElementById('assessment-modal').classList.add('active');
            
            // Load the first question
            loadQuestion(currentQuestionIndex);
        }

        // Load assessment question
        function loadQuestion(index) {
            const questionsContainer = document.getElementById('assessment-questions');
            const progressFill = document.getElementById('assessment-progress');
            const progressText = document.getElementById('progress-text');
            const nextBtn = document.getElementById('next-question');
            const prevBtn = document.getElementById('prev-question');
            const completeSection = document.getElementById('assessment-complete');
            
            // Update progress
            const progress = ((index + 1) / assessmentQuestions.length) * 100;
            progressFill.style.width = `${progress}%`;
            progressText.textContent = `Question ${index + 1} of ${assessmentQuestions.length}`;
            
            // Show/hide navigation buttons
            prevBtn.style.display = index === 0 ? 'none' : 'inline-block';
            
            if (index === assessmentQuestions.length - 1) {
                nextBtn.textContent = 'Finish';
            } else {
                nextBtn.textContent = 'Next';
            }
            
            // Show questions or completion section
            if (index < assessmentQuestions.length) {
                questionsContainer.style.display = 'block';
                completeSection.style.display = 'none';
                
                const question = assessmentQuestions[index];
                
                let optionsHtml = '';
                question.options.forEach((option, i) => {
                    const isSelected = assessmentAnswers[index] === i;
                    optionsHtml += `
                        <label class="option-label ${isSelected ? 'selected' : ''}">
                            <input type="radio" class="option-input" name="question-${question.id}" value="${i}" ${isSelected ? 'checked' : ''}>
                            <span class="option-text">${option.text}</span>
                            <span class="option-score">+${option.score}</span>
                        </label>
                    `;
                });
                
                questionsContainer.innerHTML = `
                    <div class="assessment-question">
                        <div class="question-text">${question.question}</div>
                        <div class="question-options">
                            ${optionsHtml}
                        </div>
                    </div>
                `;
                
                // Add event listeners to options
                document.querySelectorAll('.option-input').forEach(input => {
                    input.addEventListener('change', function() {
                        // Update selected state
                        document.querySelectorAll('.option-label').forEach(label => {
                            label.classList.remove('selected');
                        });
                        this.closest('.option-label').classList.add('selected');
                        
                        // Store answer
                        assessmentAnswers[index] = parseInt(this.value);
                    });
                });
            } else {
                // Show completion section
                questionsContainer.style.display = 'none';
                completeSection.style.display = 'block';
                
                // Calculate score
                const totalScore = assessmentAnswers.reduce((total, answerIndex, qIndex) => {
                    return total + assessmentQuestions[qIndex].options[answerIndex].score;
                }, 0);
                
                const maxScore = assessmentQuestions.length * 10;
                const percentage = Math.round((totalScore / maxScore) * 100);
                
                document.getElementById('assessment-score-value').textContent = `${percentage}%`;
                document.getElementById('assessment-score-text').textContent = getScoreText(percentage);
            }
        }

        // Get score text based on percentage
        function getScoreText(percentage) {
            if (percentage >= 90) return "Excellent! You're well prepared for pet ownership.";
            if (percentage >= 75) return "Good! You have a solid understanding of pet care.";
            if (percentage >= 60) return "Fair. Consider learning more about pet responsibilities.";
            return "Needs improvement. Please research more before adopting.";
        }

        // Previous question
        function prevQuestion() {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                loadQuestion(currentQuestionIndex);
            }
        }

        // Next question
        function nextQuestion() {
            // Check if current question is answered
            if (assessmentAnswers[currentQuestionIndex] === undefined) {
                alert('Please select an answer before proceeding.');
                return;
            }
            
            if (currentQuestionIndex < assessmentQuestions.length - 1) {
                currentQuestionIndex++;
                loadQuestion(currentQuestionIndex);
            } else {
                // Show completion section
                currentQuestionIndex++;
                loadQuestion(currentQuestionIndex);
            }
        }

        // Retake assessment
        function retakeAssessment() {
            currentQuestionIndex = 0;
            assessmentAnswers = [];
            loadQuestion(currentQuestionIndex);
        }

        // Submit assessment and application
        function submitAssessment(e) {
            e.preventDefault();
            
            // Calculate final score
            const totalScore = assessmentAnswers.reduce((total, answerIndex, qIndex) => {
                return total + assessmentQuestions[qIndex].options[answerIndex].score;
            }, 0);
            
            const maxScore = assessmentQuestions.length * 10;
            const percentage = Math.round((totalScore / maxScore) * 100);
            
            // Store assessment results with application
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            
            // Find the most recent application for this user and pet
            const userApplications = applications.filter(app => 
                app.applicantId === currentUser.id && app.petId === assessmentPetId
            );
            
            if (userApplications.length > 0) {
                const latestApplication = userApplications[userApplications.length - 1];
                latestApplication.assessment = {
                    score: percentage,
                    answers: assessmentAnswers.map((answerIndex, qIndex) => ({
                        question: assessmentQuestions[qIndex].question,
                        answer: assessmentQuestions[qIndex].options[answerIndex].text,
                        score: assessmentQuestions[qIndex].options[answerIndex].score
                    }))
                };
                
                localStorage.setItem('applications', JSON.stringify(applications));
            }
            
            // Close assessment modal
            document.getElementById('assessment-modal').classList.remove('active');
            
            // Show success message
            alert(`Assessment completed! Your score: ${percentage}%. Your application has been submitted with assessment results.`);
            
            // Reload applications if we're on the applications page
            if (document.getElementById('my-applications').classList.contains('active')) {
                loadApplications();
            }
        }

        // Load owner's pets
        function loadOwnerPets() {
            const ownerPetsContainer = document.getElementById('owner-pets-container');
            const pets = JSON.parse(localStorage.getItem('pets')) || [];
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            
            const ownerPets = pets.filter(pet => pet.ownerId === currentUser.id && pet.ownerType === 'owner');
            
            ownerPetsContainer.innerHTML = '';
            
            if (ownerPets.length === 0) {
                ownerPetsContainer.innerHTML = '<p style="text-align: center; grid-column: 1 / -1; padding: 2rem;">You haven\'t listed any pets for adoption yet.</p>';
                return;
            }
            
            ownerPets.forEach(pet => {
                const petCard = document.createElement('div');
                petCard.className = 'pet-card fade-in';
                petCard.innerHTML = `
                    <div class="pet-actions">
                        <button class="action-btn edit-pet-btn" data-pet-id="${pet.id}" title="Edit Pet">✏️</button>
                        <button class="action-btn delete-pet-btn" data-pet-id="${pet.id}" title="Delete Pet">🗑️</button>
                    </div>
                    <img src="${pet.image}" alt="${pet.name}" class="pet-image">
                    <div class="pet-info">
                        <h3 class="pet-name">${pet.name}</h3>
                        <div class="pet-details">
                            <span class="pet-detail">${pet.breed}</span>
                            <span class="pet-detail">${pet.age}</span>
                            <span class="pet-detail">${pet.gender}</span>
                        </div>
                        <div class="pet-location">
                            <span>📍 ${pet.location}</span>
                        </div>
                        <span class="vaccination-status ${pet.vaccinated === 'vaccinated' ? 'vaccinated' : 'not-vaccinated'}">
                            ${pet.vaccinated === 'vaccinated' ? 'Vaccinated' : 'Not Vaccinated'}
                        </span>
                        <div class="card-actions">
                            <span class="application-status status-${pet.status}">
                                ${pet.status.charAt(0).toUpperCase() + pet.status.slice(1)}
                            </span>
                        </div>
                    </div>
                `;
                ownerPetsContainer.appendChild(petCard);
            });
            
            // Add event listeners to edit pet buttons
            document.querySelectorAll('.edit-pet-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const petId = parseInt(this.getAttribute('data-pet-id'));
                    openEditPetModal(petId);
                });
            });
            
            // Add event listeners to delete pet buttons
            document.querySelectorAll('.delete-pet-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const petId = parseInt(this.getAttribute('data-pet-id'));
                    openDeleteConfirmation('pet', petId);
                });
            });
        }

        // Load shelter's pets
        function loadShelterPets() {
            const shelterPetsContainer = document.getElementById('shelter-pets-container');
            const pets = JSON.parse(localStorage.getItem('pets')) || [];
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            
            const shelterPets = pets.filter(pet => pet.ownerId === currentUser.id && pet.ownerType === 'shelter');
            
            shelterPetsContainer.innerHTML = '';
            
            if (shelterPets.length === 0) {
                shelterPetsContainer.innerHTML = '<p style="text-align: center; grid-column: 1 / -1; padding: 2rem;">Your shelter hasn\'t listed any pets for adoption yet.</p>';
                return;
            }
            
            shelterPets.forEach(pet => {
                const petCard = document.createElement('div');
                petCard.className = 'pet-card fade-in';
                petCard.innerHTML = `
                    <div class="pet-actions">
                        <button class="action-btn edit-pet-btn" data-pet-id="${pet.id}" title="Edit Pet">✏️</button>
                        <button class="action-btn delete-pet-btn" data-pet-id="${pet.id}" title="Delete Pet">🗑️</button>
                    </div>
                    <img src="${pet.image}" alt="${pet.name}" class="pet-image">
                    <div class="pet-info">
                        <h3 class="pet-name">${pet.name}</h3>
                        <div class="pet-details">
                            <span class="pet-detail">${pet.breed}</span>
                            <span class="pet-detail">${pet.age}</span>
                            <span class="pet-detail">${pet.gender}</span>
                        </div>
                        <div class="pet-location">
                            <span>📍 ${pet.location}</span>
                        </div>
                        <span class="vaccination-status ${pet.vaccinated === 'vaccinated' ? 'vaccinated' : 'not-vaccinated'}">
                            ${pet.vaccinated === 'vaccinated' ? 'Vaccinated' : 'Not Vaccinated'}
                        </span>
                        <div class="card-actions">
                            <span class="application-status status-${pet.status}">
                                ${pet.status.charAt(0).toUpperCase() + pet.status.slice(1)}
                            </span>
                        </div>
                    </div>
                `;
                shelterPetsContainer.appendChild(petCard);
            });
            
            // Add event listeners to edit pet buttons
            document.querySelectorAll('.edit-pet-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const petId = parseInt(this.getAttribute('data-pet-id'));
                    openEditPetModal(petId);
                });
            });
            
            // Add event listeners to delete pet buttons
            document.querySelectorAll('.delete-pet-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const petId = parseInt(this.getAttribute('data-pet-id'));
                    openDeleteConfirmation('pet', petId);
                });
            });
        }

        // Load adoption requests for owners
        function loadAdoptionRequests() {
            const requestsContainer = document.getElementById('requests-container');
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            const pets = JSON.parse(localStorage.getItem('pets')) || [];
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            
            const ownerPets = pets.filter(pet => pet.ownerId === currentUser.id && pet.ownerType === 'owner');
            const ownerPetIds = ownerPets.map(pet => pet.id);
            const requests = applications.filter(app => ownerPetIds.includes(app.petId));
            
            requestsContainer.innerHTML = '';
            
            if (requests.length === 0) {
                requestsContainer.innerHTML = '<p style="text-align: center; padding: 2rem;">You don\'t have any adoption requests yet.</p>';
                return;
            }
            
            requests.forEach(request => {
                const pet = pets.find(p => p.id === request.petId);
                if (!pet) return;
                
                const requestCard = document.createElement('div');
                requestCard.className = 'request-card fade-in';
                
                let actionButtons = '';
                if (request.status === 'pending') {
                    actionButtons = `
                        <div class="request-actions">
                            <button class="btn btn-primary approve-btn" data-application-id="${request.id}">Approve</button>
                            <button class="btn btn-outline reject-btn" data-application-id="${request.id}">Reject</button>
                        </div>
                    `;
                } else if (request.status === 'approved') {
                    actionButtons = `
                        <div class="request-actions">
                            <button class="btn btn-primary view-contact-btn" data-application-id="${request.id}">View Adopter Contact</button>
                            <button class="btn btn-secondary complete-btn" data-application-id="${request.id}">Mark as Completed</button>
                        </div>
                    `;
                }
                
                // Add assessment results if available
                let assessmentResults = '';
                if (request.assessment) {
                    assessmentResults = `
                        <div class="assessment-results">
                            <h4 class="assessment-results-title">Adopter Assessment Results</h4>
                            <div class="assessment-score">
                                <div class="score-value">${request.assessment.score}%</div>
                                <div class="score-text">Overall Score</div>
                            </div>
                            ${request.assessment.answers.map((answer, index) => `
                                <div class="assessment-question-result">
                                    <div class="question-result-text">${answer.question}</div>
                                    <div class="question-result-answer">Answer: ${answer.answer}</div>
                                    <div class="question-result-score">Score: ${answer.score}/10</div>
                                </div>
                            `).join('')}
                        </div>
                    `;
                }
                
                requestCard.innerHTML = `
                    <div class="request-header">
                        <h3 class="request-pet-name">${pet.name}</h3>
                        <span class="application-status status-${request.status}">
                            ${request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                        </span>
                    </div>
                    <div class="request-details">
                        <div>
                            <strong>Applicant:</strong> ${request.applicantName}
                        </div>
                        <div>
                            <strong>Email:</strong> ${request.applicantEmail}
                        </div>
                        <div>
                            <strong>Phone:</strong> ${request.applicantPhone}
                        </div>
                        <div>
                            <strong>Applied:</strong> ${request.appliedDate}
                        </div>
                    </div>
                    <div class="request-reason">
                        <strong>Reason for adoption:</strong> ${request.adoptionReason}
                    </div>
                    ${assessmentResults}
                    ${actionButtons}
                `;
                requestsContainer.appendChild(requestCard);
            });
            
            // Add event listeners to approve/reject buttons
            document.querySelectorAll('.approve-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const applicationId = parseInt(this.getAttribute('data-application-id'));
                    updateApplicationStatus(applicationId, 'approved');
                });
            });
            
            document.querySelectorAll('.reject-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const applicationId = parseInt(this.getAttribute('data-application-id'));
                    updateApplicationStatus(applicationId, 'rejected');
                });
            });
            
            // Add event listeners to view contact buttons
            document.querySelectorAll('.view-contact-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const applicationId = parseInt(this.getAttribute('data-application-id'));
                    showAdopterContact(applicationId);
                });
            });
            
            // Add event listeners to complete buttons
            document.querySelectorAll('.complete-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const applicationId = parseInt(this.getAttribute('data-application-id'));
                    completeAdoption(applicationId);
                });
            });
        }

        // Load adoption requests for shelters
        function loadShelterRequests() {
            const requestsContainer = document.getElementById('shelter-requests-container');
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            const pets = JSON.parse(localStorage.getItem('pets')) || [];
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            
            const shelterPets = pets.filter(pet => pet.ownerId === currentUser.id && pet.ownerType === 'shelter');
            const shelterPetIds = shelterPets.map(pet => pet.id);
            const requests = applications.filter(app => shelterPetIds.includes(app.petId));
            
            requestsContainer.innerHTML = '';
            
            if (requests.length === 0) {
                requestsContainer.innerHTML = '<p style="text-align: center; padding: 2rem;">Your shelter doesn\'t have any adoption requests yet.</p>';
                return;
            }
            
            requests.forEach(request => {
                const pet = pets.find(p => p.id === request.petId);
                if (!pet) return;
                
                const requestCard = document.createElement('div');
                requestCard.className = 'request-card fade-in';
                
                let actionButtons = '';
                if (request.status === 'pending') {
                    actionButtons = `
                        <div class="request-actions">
                            <button class="btn btn-shelter approve-btn" data-application-id="${request.id}">Approve</button>
                            <button class="btn btn-outline reject-btn" data-application-id="${request.id}">Reject</button>
                        </div>
                    `;
                } else if (request.status === 'approved') {
                    actionButtons = `
                        <div class="request-actions">
                            <button class="btn btn-shelter view-contact-btn" data-application-id="${request.id}">View Adopter Contact</button>
                            <button class="btn btn-secondary complete-btn" data-application-id="${request.id}">Mark as Completed</button>
                        </div>
                    `;
                }
                
                // Add assessment results if available
                let assessmentResults = '';
                if (request.assessment) {
                    assessmentResults = `
                        <div class="assessment-results">
                            <h4 class="assessment-results-title">Adopter Assessment Results</h4>
                            <div class="assessment-score">
                                <div class="score-value">${request.assessment.score}%</div>
                                <div class="score-text">Overall Score</div>
                            </div>
                            ${request.assessment.answers.map((answer, index) => `
                                <div class="assessment-question-result">
                                    <div class="question-result-text">${answer.question}</div>
                                    <div class="question-result-answer">Answer: ${answer.answer}</div>
                                    <div class="question-result-score">Score: ${answer.score}/10</div>
                                </div>
                            `).join('')}
                        </div>
                    `;
                }
                
                requestCard.innerHTML = `
                    <div class="request-header">
                        <h3 class="request-pet-name">${pet.name}</h3>
                        <span class="application-status status-${request.status}">
                            ${request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                        </span>
                    </div>
                    <div class="request-details">
                        <div>
                            <strong>Applicant:</strong> ${request.applicantName}
                        </div>
                        <div>
                            <strong>Email:</strong> ${request.applicantEmail}
                        </div>
                        <div>
                            <strong>Phone:</strong> ${request.applicantPhone}
                        </div>
                        <div>
                            <strong>Applied:</strong> ${request.appliedDate}
                        </div>
                    </div>
                    <div class="request-reason">
                        <strong>Reason for adoption:</strong> ${request.adoptionReason}
                    </div>
                    ${assessmentResults}
                    ${actionButtons}
                `;
                requestsContainer.appendChild(requestCard);
            });
            
            // Add event listeners to approve/reject buttons
            document.querySelectorAll('.approve-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const applicationId = parseInt(this.getAttribute('data-application-id'));
                    updateApplicationStatus(applicationId, 'approved');
                });
            });
            
            document.querySelectorAll('.reject-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const applicationId = parseInt(this.getAttribute('data-application-id'));
                    updateApplicationStatus(applicationId, 'rejected');
                });
            });
            
            // Add event listeners to view contact buttons
            document.querySelectorAll('.view-contact-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const applicationId = parseInt(this.getAttribute('data-application-id'));
                    showAdopterContact(applicationId);
                });
            });
            
            // Add event listeners to complete buttons
            document.querySelectorAll('.complete-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const applicationId = parseInt(this.getAttribute('data-application-id'));
                    completeAdoption(applicationId);
                });
            });
        }

        // Update application status
        function updateApplicationStatus(applicationId, status) {
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            const applicationIndex = applications.findIndex(app => app.id === applicationId);
            
            if (applicationIndex !== -1) {
                applications[applicationIndex].status = status;
                localStorage.setItem('applications', JSON.stringify(applications));
                
                // If approved, show agreement to adopter
                if (status === 'approved') {
                    showAdoptionAgreement(applicationId);
                }
                
                // If approved, update pet status
                if (status === 'approved') {
                    const pets = JSON.parse(localStorage.getItem('pets')) || [];
                    const petIndex = pets.findIndex(pet => pet.id === applications[applicationIndex].petId);
                    
                    if (petIndex !== -1) {
                        pets[petIndex].status = 'pending adoption';
                        localStorage.setItem('pets', JSON.stringify(pets));
                    }
                }
                
                // Reload requests
                const currentUser = JSON.parse(localStorage.getItem('currentUser'));
                if (currentUser.role === 'owner') {
                    loadAdoptionRequests();
                } else if (currentUser.role === 'shelter') {
                    loadShelterRequests();
                }
                
                // Show confirmation message
                alert(`Application ${status} successfully! Contact details are now available to both parties.`);
            }
        }

        // Show adoption agreement after approval
        function showAdoptionAgreement(applicationId) {
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            const application = applications.find(app => app.id === applicationId);
            const pets = JSON.parse(localStorage.getItem('pets')) || [];
            const pet = pets.find(p => p.id === application.petId);
            
            if (!application || !pet) return;
            
            // Store application ID for later use
            agreementApplicationId = applicationId;
            
            // Reset agreement form
            document.getElementById('agree-terms').checked = false;
            clearSignature();
            
            // Show agreement modal
            document.getElementById('agreement-modal').classList.add('active');
        }

        // Submit adoption agreement
        function submitAgreement() {
            const canvas = document.getElementById('signature-pad');
            const signatureData = canvas.toDataURL();
            
            // Store agreement
            const agreements = JSON.parse(localStorage.getItem('agreements')) || [];
            const newAgreement = {
                id: agreements.length + 1,
                applicationId: agreementApplicationId,
                signature: signatureData,
                signedDate: new Date().toISOString().split('T')[0]
            };
            
            agreements.push(newAgreement);
            localStorage.setItem('agreements', JSON.stringify(agreements));
            
            // Update application status
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            const applicationIndex = applications.findIndex(app => app.id === agreementApplicationId);
            
            if (applicationIndex !== -1) {
                applications[applicationIndex].agreementSigned = true;
                applications[applicationIndex].status = 'completed';
                localStorage.setItem('applications', JSON.stringify(applications));
                
                // Update pet status
                const pets = JSON.parse(localStorage.getItem('pets')) || [];
                const petIndex = pets.findIndex(pet => pet.id === applications[applicationIndex].petId);
                
                if (petIndex !== -1) {
                    pets[petIndex].status = 'adopted';
                    localStorage.setItem('pets', JSON.stringify(pets));
                }
            }
            
            // Close agreement modal
            document.getElementById('agreement-modal').classList.remove('active');
            
            // Show success message
            alert('Adoption agreement signed successfully! The adoption process is now complete.');
            
            // Reload applications if we're on the applications page
            if (document.getElementById('my-applications').classList.contains('active')) {
                loadApplications();
            }
        }

        // Open add pet modal
        function openAddPetModal(ownerType) {
            document.getElementById('add-pet-modal-title').textContent = 'Add Pet for Adoption';
            document.getElementById('submit-pet-btn').textContent = 'Add Pet';
            document.getElementById('submit-pet-btn').className = ownerType === 'owner' ? 'btn btn-secondary' : 'btn btn-shelter';
            document.getElementById('edit-pet-id').value = '';
            document.getElementById('add-pet-form').reset();
            document.getElementById('pet-image-preview').style.display = 'none';
            document.getElementById('file-upload-text').textContent = 'Click to upload or drag and drop';
            document.getElementById('vaccination-certificate-preview').style.display = 'none';
            document.getElementById('vaccination-file-upload-text').textContent = 'Upload Vaccination Certificate (Image or PDF)';
            document.getElementById('vaccination-certificate-section').style.display = 'none';
            
            // Show/hide rescue location and medical condition fields for shelter pets
            const rescueLocationGroup = document.getElementById('rescue-location-group');
            const medicalConditionGroup = document.getElementById('medical-condition-group');
            
            if (ownerType === 'shelter') {
                rescueLocationGroup.style.display = 'block';
                medicalConditionGroup.style.display = 'block';
            } else {
                rescueLocationGroup.style.display = 'none';
                medicalConditionGroup.style.display = 'none';
            }
            
            document.getElementById('add-pet-modal').classList.add('active');
        }

        // Open edit pet modal
        function openEditPetModal(petId) {
            const pets = JSON.parse(localStorage.getItem('pets')) || [];
            const pet = pets.find(p => p.id === petId);
            
            if (!pet) return;
            
            document.getElementById('add-pet-modal-title').textContent = 'Edit Pet Details';
            document.getElementById('submit-pet-btn').textContent = 'Update Pet';
            document.getElementById('submit-pet-btn').className = pet.ownerType === 'owner' ? 'btn btn-secondary' : 'btn btn-shelter';
            document.getElementById('edit-pet-id').value = pet.id;
            document.getElementById('pet-name').value = pet.name;
            document.getElementById('pet-species').value = pet.species;
            document.getElementById('pet-breed').value = pet.breed;
            document.getElementById('pet-age').value = pet.age;
            document.getElementById('pet-gender').value = pet.gender;
            document.getElementById('pet-size').value = pet.size;
            document.getElementById('pet-location').value = pet.location;
            document.getElementById('pet-vaccination').value = pet.vaccinated;
            document.getElementById('pet-amount').value = pet.amount || 0;
            document.getElementById('pet-description').value = pet.description;
            
            // Show/hide rescue location and medical condition fields for shelter pets
            const rescueLocationGroup = document.getElementById('rescue-location-group');
            const medicalConditionGroup = document.getElementById('medical-condition-group');
            
            if (pet.ownerType === 'shelter') {
                rescueLocationGroup.style.display = 'block';
                medicalConditionGroup.style.display = 'block';
                document.getElementById('pet-rescue-location').value = pet.rescueLocation || '';
                document.getElementById('pet-medical-condition').value = pet.medicalCondition || '';
            } else {
                rescueLocationGroup.style.display = 'none';
                medicalConditionGroup.style.display = 'none';
            }
            
            // Show/hide vaccination certificate section based on vaccination status
            const vaccinationSection = document.getElementById('vaccination-certificate-section');
            if (pet.vaccinated === 'vaccinated') {
                vaccinationSection.style.display = 'block';
                
                // Show existing certificate if available
                if (pet.vaccinationCertificate) {
                    document.getElementById('vaccination-certificate-preview').src = 
                        pet.vaccinationCertificateType === 'image' ? 
                        pet.vaccinationCertificate : 
                        'https://cdn-icons-png.flaticon.com/512/337/337946.png';
                    document.getElementById('vaccination-certificate-preview').style.display = 'block';
                    document.getElementById('vaccination-file-upload-text').textContent = 'Change certificate';
                }
            } else {
                vaccinationSection.style.display = 'none';
            }
            
            // Set image preview
            document.getElementById('pet-image-preview').src = pet.image;
            document.getElementById('pet-image-preview').style.display = 'block';
            document.getElementById('file-upload-text').textContent = 'Change image';
            
            document.getElementById('add-pet-modal').classList.add('active');
        }

        // Save pet (add or update)
        function savePet(e) {
            e.preventDefault();
            
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const petId = document.getElementById('edit-pet-id').value;
            const isEdit = !!petId;
            
            // Get image from preview or use existing
            let petImage = document.getElementById('pet-image-preview').src;
            if (petImage === '' || petImage.includes('data:')) {
                // Use the uploaded image
                petImage = document.getElementById('pet-image-preview').src;
            } else if (!isEdit) {
                // For new pets without uploaded image, use default
                petImage = 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60';
            }
            
            // Get vaccination certificate if available
            let vaccinationCertificate = null;
            let vaccinationCertificateType = null;
            const vaccinationStatus = document.getElementById('pet-vaccination').value;
            
            if (vaccinationStatus === 'vaccinated') {
                const certificateFile = document.getElementById('vaccination-certificate-upload').files[0];
                if (certificateFile) {
                    const reader = new FileReader();
                    reader.onload = function(event) {
                        vaccinationCertificate = event.target.result;
                        vaccinationCertificateType = certificateFile.type.startsWith('image/') ? 'image' : 'pdf';
                        
                        // Continue with saving the pet after reading the certificate
                        completePetSave();
                    };
                    reader.readAsDataURL(certificateFile);
                } else {
                    // If no new certificate uploaded but editing, keep existing one
                    if (isEdit) {
                        const pets = JSON.parse(localStorage.getItem('pets')) || [];
                        const existingPet = pets.find(p => p.id === parseInt(petId));
                        if (existingPet && existingPet.vaccinationCertificate) {
                            vaccinationCertificate = existingPet.vaccinationCertificate;
                            vaccinationCertificateType = existingPet.vaccinationCertificateType;
                        } else {
                            // If editing but no existing certificate, use a default one
                            vaccinationCertificate = 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60';
                            vaccinationCertificateType = 'image';
                        }
                    } else {
                        // For new pets without uploaded certificate, use a default one
                        vaccinationCertificate = 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60';
                        vaccinationCertificateType = 'image';
                    }
                    completePetSave();
                }
            } else {
                completePetSave();
            }
            
            function completePetSave() {
                const petData = {
                    name: document.getElementById('pet-name').value,
                    species: document.getElementById('pet-species').value,
                    breed: document.getElementById('pet-breed').value,
                    age: document.getElementById('pet-age').value,
                    gender: document.getElementById('pet-gender').value,
                    size: document.getElementById('pet-size').value,
                    location: document.getElementById('pet-location').value,
                    vaccinated: document.getElementById('pet-vaccination').value,
                    amount: parseInt(document.getElementById('pet-amount').value) || 0,
                    description: document.getElementById('pet-description').value,
                    image: petImage,
                    ownerId: currentUser.id,
                    ownerType: currentUser.role,
                    status: 'available'
                };
                
                // Add rescue location and medical condition for shelter pets
                if (currentUser.role === 'shelter') {
                    petData.rescueLocation = document.getElementById('pet-rescue-location').value;
                    petData.medicalCondition = document.getElementById('pet-medical-condition').value;
                }
                
                // Add vaccination certificate data if available
                if (vaccinationCertificate) {
                    petData.vaccinationCertificate = vaccinationCertificate;
                    petData.vaccinationCertificateType = vaccinationCertificateType;
                }
                
                // Save pet to localStorage
                const pets = JSON.parse(localStorage.getItem('pets')) || [];
                
                if (isEdit) {
                    // Update existing pet
                    const petIndex = pets.findIndex(p => p.id === parseInt(petId));
                    if (petIndex !== -1) {
                        pets[petIndex] = { ...pets[petIndex], ...petData };
                    }
                } else {
                    // Add new pet
                    petData.id = parseInt(localStorage.getItem('nextPetId'));
                    pets.push(petData);
                    localStorage.setItem('nextPetId', (petData.id + 1).toString());
                }
                
                localStorage.setItem('pets', JSON.stringify(pets));
                
                // Close modal and reset form
                document.getElementById('add-pet-modal').classList.remove('active');
                document.getElementById('add-pet-form').reset();
                
                // Reload owner's or shelter's pets
                if (currentUser.role === 'owner') {
                    loadOwnerPets();
                } else if (currentUser.role === 'shelter') {
                    loadShelterPets();
                }
                
                // Show success message
                alert(`Pet ${isEdit ? 'updated' : 'added'} successfully!`);
            }
        }

        // Load adopter profile
        function loadAdopterProfile() {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            if (!currentUser) return;
            
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            const userApplications = applications.filter(app => app.applicantId === currentUser.id);
            const completedAdoptions = userApplications.filter(app => app.status === 'completed').length;
            
            document.getElementById('profile-user-name').textContent = currentUser.name;
            document.getElementById('adopter-profile-name').value = currentUser.name;
            document.getElementById('adopter-profile-email').value = currentUser.email;
            document.getElementById('adopter-profile-phone').value = currentUser.phone;
            document.getElementById('adopter-profile-address').value = currentUser.address;
            document.getElementById('profile-applications').textContent = userApplications.length;
            document.getElementById('profile-adoptions').textContent = completedAdoptions;
            
            // Set avatar
            if (currentUser.avatar) {
                document.getElementById('adopter-avatar').src = currentUser.avatar;
            }
            
            if (currentUser.preferences) {
                document.getElementById('adopter-profile-pet-types').value = currentUser.preferences.petTypes || '';
                document.getElementById('adopter-profile-home-type').value = currentUser.preferences.homeType || '';
                document.getElementById('adopter-profile-yard').value = currentUser.preferences.hasYard || '';
                document.getElementById('adopter-profile-other-pets').value = currentUser.preferences.hasPets || '';
            }
        }

        // Load owner profile
        function loadOwnerProfile() {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            if (!currentUser) return;
            
            const pets = JSON.parse(localStorage.getItem('pets')) || [];
            const ownerPets = pets.filter(pet => pet.ownerId === currentUser.id && pet.ownerType === 'owner');
            const completedAdoptions = ownerPets.filter(pet => pet.status === 'adopted').length;
            
            document.getElementById('owner-profile-user-name').textContent = currentUser.name;
            document.getElementById('owner-profile-name').value = currentUser.name;
            document.getElementById('owner-profile-email').value = currentUser.email;
            document.getElementById('owner-profile-phone').value = currentUser.phone;
            document.getElementById('owner-profile-address').value = currentUser.address;
            document.getElementById('owner-profile-pets').textContent = ownerPets.length;
            document.getElementById('owner-profile-adoptions').textContent = completedAdoptions;
            
            // Set avatar
            if (currentUser.avatar) {
                document.getElementById('owner-avatar').src = currentUser.avatar;
            }
            
            if (currentUser.shelterInfo) {
                document.getElementById('owner-profile-shelter-name').value = currentUser.shelterInfo.name || '';
                document.getElementById('owner-profile-experience').value = currentUser.shelterInfo.experience || '';
                document.getElementById('owner-profile-specialization').value = currentUser.shelterInfo.specialization || '';
            }
        }

        // Load shelter profile
        function loadShelterProfile() {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            if (!currentUser) return;
            
            const pets = JSON.parse(localStorage.getItem('pets')) || [];
            const shelterPets = pets.filter(pet => pet.ownerId === currentUser.id && pet.ownerType === 'shelter');
            const completedAdoptions = shelterPets.filter(pet => pet.status === 'adopted').length;
            
            document.getElementById('shelter-profile-user-name').textContent = currentUser.name;
            document.getElementById('shelter-profile-name').value = currentUser.name;
            document.getElementById('shelter-profile-email').value = currentUser.email;
            document.getElementById('shelter-profile-phone').value = currentUser.phone;
            document.getElementById('shelter-profile-address').value = currentUser.address;
            document.getElementById('shelter-profile-pets').textContent = shelterPets.length;
            document.getElementById('shelter-profile-adoptions').textContent = completedAdoptions;
            
            // Set avatar
            if (currentUser.avatar) {
                document.getElementById('shelter-avatar').src = currentUser.avatar;
            }
            
            if (currentUser.shelterInfo) {
                document.getElementById('shelter-profile-experience').value = currentUser.shelterInfo.experience || '';
                document.getElementById('shelter-profile-specialization').value = currentUser.shelterInfo.specialization || '';
                document.getElementById('shelter-profile-capacity').value = currentUser.shelterInfo.capacity || '';
            }
        }

        // Open edit profile modal
        function openEditProfileModal(role) {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            
            // Fill form with current data
            document.getElementById('edit-profile-name').value = currentUser.name;
            document.getElementById('edit-profile-email').value = currentUser.email;
            document.getElementById('edit-profile-phone').value = currentUser.phone;
            document.getElementById('edit-profile-address').value = currentUser.address;
            
            // Set image preview
            document.getElementById('profile-image-preview').src = currentUser.avatar || '';
            if (currentUser.avatar) {
                document.getElementById('profile-image-preview').style.display = 'block';
                document.getElementById('profile-file-upload-text').textContent = 'Change image';
            } else {
                document.getElementById('profile-image-preview').style.display = 'none';
                document.getElementById('profile-file-upload-text').textContent = 'Click to upload or drag and drop';
            }
            
            // Show appropriate fields based on role
            if (role === 'adopter') {
                document.getElementById('adopter-preferences').style.display = 'block';
                document.getElementById('owner-shelter-info').style.display = 'none';
                document.getElementById('shelter-info').style.display = 'none';
                
                if (currentUser.preferences) {
                    document.getElementById('edit-profile-pet-types').value = currentUser.preferences.petTypes || '';
                    document.getElementById('edit-profile-home-type').value = currentUser.preferences.homeType || '';
                    document.getElementById('edit-profile-yard').value = currentUser.preferences.hasYard || '';
                    document.getElementById('edit-profile-other-pets').value = currentUser.preferences.hasPets || '';
                }
            } else if (role === 'owner') {
                document.getElementById('adopter-preferences').style.display = 'none';
                document.getElementById('owner-shelter-info').style.display = 'block';
                document.getElementById('shelter-info').style.display = 'none';
                
                if (currentUser.shelterInfo) {
                    document.getElementById('edit-profile-shelter-name').value = currentUser.shelterInfo.name || '';
                    document.getElementById('edit-profile-experience').value = currentUser.shelterInfo.experience || '';
                    document.getElementById('edit-profile-specialization').value = currentUser.shelterInfo.specialization || '';
                }
            } else if (role === 'shelter') {
                document.getElementById('adopter-preferences').style.display = 'none';
                document.getElementById('owner-shelter-info').style.display = 'none';
                document.getElementById('shelter-info').style.display = 'block';
                
                if (currentUser.shelterInfo) {
                    document.getElementById('edit-shelter-experience').value = currentUser.shelterInfo.experience || '';
                    document.getElementById('edit-shelter-specialization').value = currentUser.shelterInfo.specialization || '';
                    document.getElementById('edit-shelter-capacity').value = currentUser.shelterInfo.capacity || '';
                }
            }
            
            document.getElementById('edit-profile-modal').classList.add('active');
        }

        // Save profile changes
        function saveProfileChanges(e) {
            e.preventDefault();
            
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const userIndex = users.findIndex(u => u.id === currentUser.id);
            
            if (userIndex !== -1) {
                // Update user data
                // Use uploaded image if available, otherwise keep existing
                const profileImage = document.getElementById('profile-image-preview').src;
                if (profileImage && profileImage !== '') {
                    users[userIndex].avatar = profileImage;
                }
                
                users[userIndex].name = document.getElementById('edit-profile-name').value;
                users[userIndex].email = document.getElementById('edit-profile-email').value;
                users[userIndex].phone = document.getElementById('edit-profile-phone').value;
                users[userIndex].address = document.getElementById('edit-profile-address').value;
                
                // Update role-specific data
                if (currentUser.role === 'adopter') {
                    users[userIndex].preferences = {
                        petTypes: document.getElementById('edit-profile-pet-types').value,
                        homeType: document.getElementById('edit-profile-home-type').value,
                        hasYard: document.getElementById('edit-profile-yard').value,
                        hasPets: document.getElementById('edit-profile-other-pets').value
                    };
                } else if (currentUser.role === 'owner') {
                    users[userIndex].shelterInfo = {
                        name: document.getElementById('edit-profile-shelter-name').value,
                        experience: document.getElementById('edit-profile-experience').value,
                        specialization: document.getElementById('edit-profile-specialization').value
                    };
                } else if (currentUser.role === 'shelter') {
                    users[userIndex].shelterInfo = {
                        name: currentUser.name,
                        experience: document.getElementById('edit-shelter-experience').value,
                        specialization: document.getElementById('edit-shelter-specialization').value,
                        capacity: document.getElementById('edit-shelter-capacity').value
                    };
                }
                
                // Save updated user data
                localStorage.setItem('users', JSON.stringify(users));
                localStorage.setItem('currentUser', JSON.stringify(users[userIndex]));
                
                // Close modal
                document.getElementById('edit-profile-modal').classList.remove('active');
                
                // Reload profile
                if (currentUser.role === 'adopter') {
                    loadAdopterProfile();
                } else if (currentUser.role === 'owner') {
                    loadOwnerProfile();
                } else if (currentUser.role === 'shelter') {
                    loadShelterProfile();
                }
                
                alert('Profile updated successfully!');
            }
        }

        // Open edit application modal
        function openEditApplicationModal(applicationId) {
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            const application = applications.find(app => app.id === applicationId);
            
            if (!application) return;
            
            document.getElementById('edit-application-id').value = application.id;
            document.getElementById('edit-applicant-name').value = application.applicantName;
            document.getElementById('edit-applicant-email').value = application.applicantEmail;
            document.getElementById('edit-applicant-phone').value = application.applicantPhone;
            document.getElementById('edit-applicant-address').value = application.applicantAddress;
            document.getElementById('edit-home-type').value = application.homeType;
            document.getElementById('edit-has-yard').value = application.hasYard;
            document.getElementById('edit-has-pets').value = application.hasPets;
            document.getElementById('edit-pet-experience').value = application.petExperience;
            document.getElementById('edit-adoption-reason').value = application.adoptionReason;
            
            document.getElementById('edit-application-modal').classList.add('active');
        }

        // Update application
        function updateApplication(e) {
            e.preventDefault();
            
            const applicationId = parseInt(document.getElementById('edit-application-id').value);
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            const applicationIndex = applications.findIndex(app => app.id === applicationId);
            
            if (applicationIndex !== -1) {
                applications[applicationIndex].applicantName = document.getElementById('edit-applicant-name').value;
                applications[applicationIndex].applicantEmail = document.getElementById('edit-applicant-email').value;
                applications[applicationIndex].applicantPhone = document.getElementById('edit-applicant-phone').value;
                applications[applicationIndex].applicantAddress = document.getElementById('edit-applicant-address').value;
                applications[applicationIndex].homeType = document.getElementById('edit-home-type').value;
                applications[applicationIndex].hasYard = document.getElementById('edit-has-yard').value;
                applications[applicationIndex].hasPets = document.getElementById('edit-has-pets').value;
                applications[applicationIndex].petExperience = document.getElementById('edit-pet-experience').value;
                applications[applicationIndex].adoptionReason = document.getElementById('edit-adoption-reason').value;
                
                localStorage.setItem('applications', JSON.stringify(applications));
                
                // Close modal
                document.getElementById('edit-application-modal').classList.remove('active');
                
                // Reload applications
                loadApplications();
                
                alert('Application updated successfully!');
            }
        }

        // Open delete confirmation modal
        function openDeleteConfirmation(type, id) {
            let title = '';
            let message = '';
            
            if (type === 'pet') {
                const pets = JSON.parse(localStorage.getItem('pets')) || [];
                const pet = pets.find(p => p.id === id);
                title = 'Delete Pet';
                message = `Are you sure you want to delete ${pet ? pet.name : 'this pet'}? This action cannot be undone.`;
            } else if (type === 'application') {
                title = 'Delete Application';
                message = 'Are you sure you want to delete this application? This action cannot be undone.';
            }
            
            document.getElementById('delete-modal-title').textContent = title;
            document.getElementById('delete-modal-message').textContent = message;
            document.getElementById('confirm-delete').setAttribute('data-type', type);
            document.getElementById('confirm-delete').setAttribute('data-id', id);
            
            document.getElementById('delete-confirmation-modal').classList.add('active');
        }

        // Confirm deletion
        function confirmDelete() {
            const type = this.getAttribute('data-type');
            const id = parseInt(this.getAttribute('data-id'));
            
            if (type === 'pet') {
                // Delete pet
                const pets = JSON.parse(localStorage.getItem('pets')) || [];
                const updatedPets = pets.filter(p => p.id !== id);
                localStorage.setItem('pets', JSON.stringify(updatedPets));
                
                // Also delete related applications
                const applications = JSON.parse(localStorage.getItem('applications')) || [];
                const updatedApplications = applications.filter(app => app.petId !== id);
                localStorage.setItem('applications', JSON.stringify(updatedApplications));
                
                // Reload owner's or shelter's pets
                const currentUser = JSON.parse(localStorage.getItem('currentUser'));
                if (currentUser.role === 'owner') {
                    loadOwnerPets();
                } else if (currentUser.role === 'shelter') {
                    loadShelterPets();
                }
                
                alert('Pet deleted successfully!');
            } else if (type === 'application') {
                // Delete application
                const applications = JSON.parse(localStorage.getItem('applications')) || [];
                const updatedApplications = applications.filter(app => app.id !== id);
                localStorage.setItem('applications', JSON.stringify(updatedApplications));
                
                // Reload applications
                loadApplications();
                
                alert('Application deleted successfully!');
            }
            
            document.getElementById('delete-confirmation-modal').classList.remove('active');
        }

        // Show owner contact details to adopter
        function showOwnerContact(applicationId) {
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            const application = applications.find(app => app.id === applicationId);
            const pets = JSON.parse(localStorage.getItem('pets')) || [];
            const pet = pets.find(p => p.id === application.petId);
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const owner = users.find(u => u.id === pet.ownerId);
            
            if (!application || !pet || !owner) return;
            
            document.getElementById('contact-person-name').textContent = owner.name;
            document.getElementById('contact-email').textContent = owner.email;
            document.getElementById('contact-phone').textContent = owner.phone;
            document.getElementById('contact-address').textContent = owner.address;
            
            document.getElementById('contact-details-modal').classList.add('active');
        }

        // Show adopter contact details to owner/shelter
        function showAdopterContact(applicationId) {
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            const application = applications.find(app => app.id === applicationId);
            
            if (!application) return;
            
            document.getElementById('contact-person-name').textContent = application.applicantName;
            document.getElementById('contact-email').textContent = application.applicantEmail;
            document.getElementById('contact-phone').textContent = application.applicantPhone;
            document.getElementById('contact-address').textContent = application.applicantAddress;
            
            document.getElementById('contact-details-modal').classList.add('active');
        }

        // Complete adoption process
        function completeAdoption(applicationId) {
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            const applicationIndex = applications.findIndex(app => app.id === applicationId);
            
            if (applicationIndex !== -1) {
                applications[applicationIndex].status = 'completed';
                localStorage.setItem('applications', JSON.stringify(applications));
                
                // Update pet status
                const pets = JSON.parse(localStorage.getItem('pets')) || [];
                const petIndex = pets.findIndex(pet => pet.id === applications[applicationIndex].petId);
                
                if (petIndex !== -1) {
                    pets[petIndex].status = 'adopted';
                    localStorage.setItem('pets', JSON.stringify(pets));
                }
                
                // Reload requests
                const currentUser = JSON.parse(localStorage.getItem('currentUser'));
                if (currentUser.role === 'owner') {
                    loadAdoptionRequests();
                } else if (currentUser.role === 'shelter') {
                    loadShelterRequests();
                }
                
                // Show success message
                alert('Adoption marked as completed! A certificate has been generated for the adopter.');
            }
        }

        // Show adoption certificate
        function showAdoptionCertificate(applicationId) {
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            const application = applications.find(app => app.id === applicationId);
            const pets = JSON.parse(localStorage.getItem('pets')) || [];
            const pet = pets.find(p => p.id === application.petId);
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            
            if (!application || !pet) return;
            
            document.getElementById('certificate-adopter-name').textContent = currentUser.name;
            document.getElementById('certificate-pet-name').textContent = pet.name;
            document.getElementById('certificate-pet-image').src = pet.image;
            document.getElementById('certificate-date').textContent = new Date().toLocaleDateString();
            
            document.getElementById('certificate-modal').classList.add('active');
        }

        // Load follow-up requests for adopter
        function loadFollowupRequests() {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const followupRequests = JSON.parse(localStorage.getItem('followupRequests')) || [];
            const userFollowups = followupRequests.filter(req => req.adopterId === currentUser.id);
            
            const followupContainer = document.getElementById('followup-requests-container');
            if (!followupContainer) return;
            
            followupContainer.innerHTML = '';
            
            if (userFollowups.length === 0) {
                followupContainer.innerHTML = '<p style="text-align: center; padding: 2rem;">No follow-up requests at this time.</p>';
                return;
            }
            
            userFollowups.forEach(request => {
                const requestElement = document.createElement('div');
                requestElement.className = `followup-request ${request.status}`;
                
                let responseSection = '';
                if (request.response) {
                    responseSection = `
                        <div class="followup-response">
                            <div class="response-preview active">
                                <h4>Your Response (Submitted on ${request.response.respondedDate})</h4>
                                <p id="response-preview-message">${request.response.message}</p>
                                ${request.response.images && request.response.images.length > 0 ? `
                                    <div class="response-images">
                                        ${request.response.images.map(img => `
                                            <div class="response-image">
                                                <img src="${img}" alt="Response image">
                                            </div>
                                        `).join('')}
                                    </div>
                                ` : ''}
                            </div>
                        </div>
                    `;
                } else {
                    responseSection = `
                        <div class="followup-response">
                            <button class="btn btn-primary respond-btn" data-request-id="${request.id}">Respond to Request</button>
                        </div>
                    `;
                }
                
                requestElement.innerHTML = `
                    <div class="followup-request-header">
                        <h3 class="followup-request-title">${request.title}</h3>
                        <span class="followup-request-date">Requested on: ${request.createdDate}</span>
                    </div>
                    <div class="followup-request-description">
                        <p>${request.description}</p>
                    </div>
                    ${responseSection}
                `;
                followupContainer.appendChild(requestElement);
            });
            
            // Add event listeners to respond buttons
            document.querySelectorAll('.respond-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const requestId = parseInt(this.getAttribute('data-request-id'));
                    openFollowupResponseModal(requestId);
                });
            });
        }

        // Open follow-up response modal
        function openFollowupResponseModal(requestId) {
            const followupRequests = JSON.parse(localStorage.getItem('followupRequests')) || [];
            const request = followupRequests.find(req => req.id === requestId);
            
            if (!request) return;
            
            document.getElementById('followup-response-title').textContent = request.title;
            document.getElementById('followup-response-date').textContent = `Requested on: ${request.createdDate}`;
            document.getElementById('followup-response-description').innerHTML = `<p>${request.description}</p>`;
            
            // Reset form
            document.getElementById('response-message').value = '';
            document.getElementById('followup-files').value = '';
            document.getElementById('response-images').innerHTML = '';
            document.getElementById('vaccination-records').value = '';
            
            // Store request ID for later use
            document.getElementById('submit-response').setAttribute('data-request-id', requestId);
            
            document.getElementById('followup-response-modal').classList.add('active');
        }

        // Handle follow-up file upload
        function handleFollowupFileUpload() {
            const input = document.getElementById('followup-files');
            const files = input.files;
            const imagesContainer = document.getElementById('response-images');
            
            imagesContainer.innerHTML = '';
            
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    const imageDiv = document.createElement('div');
                    imageDiv.className = 'response-image';
                    imageDiv.innerHTML = `
                        <img src="${e.target.result}" alt="Uploaded image">
                        <button type="button" class="response-image-remove" onclick="removeFollowupImage(${i})">&times;</button>
                    `;
                    imagesContainer.appendChild(imageDiv);
                };
                
                if (file.type.startsWith('image/')) {
                    reader.readAsDataURL(file);
                } else if (file.type.startsWith('video/')) {
                    // For videos, we'll show a thumbnail or placeholder
                    const videoDiv = document.createElement('div');
                    videoDiv.className = 'response-image';
                    videoDiv.innerHTML = `
                        <div style="width: 100%; height: 120px; background: #eee; display: flex; align-items: center; justify-content: center;">
                            <i class="fas fa-video" style="font-size: 2rem; color: #666;"></i>
                        </div>
                        <p style="text-align: center; margin: 0.5rem 0; font-size: 0.8rem;">${file.name}</p>
                        <button type="button" class="response-image-remove" onclick="removeFollowupImage(${i})">&times;</button>
                    `;
                    imagesContainer.appendChild(videoDiv);
                }
            }
        }

        // Remove follow-up image
        function removeFollowupImage(index) {
            const fileInput = document.getElementById('followup-files');
            const files = Array.from(fileInput.files);
            files.splice(index, 1);
            
            // Create new FileList (simulated)
            const dt = new DataTransfer();
            files.forEach(file => dt.items.add(file));
            fileInput.files = dt.files;
            
            // Refresh preview
            handleFollowupFileUpload();
        }

        // Cancel response
        function cancelResponse() {
            document.getElementById('followup-response-modal').classList.remove('active');
        }

        // Submit follow-up response
        function submitResponse() {
            const requestId = parseInt(this.getAttribute('data-request-id'));
            const message = document.getElementById('response-message').value;
            const fileInput = document.getElementById('followup-files');
            const vaccinationInput = document.getElementById('vaccination-records');
            
            if (!message.trim()) {
                alert('Please provide a response message.');
                return;
            }
            
            // Process uploaded files
            const images = [];
            for (let i = 0; i < fileInput.files.length; i++) {
                const file = fileInput.files[i];
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        images.push(e.target.result);
                        
                        // If this is the last file, save the response
                        if (images.length === fileInput.files.length) {
                            saveFollowupResponse(requestId, message, images);
                        }
                    };
                    reader.readAsDataURL(file);
                } else {
                    // For non-image files, we'll just note their existence
                    images.push(`File: ${file.name}`);
                    
                    // If this is the last file, save the response
                    if (images.length === fileInput.files.length) {
                        saveFollowupResponse(requestId, message, images);
                    }
                }
            }
            
            // If no files, save immediately
            if (fileInput.files.length === 0) {
                saveFollowupResponse(requestId, message, []);
            }
        }

        // Save follow-up response
        function saveFollowupResponse(requestId, message, images) {
            const followupRequests = JSON.parse(localStorage.getItem('followupRequests')) || [];
            const requestIndex = followupRequests.findIndex(req => req.id === requestId);
            
            if (requestIndex !== -1) {
                followupRequests[requestIndex].response = {
                    message: message,
                    images: images,
                    respondedDate: new Date().toISOString().split('T')[0]
                };
                followupRequests[requestIndex].status = 'responded';
                
                localStorage.setItem('followupRequests', JSON.stringify(followupRequests));
                
                // Close modal
                document.getElementById('followup-response-modal').classList.remove('active');
                
                // Reload follow-up requests
                loadFollowupRequests();
                
                // Show success message
                alert('Response submitted successfully!');
            }
        }

        // Load follow-up management for owner
        function loadFollowupManagement() {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const followupRequests = JSON.parse(localStorage.getItem('followupRequests')) || [];
            const ownerFollowups = followupRequests.filter(req => req.ownerId === currentUser.id);
            
            const followupContainer = document.getElementById('owner-followup-requests');
            if (!followupContainer) return;
            
            followupContainer.innerHTML = '';
            
            if (ownerFollowups.length === 0) {
                followupContainer.innerHTML = '<p style="text-align: center; padding: 2rem;">No follow-up requests created yet.</p>';
                return;
            }
            
            ownerFollowups.forEach(request => {
                const applications = JSON.parse(localStorage.getItem('applications')) || [];
                const application = applications.find(app => 
                    app.applicantId === request.adopterId && app.petId === request.petId
                );
                const adopterName = application ? application.applicantName : 'Unknown Adopter';
                
                const requestElement = document.createElement('div');
                requestElement.className = 'followup-request';
                
                let responseSection = '';
                if (request.response) {
                    responseSection = `
                        <div class="followup-response">
                            <h4>Adopter's Response</h4>
                            <p>${request.response.message}</p>
                            ${request.response.images && request.response.images.length > 0 ? `
                                <div class="response-images">
                                    ${request.response.images.map(img => `
                                        <div class="response-image">
                                            <img src="${img}" alt="Response image">
                                        </div>
                                    `).join('')}
                                </div>
                            ` : ''}
                            <p><small>Responded on: ${request.response.respondedDate}</small></p>
                        </div>
                    `;
                } else {
                    responseSection = `
                        <p><em>No response yet.</em></p>
                    `;
                }
                
                requestElement.innerHTML = `
                    <div class="followup-request-header">
                        <h3 class="followup-request-title">${request.title}</h3>
                        <div>
                            <span class="followup-status status-${request.status}">
                                ${request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                            </span>
                            <span class="followup-request-date">Due: ${request.dueDate}</span>
                        </div>
                    </div>
                    <div class="followup-request-description">
                        <p><strong>Adopter:</strong> ${adopterName}</p>
                        <p>${request.description}</p>
                    </div>
                    ${responseSection}
                `;
                followupContainer.appendChild(requestElement);
            });
        }

        // Load follow-up management for shelter
        function loadShelterFollowupManagement() {
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const followupRequests = JSON.parse(localStorage.getItem('followupRequests')) || [];
            const shelterFollowups = followupRequests.filter(req => req.ownerId === currentUser.id);
            
            const followupContainer = document.getElementById('shelter-followup-requests');
            if (!followupContainer) return;
            
            followupContainer.innerHTML = '';
            
            if (shelterFollowups.length === 0) {
                followupContainer.innerHTML = '<p style="text-align: center; padding: 2rem;">No follow-up requests created yet.</p>';
                return;
            }
            
            shelterFollowups.forEach(request => {
                const applications = JSON.parse(localStorage.getItem('applications')) || [];
                const application = applications.find(app => 
                    app.applicantId === request.adopterId && app.petId === request.petId
                );
                const adopterName = application ? application.applicantName : 'Unknown Adopter';
                
                const requestElement = document.createElement('div');
                requestElement.className = 'followup-request';
                
                let responseSection = '';
                if (request.response) {
                    responseSection = `
                        <div class="followup-response">
                            <h4>Adopter's Response</h4>
                            <p>${request.response.message}</p>
                            ${request.response.images && request.response.images.length > 0 ? `
                                <div class="response-images">
                                    ${request.response.images.map(img => `
                                        <div class="response-image">
                                            <img src="${img}" alt="Response image">
                                        </div>
                                    `).join('')}
                                </div>
                            ` : ''}
                            <p><small>Responded on: ${request.response.respondedDate}</small></p>
                        </div>
                    `;
                } else {
                    responseSection = `
                        <p><em>No response yet.</em></p>
                    `;
                }
                
                requestElement.innerHTML = `
                    <div class="followup-request-header">
                        <h3 class="followup-request-title">${request.title}</h3>
                        <div>
                            <span class="followup-status status-${request.status}">
                                ${request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                            </span>
                            <span class="followup-request-date">Due: ${request.dueDate}</span>
                        </div>
                    </div>
                    <div class="followup-request-description">
                        <p><strong>Adopter:</strong> ${adopterName}</p>
                        <p>${request.description}</p>
                    </div>
                    ${responseSection}
                `;
                followupContainer.appendChild(requestElement);
            });
        }

        // Open create follow-up modal
        function openCreateFollowupModal() {
            const applications = JSON.parse(localStorage.getItem('applications')) || [];
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const approvedApplications = applications.filter(app => 
                (app.status === 'approved' || app.status === 'completed') && 
                app.petOwnerId === currentUser.id
            );
            
            const adopterSelect = document.getElementById('followup-adopter');
            adopterSelect.innerHTML = '<option value="">Select Adopter</option>';
            
            approvedApplications.forEach(app => {
                const option = document.createElement('option');
                option.value = app.applicantId;
                option.textContent = `${app.applicantName} - ${app.petName}`;
                option.setAttribute('data-pet-id', app.petId);
                adopterSelect.appendChild(option);
            });
            
            // Set default due date to 2 weeks from now
            const dueDate = new Date();
            dueDate.setDate(dueDate.getDate() + 14);
            document.getElementById('followup-due-date').value = dueDate.toISOString().split('T')[0];
            
            document.getElementById('create-followup-modal').classList.add('active');
        }

        // Create follow-up request
        function createFollowupRequest(e) {
            e.preventDefault();
            
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            const adopterSelect = document.getElementById('followup-adopter');
            const selectedOption = adopterSelect.options[adopterSelect.selectedIndex];
            const petId = selectedOption.getAttribute('data-pet-id');
            
            const newRequest = {
                id: parseInt(localStorage.getItem('nextFollowupId')),
                adopterId: adopterSelect.value,
                petId: parseInt(petId),
                ownerId: currentUser.id,
                title: document.getElementById('followup-title').value,
                description: document.getElementById('followup-description').value,
                type: document.getElementById('followup-type').value,
                dueDate: document.getElementById('followup-due-date').value,
                status: 'pending',
                createdDate: new Date().toISOString().split('T')[0],
                response: null
            };
            
            // Save to localStorage
            const followupRequests = JSON.parse(localStorage.getItem('followupRequests')) || [];
            followupRequests.push(newRequest);
            localStorage.setItem('followupRequests', JSON.stringify(followupRequests));
            localStorage.setItem('nextFollowupId', (newRequest.id + 1).toString());
            
            // Close modal and reset form
            document.getElementById('create-followup-modal').classList.remove('active');
            document.getElementById('create-followup-form').reset();
            
            // Reload follow-up management
            const currentUserRole = JSON.parse(localStorage.getItem('currentUser')).role;
            if (currentUserRole === 'owner') {
                loadFollowupManagement();
            } else if (currentUserRole === 'shelter') {
                loadShelterFollowupManagement();
            }
            
            // Show success message
            alert('Follow-up request created successfully!');
        }
