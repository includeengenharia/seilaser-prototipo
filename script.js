// DOM Elements
const statNumbers = document.querySelectorAll('.stat-number');
const statItems = document.querySelectorAll('.stat-item');
const scrollIndicator = document.querySelector('.scroll-indicator');
const languageSelector = document.querySelector('.language-selector');
const navLinks = document.querySelectorAll('.nav-menu a');

// Counter Animation
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    element.classList.add('loading');
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
            element.classList.remove('loading');
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Statistics scroll animation
let currentStatIndex = 0;
const statsData = [
    { number: 53, label: 'PAESI SERVIZI' },
    { number: 43, label: 'ANNI DI STORIA' },
    { number: 7068, label: 'MACCHINE INSTALLATE' }
];

function showStat(index) {
    // Remove active class from all items
    statItems.forEach(item => {
        item.classList.remove('active', 'prev');
    });
    
    // Add prev class to current item
    if (statItems[currentStatIndex]) {
        statItems[currentStatIndex].classList.add('prev');
    }
    
    // Update current index
    currentStatIndex = index;
    
    // Add active class to new item
    if (statItems[currentStatIndex]) {
        statItems[currentStatIndex].classList.add('active');
        
        // Animate the number
        const numberElement = statItems[currentStatIndex].querySelector('.stat-number');
        const targetNumber = statsData[currentStatIndex].number;
        animateCounter(numberElement, targetNumber, 800);
        
        // Show only the corresponding label
        const currentLabel = statItems[currentStatIndex].querySelector('.stat-label');
        if (currentLabel) {
            currentLabel.style.opacity = '0.8';
            currentLabel.style.fontWeight = '200';
        }
    }
}

function startStatsRotation() {
    // Show first stat immediately
    showStat(0);
    
    // Rotate through stats every 2 seconds
    setInterval(() => {
        const nextIndex = (currentStatIndex + 1) % statsData.length;
        showStat(nextIndex);
    }, 2000);
}

// Preloader functionality
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    const heroSection = document.querySelector('.hero-section');
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroNav = document.querySelector('.hero-nav');
    const scrollIndicator = document.querySelector('.scroll-indicator');
    const heroVideo = document.querySelector('.hero-video');
    
    // Hide preloader and show main content after 2 seconds
    setTimeout(() => {
        preloader.classList.add('fade-out');
        heroSection.classList.add('loaded');
        
        // Check if video version
        const isVideoVersion = heroVideo !== null;
        
        if (isVideoVersion) {
            // Video version: Start video after preloader is hidden
            setTimeout(() => {
                heroVideo.playbackRate = 0.7; // Reduce speed to 70%
                heroVideo.play();
                heroVideo.classList.add('playing');
                
                // Wait for video to start playing before showing texts
                heroVideo.addEventListener('playing', () => {
                    // Animation sequence for video version:
                    // 1. Video is now playing
                    // 2. Title and subtitle (2s after video starts)
                    setTimeout(() => {
                        if (heroTitle) heroTitle.classList.add('animate');
                        if (heroSubtitle) heroSubtitle.classList.add('animate');
                    }, 2000);
                    
                    // 3. Numbers (3.5s after video starts)
                    setTimeout(() => {
                        startStatsRotation();
                    }, 3500);
                    
                    // 4. Navbar and scroll indicator together (7s after video starts)
                    setTimeout(() => {
                        if (heroNav) heroNav.classList.add('animate');
                        if (scrollIndicator) scrollIndicator.classList.add('animate');
                    }, 7000);
                });
            }, 500);
        } else {
            // Image version: Start animations after preloader
            // Animation sequence with smooth timing:
            // 1. Title and subtitle (0.5s after preloader)
            setTimeout(() => {
                if (heroTitle) heroTitle.classList.add('animate');
                if (heroSubtitle) heroSubtitle.classList.add('animate');
            }, 500);
            
            // 2. Numbers (2s after preloader)
            setTimeout(() => {
                startStatsRotation();
            }, 2000);
            
            // 3. Navbar and scroll indicator together (6s after preloader)
            setTimeout(() => {
                if (heroNav) heroNav.classList.add('animate');
                if (scrollIndicator) scrollIndicator.classList.add('animate');
            }, 6000);
        }
        
        // Remove preloader from DOM after transition
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 1000);
    }, 2000);
}

// Initialize preloader
initPreloader();

