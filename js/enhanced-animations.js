// Enhanced animations and professional effects for Yoga Club NITK

document.addEventListener('DOMContentLoaded', function() {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    let lastScrollY = window.scrollY;

    function updateNavbar() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide/show navbar on scroll
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    }

    window.addEventListener('scroll', updateNavbar, { passive: true });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = entry.target.dataset.animation || 'fadeInUp 1s ease-out forwards';
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);

    // Observe all cards and feature elements
    const animatedElements = document.querySelectorAll('.card, .feature-icon, .section-title');
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.dataset.animation = `fadeInUp 0.8s ease-out ${index * 0.1}s forwards`;
        observer.observe(el);
    });

    // Enhanced particle system for background
    const particleContainer = document.getElementById('particleBackground');
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 6 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = window.innerHeight + 'px';
        
        const animationDuration = Math.random() * 3 + 4;
        particle.style.animationDuration = animationDuration + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
        
        particleContainer.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, (animationDuration + 2) * 1000);
    }

    // Create particles periodically
    if (particleContainer) {
        setInterval(createParticle, 300);
        
        // Create initial particles
        for (let i = 0; i < 20; i++) {
            setTimeout(createParticle, i * 100);
        }
    }

    // Enhanced button interactions
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        button.addEventListener('mousedown', function() {
            this.style.transform = 'translateY(-1px) scale(1.01)';
        });
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for navbar height
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update active navigation
                navLinks.forEach(nl => nl.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // Update active navigation on scroll
    const sections = document.querySelectorAll('section[id]');
    function updateActiveNavigation() {
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${id}"]`);
            
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(nl => nl.classList.remove('active'));
                if (navLink) navLink.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavigation, { passive: true });

    // Enhanced card hover effects with tilt
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
    });

    // Logo animation on hover
    const logo = document.querySelector('.nav-logo img');
    if (logo) {
        logo.addEventListener('mouseenter', function() {
            this.style.animation = 'pulseGlow 0.6s ease-in-out';
        });
        
        logo.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    }

    // Performance optimization: Throttle scroll events
    let ticking = false;
    
    function throttleScroll(fn) {
        return function(...args) {
            if (!ticking) {
                requestAnimationFrame(() => {
                    fn.apply(this, args);
                    ticking = false;
                });
                ticking = true;
            }
        };
    }

    // Apply throttling to scroll handlers
    window.removeEventListener('scroll', updateNavbar);
    window.removeEventListener('scroll', updateActiveNavigation);
    
    window.addEventListener('scroll', throttleScroll(updateNavbar), { passive: true });
    window.addEventListener('scroll', throttleScroll(updateActiveNavigation), { passive: true });
    
    // Preload images for better performance
    const imagesToPreload = [
        'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg"...' // Logo and decorative elements
    ];
    
    imagesToPreload.forEach(src => {
        const img = new Image();
        img.src = src;
    });

    console.log('✨ Enhanced Yoga Club NITK animations loaded successfully!');
});

// Add CSS for enhanced animations
const style = document.createElement('style');
style.textContent = `
    .particle {
        opacity: 0.6;
        animation: floatUp 6s linear infinite;
    }
    
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 0.6;
        }
        90% {
            opacity: 0.6;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    .navbar {
        will-change: transform;
    }
    
    .card {
        will-change: transform;
        transform-style: preserve-3d;
    }
    
    /* Enhanced mobile responsiveness */
    @media (max-width: 768px) {
        .hero::before,
        .hero::after {
            display: none;
        }
        
        .card {
            transform: none !important;
        }
        
        .card:hover {
            transform: translateY(-8px) scale(1.01) !important;
        }
    }
    
    /* Reduced motion for accessibility */
    @media (prefers-reduced-motion: reduce) {
        * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
        
        .particle {
            display: none;
        }
    }
`;

document.head.appendChild(style);