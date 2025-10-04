// ===================================
// SKILL CARDS INTERACTIVITY
// ===================================
const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach(card => {
    // Click to toggle active state
    card.addEventListener('click', () => {
        // Remove active from all cards
        skillCards.forEach(c => c.classList.remove('active'));
        // Add active to clicked card
        card.classList.add('active');
        
        // Optional: Add haptic feedback on mobile
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
    });
    
    // Keyboard accessibility
    card.setAttribute('tabindex', '0');
    card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.click();
        }
    });
});

// Remove active state when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.skill-card')) {
        skillCards.forEach(card => card.classList.remove('active'));
    }
});

// ===================================
// NAVBAR FUNCTIONALITY
// ===================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-menu');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navMenu.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
});

// ===================================
// SMOOTH SCROLLING
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// ACTIVE NAVIGATION LINK
// ===================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===================================
// IMAGE UPLOAD FUNCTIONALITY
// ===================================
const imageUpload = document.getElementById('imageUpload');
const profileImage = document.getElementById('profileImage');

if (imageUpload && profileImage) {
    imageUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Please upload an image file!');
                return;
            }
            
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('Image size should be less than 5MB!');
                return;
            }
            
            const reader = new FileReader();
            reader.onload = function(event) {
                profileImage.src = event.target.result;
                
                // Optional: Save to localStorage
                try {
                    // Note: Not using localStorage as per instructions
                    console.log('Image uploaded successfully!');
                } catch (error) {
                    console.warn('Could not save image');
                }
            };
            reader.readAsDataURL(file);
        }
    });
}

// ===================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to elements
const animatedElements = document.querySelectorAll('.about-card, .timeline-item, .achievement-card, .skill-card, .contact-links');
animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    animateOnScroll.observe(el);
});

// ===================================
// PARALLAX EFFECT FOR BACKGROUND
// ===================================
let ticking = false;

function updateParallax() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.bg-gradient');
    
    parallaxElements.forEach((el, index) => {
        const speed = 0.3 + (index * 0.1);
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
});

// ===================================
// TYPING EFFECT FOR HERO BADGE
// ===================================
const badge = document.querySelector('.hero-badge');
if (badge) {
    const badgeText = 'Strategy Consultant & Business Developer';
    const badgeDot = badge.querySelector('.badge-dot');
    const textNode = document.createTextNode('');
    
    // Clear existing text
    badge.innerHTML = '';
    badge.appendChild(badgeDot);
    badge.appendChild(textNode);
    
    let charIndex = 0;
    
    function typeWriter() {
        if (charIndex < badgeText.length) {
            textNode.textContent += badgeText.charAt(charIndex);
            charIndex++;
            setTimeout(typeWriter, 50);
        }
    }
    
    setTimeout(typeWriter, 500);
}

// ===================================
// COUNTER ANIMATION FOR STATS
// ===================================
function animateCounter(element, target, suffix = '') {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, 30);
}

// Observe stats if they exist
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statElements = entry.target.querySelectorAll('strong');
            statElements.forEach(stat => {
                const text = stat.textContent;
                if (text.includes('+')) {
                    const num = parseInt(text);
                    animateCounter(stat, num, '+');
                } else if (text.includes('M')) {
                    const num = parseInt(text);
                    animateCounter(stat, num, 'M');
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const narrativeStats = document.querySelector('.hero-narrative-stats');
if (narrativeStats) {
    statsObserver.observe(narrativeStats);
}

// ===================================
// LAZY LOADING FOR IMAGES
// ===================================
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            }
            imageObserver.unobserve(img);
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================
// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounce to resize events
const handleResize = debounce(() => {
    // Handle any resize logic here
    if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const icon = navToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}, 250);

window.addEventListener('resize', handleResize);

// ===================================
// PAGE LOAD ANIMATION
// ===================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ===================================
// CONSOLE MESSAGE
// ===================================
console.log('%c👋 Welcome to Akhtar Ibrahim Portfolio!', 'color: #FFD700; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with passion and precision 🚀', 'color: #4A90E2; font-size: 14px;');

// ===================================
// PREVENT CONTEXT MENU ON PROFILE IMAGE (OPTIONAL)
// ===================================
if (profileImage) {
    profileImage.addEventListener('contextmenu', (e) => {
        // Uncomment below to prevent right-click
        // e.preventDefault();
    });
}

// ===================================
// FORM VALIDATION (IF CONTACT FORM EXISTS)
// ===================================
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Add your form submission logic here
        const formData = new FormData(contactForm);
        console.log('Form submitted:', Object.fromEntries(formData));
        
        // Show success message
        alert('Thank you for your message! I will get back to you soon.');
        contactForm.reset();
    });
}

// ===================================
// KEYBOARD NAVIGATION
// ===================================
document.addEventListener('keydown', (e) => {
    // ESC key to close mobile menu
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const icon = navToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// ===================================
// ACCESSIBILITY: Focus Management
// ===================================
const focusableElements = 'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])';
const modal = document.querySelector('.modal');

if (modal) {
    const firstFocusable = modal.querySelectorAll(focusableElements)[0];
    const focusables = modal.querySelectorAll(focusableElements);
    const lastFocusable = focusables[focusables.length - 1];

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    lastFocusable.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    firstFocusable.focus();
                    e.preventDefault();
                }
            }
        }
    });
}