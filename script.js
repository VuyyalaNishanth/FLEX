// Mobile menu functionality
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
mobileMenuBtn.addEventListener('click', () => {
    nav.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
    
    // Animate hamburger menu
    const spans = mobileMenuBtn.querySelectorAll('span');
    if (nav.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
    }
});

// Close mobile menu when clicking on nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        
        // Reset hamburger menu
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
    });
});

// Header scroll effect
const header = document.getElementById('header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active navigation link highlighting
function setActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', setActiveNavLink);

// Counter animation for statistics
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                if (current > target) current = target;
                
                // Format number with + sign for certain counters
                const value = Math.ceil(current);
                if (counter.parentElement.querySelector('.stat-label').textContent.includes('Success Rate')) {
                    counter.textContent = value + '%';
                } else {
                    counter.textContent = value + '+';
                }
                
                requestAnimationFrame(updateCounter);
            }
        };
        
        updateCounter();
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            
            // Trigger counter animation for stats section
            if (entry.target.classList.contains('stats')) {
                animateCounters();
            }
        }
    });
}, observerOptions);

// Observe elements for animation
const animatedElements = document.querySelectorAll('.hero, .stats, .about, .story, .mission, .vision, .services');
animatedElements.forEach(el => {
    observer.observe(el);
});

// Chat widget functionality
const chatWidget = document.getElementById('chatWidget');
chatWidget.addEventListener('click', () => {
    // Here you would typically open a chat interface
    alert('Chat functionality would be implemented here. This could open a live chat, WhatsApp, or contact form.');
});

// Book Appointment Modal Functionality
const bookBtns = document.querySelectorAll('.book-btn');
const appointmentModal = document.getElementById('appointmentModal');
const closeAppointmentModal = document.getElementById('closeAppointmentModal');

bookBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    appointmentModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    // Reset the form fields every time the modal opens
    const form = appointmentModal.querySelector('form');
    if (form) form.reset();
  });
});

closeAppointmentModal.addEventListener('click', () => {
  appointmentModal.style.display = 'none';
  document.body.style.overflow = '';
});

// Close modal on overlay click
appointmentModal.addEventListener('click', (e) => {
  if (e.target === appointmentModal) {
    appointmentModal.style.display = 'none';
    document.body.style.overflow = '';
  }
});

// Header scroll effect
const header = document.getElementById('header');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 100;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Active navigation link highlighting
function setActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', setActiveNavLink);

// Counter animation for statistics
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                if (current > target) current = target;
                
                // Format number with + sign for certain counters
                const value = Math.ceil(current);
                if (counter.parentElement.querySelector('.stat-label').textContent.includes('Success Rate')) {
                    counter.textContent = value + '%';
                } else {
                    counter.textContent = value + '+';
                }
                
                requestAnimationFrame(updateCounter);
            }
        };
        
        updateCounter();
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            
            // Trigger counter animation for stats section
            if (entry.target.classList.contains('stats')) {
                animateCounters();
            }
        }
    });
}, observerOptions);

// Observe elements for animation
const animatedElements = document.querySelectorAll('.hero, .stats, .about, .story, .mission, .vision, .services');
animatedElements.forEach(el => {
    observer.observe(el);
});

// Chat widget functionality
const chatWidget = document.getElementById('chatWidget');
chatWidget.addEventListener('click', () => {
    // Here you would typically open a chat interface
    alert('Chat functionality would be implemented here. This could open a live chat, WhatsApp, or contact form.');
});

// Book Appointment Modal Functionality
const bookBtns = document.querySelectorAll('.book-btn');
const appointmentModal = document.getElementById('appointmentModal');
const closeAppointmentModal = document.getElementById('closeAppointmentModal');


<script>
  document.getElementById("appointmentForm").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent actual form submission

    // Collect values
    let firstName = document.getElementById("contactFirstName").value;
    let lastName = document.getElementById("contactLastName").value;
    let email = document.getElementById("contactEmail").value;
    let phone = document.getElementById("contactPhone").value;
    let service = document.getElementById("contactService").value;
    let message = document.getElementById("contactMessage").value;

    // Build WhatsApp message
    let whatsappMessage = `Hello, I would like to book an appointment.%0A
*Name:* ${firstName} ${lastName}%0A
*Email:* ${email}%0A
*Phone:* ${phone}%0A
*Service:* ${service}%0A
*Message:* ${message}`;

    // Replace with your WhatsApp number (with country code, no + or spaces)
    let phoneNumber = "919876543210"; 

    // Redirect to WhatsApp
    let url = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;
    window.open(url, "_blank");
    // Reset the form after submission
    this.reset();
  });
</script>
bookBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    appointmentModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    // Reset the form fields every time the modal opens
    const form = appointmentModal.querySelector('form');
    if (form) form.reset();
  });
});

closeAppointmentModal.addEventListener('click', () => {
  appointmentModal.style.display = 'none';
  document.body.style.overflow = '';
});

// Close modal on overlay click
appointmentModal.addEventListener('click', (e) => {
  if (e.target === appointmentModal) {
    appointmentModal.style.display = 'none';
    document.body.style.overflow = '';
  }
});
// Lazy loading for images
const images = document.querySelectorAll('img');
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.3s ease';
            
            img.onload = () => {
                img.style.opacity = '1';
            };
            
            imageObserver.unobserve(img);
        }
    });
});

images.forEach(img => imageObserver.observe(img));

// Performance optimization: Throttle scroll events
function throttle(func, wait) {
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
// Apply throttling to scroll events
const throttledScrollHandler = throttle(() => {
    setActiveNavLink();
}, 100);

window.addEventListener('scroll', throttledScrollHandler);

// Form validation (if forms are added later)
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[+]?[\d\s\-\(\)]{10,}$/;
    return re.test(phone);
}

// Accessibility improvements
document.addEventListener('keydown', (e) => {
    // Close mobile menu with Escape key
    if (e.key === 'Escape' && nav.classList.contains('active')) {
        nav.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
        
        const spans = mobileMenuBtn.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
    }
});

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Set initial active nav link
    setActiveNavLink();
    
    // Add loading animation to hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.classList.add('fade-in-up');
    }
    
    // Initialize any additional components
    console.log('MOTO FLEX website initialized successfully!');
});

// Error handling for images
images.forEach(img => {
    img.onerror = function() {
        this.src = 'https://via.placeholder.com/800x600/FF5722/FFFFFF?text=MOTO+FLEX';
    };
});

// Add scroll-to-top functionality
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: #FF5722;
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
`;

document.body.appendChild(scrollToTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopBtn.style.opacity = '1';
        scrollToTopBtn.style.visibility = 'visible';
    } else {
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
    }
});

// Scroll to top functionality
scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Gallery filter functionality
document.querySelectorAll('.gallery-filter').forEach(btn => {
  btn.addEventListener('click', function() {
    // Remove active from all buttons
    document.querySelectorAll('.gallery-filter').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const filter = this.getAttribute('data-filter');
    document.querySelectorAll('.gallery-card').forEach(card => {
      if (filter === 'all' || card.getAttribute('data-category') === filter) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});


