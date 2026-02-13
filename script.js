// ===================================
// VINTAGE RESORT - INTERACTIVE FEATURES
// ===================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // NAVIGATION
    // ===================================
    
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // ===================================
    // SMOOTH SCROLLING (for single-page sections)
    // ===================================
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only prevent default for anchor links (starting with #)
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(href);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
            // For regular page links (.html), let the browser handle navigation
        });
    });
    
    // ===================================
    // SCROLL ANIMATIONS
    // ===================================
    
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(element => {
        observer.observe(element);
    });
    
    // ===================================
    // BACK TO TOP BUTTON
    // ===================================
    
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ===================================
    // TESTIMONIALS SLIDER
    // ===================================
    
    const testimonialTrack = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    let currentSlide = 0;
    const totalSlides = testimonialCards.length;
    
    function updateSlider() {
        const translateX = -currentSlide * 100;
        testimonialTrack.style.transform = `translateX(${translateX}%)`;
    }
    
    nextBtn.addEventListener('click', function() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    });
    
    prevBtn.addEventListener('click', function() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateSlider();
    });
    
    // Auto-slide testimonials
    setInterval(function() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateSlider();
    }, 5000);
    
    // ===================================
    // GALLERY LIGHTBOX
    // ===================================
    
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.getElementById('lightboxClose');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imageUrl = this.getAttribute('data-image');
            lightboxImage.src = imageUrl;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    lightboxClose.addEventListener('click', function() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // ===================================
    // BOOKING MODAL
    // ===================================
    
    const bookingModal = document.getElementById('bookingModal');
    const openBookingModalBtn = document.getElementById('openBookingModal');
    const modalClose = document.getElementById('modalClose');
    const bookRoomBtns = document.querySelectorAll('.book-room-btn');
    const bookingRoomSelect = document.getElementById('bookingRoom');
    
    // Open modal from main CTA button
    openBookingModalBtn.addEventListener('click', function() {
        bookingModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    // Open modal from room cards
    bookRoomBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const roomType = this.getAttribute('data-room');
            bookingModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Pre-select the room type
            if (roomType) {
                bookingRoomSelect.value = roomType;
            }
        });
    });
    
    // Close modal
    modalClose.addEventListener('click', function() {
        bookingModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    bookingModal.addEventListener('click', function(e) {
        if (e.target === bookingModal) {
            bookingModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (bookingModal.classList.contains('active')) {
                bookingModal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
            if (lightbox.classList.contains('active')) {
                lightbox.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        }
    });
    
    // ===================================
    // BOOKING FORM SUBMISSION
    // ===================================
    
    const bookingForm = document.getElementById('bookingForm');
    const bookingMessage = document.getElementById('bookingMessage');
    
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('bookingName').value;
        const email = document.getElementById('bookingEmail').value;
        const phone = document.getElementById('bookingPhone').value;
        const room = document.getElementById('bookingRoom').value;
        const checkIn = document.getElementById('checkIn').value;
        const checkOut = document.getElementById('checkOut').value;
        const guests = document.getElementById('guests').value;
        
        // Validate dates
        const checkInDate = new Date(checkIn);
        const checkOutDate = new Date(checkOut);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (checkInDate < today) {
            showBookingMessage('Check-in date cannot be in the past', 'error');
            return;
        }
        
        if (checkOutDate <= checkInDate) {
            showBookingMessage('Check-out date must be after check-in date', 'error');
            return;
        }
        
        // Simulate booking submission
        bookingMessage.textContent = 'Processing your booking...';
        bookingMessage.className = 'form-message';
        bookingMessage.style.display = 'block';
        
        setTimeout(function() {
            showBookingMessage('Booking successful! We will contact you shortly at ' + email, 'success');
            bookingForm.reset();
            
            // Close modal after 3 seconds
            setTimeout(function() {
                bookingModal.classList.remove('active');
                document.body.style.overflow = 'auto';
                bookingMessage.style.display = 'none';
            }, 3000);
        }, 1500);
    });
    
    function showBookingMessage(message, type) {
        bookingMessage.textContent = message;
        bookingMessage.className = 'form-message ' + type;
        bookingMessage.style.display = 'block';
    }
    
    // ===================================
    // CONTACT FORM SUBMISSION
    // ===================================
    
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Validate
        if (!name || !email || !message) {
            showContactMessage('Please fill in all fields', 'error');
            return;
        }
        
        // Simulate form submission
        formMessage.textContent = 'Sending your message...';
        formMessage.className = 'form-message';
        formMessage.style.display = 'block';
        
        setTimeout(function() {
            showContactMessage('Thank you! Your message has been sent successfully. We will get back to you soon.', 'success');
            contactForm.reset();
            
            // Hide message after 5 seconds
            setTimeout(function() {
                formMessage.style.display = 'none';
            }, 5000);
        }, 1500);
    });
    
    function showContactMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
        formMessage.style.display = 'block';
    }
    
    // ===================================
    // SET MINIMUM DATE FOR BOOKING
    // ===================================
    
    const checkInInput = document.getElementById('checkIn');
    const checkOutInput = document.getElementById('checkOut');
    
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    checkInInput.setAttribute('min', today);
    checkOutInput.setAttribute('min', today);
    
    // Update check-out minimum date when check-in changes
    checkInInput.addEventListener('change', function() {
        const checkInDate = new Date(this.value);
        checkInDate.setDate(checkInDate.getDate() + 1);
        const minCheckOut = checkInDate.toISOString().split('T')[0];
        checkOutInput.setAttribute('min', minCheckOut);
        
        // Reset check-out if it's before new minimum
        if (checkOutInput.value && checkOutInput.value <= this.value) {
            checkOutInput.value = '';
        }
    });
    
    // ===================================
    // SCROLL INDICATOR
    // ===================================
    
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const aboutSection = document.getElementById('about');
            if (aboutSection) {
                const offsetTop = aboutSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // ===================================
    // PRELOAD IMAGES
    // ===================================
    
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.loading = 'lazy';
    });
    
    console.log('Vintage Resort website loaded successfully!');
});
