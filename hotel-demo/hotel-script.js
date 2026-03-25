// Navigation toggle functionality
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger menu
    const spans = navToggle.querySelectorAll('span');
    spans.forEach((span, index) => {
        if (navMenu.classList.contains('active')) {
            if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
            if (index === 1) span.style.opacity = '0';
            if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            span.style.transform = 'none';
            span.style.opacity = '1';
        }
    });
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        spans.forEach(span => {
            span.style.transform = 'none';
            span.style.opacity = '1';
        });
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed nav
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.classList.remove('scrolled');
    } else {
        navbar.classList.add('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Add scrolled class styling
const style = document.createElement('style');
style.textContent = `
    .nav.scrolled {
        background: rgba(10, 10, 10, 0.98);
        box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
    }
`;
document.head.appendChild(style);

// Booking form handling
const bookingForm = document.querySelector('.booking-grid');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const checkin = document.getElementById('checkin').value;
        const checkout = document.getElementById('checkout').value;
        const guests = document.getElementById('guests').value;
        const roomType = document.getElementById('room-type').value;
        
        // Simple validation
        if (!checkin || !checkout) {
            showNotification('Please select check-in and check-out dates.', 'error');
            return;
        }
        
        // Show success message
        showNotification('Checking availability... Our team will contact you shortly with available options!', 'success');
        
        // In a real application, you would send this data to a server
        console.log('Booking request:', { checkin, checkout, guests, roomType });
        
        // Open WhatsApp with booking details
        setTimeout(() => {
            const message = `I'm interested in booking:
Check-in: ${checkin}
Check-out: ${checkout}
Guests: ${guests}
Room Type: ${roomType || 'Any room type'}`;
            
            const whatsappUrl = `https://wa.me/9779856781234?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        }, 2000);
    });
}

// Set minimum date to today for booking inputs
const today = new Date().toISOString().split('T')[0];
const checkinInput = document.getElementById('checkin');
const checkoutInput = document.getElementById('checkout');

if (checkinInput) {
    checkinInput.min = today;
    checkinInput.value = today;
}

if (checkoutInput) {
    checkoutInput.min = today;
    
    // Set checkout to tomorrow by default
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    checkoutInput.value = tomorrow.toISOString().split('T')[0];
}

// Update checkout min date when checkin changes
checkinInput?.addEventListener('change', (e) => {
    const checkinDate = new Date(e.target.value);
    const minCheckout = new Date(checkinDate);
    minCheckout.setDate(minCheckout.getDate() + 1);
    
    checkoutInput.min = minCheckout.toISOString().split('T')[0];
    
    if (new Date(checkoutInput.value) <= checkinDate) {
        checkoutInput.value = minCheckout.toISOString().split('T')[0];
    }
});

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add notification styles
    const notificationStyle = document.createElement('style');
    notificationStyle.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 16px 24px;
            border-radius: 12px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 350px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        }
        
        .notification-success {
            background: linear-gradient(135deg, #25d366 0%, #128c7e 100%);
        }
        
        .notification-error {
            background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
        }
        
        .notification-info {
            background: linear-gradient(135deg, #d4af37 0%, #b8941f 100%);
            color: #0a0a0a;
        }
        
        .notification.show {
            transform: translateX(0);
        }
    `;
    
    if (!document.querySelector('style[data-hotel-notifications]')) {
        notificationStyle.setAttribute('data-hotel-notifications', '');
        document.head.appendChild(notificationStyle);
    }
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Hide notification after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.room-card, .dining-card, .amenity-card, .gallery-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground && scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Gallery lightbox effect
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <img src="${img.src}" alt="${img.alt}">
                <button class="lightbox-close">&times;</button>
            </div>
        `;
        
        // Add lightbox styles
        const lightboxStyle = document.createElement('style');
        lightboxStyle.textContent = `
            .lightbox {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.95);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            
            .lightbox.show {
                opacity: 1;
            }
            
            .lightbox-content {
                position: relative;
                max-width: 90%;
                max-height: 90%;
            }
            
            .lightbox-content img {
                width: 100%;
                height: auto;
                border-radius: 8px;
            }
            
            .lightbox-close {
                position: absolute;
                top: -40px;
                right: 0;
                background: var(--primary-gold);
                border: none;
                color: var(--dark-bg);
                font-size: 2rem;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                cursor: pointer;
                transition: all 0.3s ease;
            }
            
            .lightbox-close:hover {
                transform: scale(1.1);
            }
        `;
        
        if (!document.querySelector('style[data-lightbox]')) {
            lightboxStyle.setAttribute('data-lightbox', '');
            document.head.appendChild(lightboxStyle);
        }
        
        document.body.appendChild(lightbox);
        
        // Show lightbox
        setTimeout(() => {
            lightbox.classList.add('show');
        }, 10);
        
        // Close lightbox
        const closeLightbox = () => {
            lightbox.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(lightbox);
            }, 300);
        };
        
        lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        // Close on escape key
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                closeLightbox();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    });
});

// Add hover effect to cards
document.querySelectorAll('.room-card, .dining-card, .amenity-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Smooth reveal animation for sections
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        sectionObserver.observe(section);
    });
});

// Add reveal styles
const revealStyle = document.createElement('style');
revealStyle.textContent = `
    section.revealed {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(revealStyle);

// Room booking buttons
document.querySelectorAll('.room-actions .btn-primary').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const roomName = button.closest('.room-card').querySelector('h3').textContent;
        const roomPrice = button.closest('.room-card').querySelector('.price').textContent;
        
        // Scroll to booking form
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
        
        // Pre-fill room type
        setTimeout(() => {
            const roomTypeSelect = document.getElementById('room-type');
            if (roomName.includes('Deluxe')) roomTypeSelect.value = 'deluxe';
            else if (roomName.includes('Executive')) roomTypeSelect.value = 'suite';
            else if (roomName.includes('Presidential')) roomTypeSelect.value = 'presidential';
            
            showNotification(`Selected: ${roomName} - ${roomPrice} per night`, 'info');
        }, 1000);
    });
});

// Dining reservation buttons
document.querySelectorAll('.dining-content .btn-secondary').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const restaurantName = button.closest('.dining-card').querySelector('h3').textContent;
        
        const message = `I'd like to make a reservation at ${restaurantName}`;
        const whatsappUrl = `https://wa.me/9779856781234?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    });
});