// Smooth scroll for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll indicator functionality
if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
        // Scroll to photo section
        const photoSection = document.querySelector('.photo-section');
        if (photoSection) {
            photoSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// Language selector functionality
if (languageSelector) {
    const currentLangSpan = languageSelector.querySelector('.current-lang');
    const languageOptions = languageSelector.querySelectorAll('.language-option');
    
    // Toggle dropdown
    languageSelector.addEventListener('click', (e) => {
        e.stopPropagation();
        languageSelector.classList.toggle('active');
    });
    
    // Handle language selection
    languageOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            const selectedLang = option.dataset.lang;
            currentLangSpan.textContent = selectedLang;
            languageSelector.classList.remove('active');
            
            // Add visual feedback
            languageSelector.style.transform = 'scale(0.95)';
            setTimeout(() => {
                languageSelector.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', () => {
        languageSelector.classList.remove('active');
    });
}

// Parallax effect for background - slower movement to keep it more fixed
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground) {
        const rate = scrolled * -0.2; // Much slower movement (was -0.5)
        heroBackground.style.transform = `translateY(${rate}px)`;
    }
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.hero-nav');
    const scrolled = window.pageYOffset;
    
    if (nav) {
        if (scrolled > 100) {
            nav.style.background = 'rgba(0, 0, 0, 0.9)';
            nav.style.backdropFilter = 'blur(10px)';
        } else {
            nav.style.background = 'transparent';
            nav.style.backdropFilter = 'none';
        }
    }
});

// Mouse movement parallax effect
document.addEventListener('mousemove', (e) => {
    const heroSection = document.querySelector('.hero-section');
    const heroOverlay = document.querySelector('.hero-overlay');
    const heroVideo = document.querySelector('.hero-video');
    
    if (heroSection && heroOverlay) {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        
        // Check if it's video version for different light effect
        if (heroVideo) {
            // Video version: subtle blue light
            heroOverlay.style.background = `
                radial-gradient(circle at ${x}% ${y}%, 
                    rgba(0, 120, 220, 0.08) 0%, 
                    rgba(0, 0, 0, 0.7) 50%, 
                    rgba(0, 0, 0, 0.9) 100%
                )
            `;
        } else {
            // Image version: original orange light
            heroOverlay.style.background = `
                radial-gradient(circle at ${x}% ${y}%, 
                    rgba(255, 107, 53, 0.1) 0%, 
                    rgba(0, 0, 0, 0.7) 50%, 
                    rgba(0, 0, 0, 0.9) 100%
                )
            `;
        }
    }
});

// Typing effect for title (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect on load
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        // Uncomment the line below to enable typing effect
        // typeWriter(heroTitle, originalText, 150);
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Animate elements on load
    const animatedElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-stats');
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.8s ease-out';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
});

// Add CSS for loading state
const style = document.createElement('style');
style.textContent = `
    body:not(.loaded) .hero-title,
    body:not(.loaded) .hero-subtitle,
    body:not(.loaded) .hero-stats {
        opacity: 0;
        transform: translateY(30px);
    }
    
    .hero-nav {
        transition: all 0.3s ease;
    }
    
    .language-selector {
        transition: all 0.15s ease;
    }
`;
document.head.appendChild(style);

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
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    const nav = document.querySelector('.hero-nav');
    const photoPlaceholder = document.querySelector('.photo-placeholder');
    
    // Parallax effect for hero background - slower movement
    if (heroBackground) {
        const rate = scrolled * -0.2; // Much slower movement (was -0.3)
        heroBackground.style.transform = `translateY(${rate}px)`;
    }
    
    // Parallax effect for photo placeholder
    if (photoPlaceholder) {
        const heroHeight = window.innerHeight;
        const photoSection = document.querySelector('.photo-section');
        const photoSectionTop = photoSection.offsetTop;
        
        // Calculate parallax for photo placeholder
        if (scrolled >= photoSectionTop - heroHeight) {
            const parallaxRate = (scrolled - (photoSectionTop - heroHeight)) * 0.8;
            const maxParallax = 100; // Maximum upward movement
            const currentParallax = Math.min(parallaxRate, maxParallax);
            photoPlaceholder.style.transform = `translateY(${100 - currentParallax}px)`;
        } else {
            // Reset when scrolling back up
            photoPlaceholder.style.transform = `translateY(100px)`;
        }
        
        // Move the entire photo section up to cover hero (but not too much)
        if (scrolled >= heroHeight * 0.3) {
            const coverRate = (scrolled - (heroHeight * 0.3)) * 0.2;
            const maxCover = heroHeight * 0.4; // Limit how much it can cover
            const currentCover = Math.min(coverRate, maxCover);
            photoSection.style.transform = `translateY(-${currentCover}px)`;
        } else {
            // Reset when scrolling back up
            photoSection.style.transform = `translateY(0px)`;
        }
    }
    
    // Navbar background
    if (nav) {
        if (scrolled > 100) {
            nav.style.background = 'rgba(0, 0, 0, 0.9)';
            nav.style.backdropFilter = 'blur(10px)';
        } else {
            nav.style.background = 'transparent';
            nav.style.backdropFilter = 'none';
        }
    }
}, 16);

window.addEventListener('scroll', throttledScrollHandler);

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            const heroHeight = heroSection.offsetHeight;
            window.scrollTo({
                top: heroHeight,
                behavior: 'smooth'
            });
        }
    }
});

// Focus management for accessibility - no visual outline
navLinks.forEach(link => {
    link.addEventListener('focus', () => {
        link.style.outline = 'none';
    });
    
    link.addEventListener('blur', () => {
        link.style.outline = 'none';
    });
});

console.log('Sei Laser - Hero Section loaded successfully! 🚀');
