/**
 * Cosmos Experience - Logic Controller
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Particles Background
    initParticles();

    // 2. Custom Cursor
    initCustomCursor();

    // 3. Scroll Reveal Animations
    initScrollReveal();

    // 4. Timeline Slider Logic
    initTimelineSlider();

    // 5. Interactive Tilt Effect
    initTiltEffect();

    // 6. Sticky Navbar
    initNavbar();
});

// --- 1. Particles Background ---
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let particles = [];
    const particleCount = 100;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                this.reset();
            }
        }

        draw() {
            ctx.fillStyle = `rgba(147, 51, 234, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    animate();
}

// --- 2. Custom Cursor ---
function initCustomCursor() {
    const cursorOutline = document.getElementById('cursor-outline');
    const cursorDot = document.getElementById('cursor-dot');
    
    if (!cursorOutline || !cursorDot) return;

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Cursor hover effects
    const interactiveElements = document.querySelectorAll('a, button, .timeline-item, .gallery-item, .info-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.classList.add('scale-150', 'bg-primary/10');
            cursorDot.classList.add('scale-0');
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.classList.remove('scale-150', 'bg-primary/10');
            cursorDot.classList.remove('scale-0');
        });
    });
}

// --- 3. Scroll Reveal ---
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if (entry.target.classList.contains('timeline-item')) {
                    entry.target.querySelector('.item-content').style.opacity = "1";
                    entry.target.querySelector('.item-content').style.transform = "translateY(0)";
                }
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .timeline-item');
    revealElements.forEach(el => observer.observe(el));
}

// --- 4. Timeline Slider ---
function initTimelineSlider() {
    const track = document.getElementById('timeline-track');
    const progressLine = document.querySelector('.timeline-line');
    const nextBtn = document.getElementById('next-timeline');
    const prevBtn = document.getElementById('prev-timeline');
    const items = document.querySelectorAll('.timeline-item');

    if (!track || !progressLine) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    // Draggable functionality
    track.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - track.offsetLeft;
        scrollLeft = track.scrollLeft;
    });

    track.addEventListener('mouseleave', () => isDown = false);
    track.addEventListener('mouseup', () => isDown = false);
    
    track.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - track.offsetLeft;
        const walk = (x - startX) * 2;
        track.scrollLeft = scrollLeft - walk;
        updateProgress();
    });

    // Horizontal scroll sync
    track.addEventListener('scroll', updateProgress);

    function updateProgress() {
        const scrollPercentage = (track.scrollLeft / (track.scrollWidth - track.clientWidth)) * 100;
        progressLine.style.width = `${scrollPercentage}%`;
        
        // Highlight active items
        items.forEach((item, index) => {
            const rect = item.getBoundingClientRect();
            const trackRect = track.getBoundingClientRect();
            const centerOffset = rect.left - trackRect.left + (rect.width / 2);
            
            if (centerOffset > 0 && centerOffset < trackRect.width) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    // Nav Buttons
    nextBtn?.addEventListener('click', () => {
        track.scrollBy({ left: 350, behavior: 'smooth' });
    });

    prevBtn?.addEventListener('click', () => {
        track.scrollBy({ left: -350, behavior: 'smooth' });
    });

    // Initial check
    setTimeout(updateProgress, 100);
}

// --- 5. Tilt Effect ---
function initTiltEffect() {
    const cards = document.querySelectorAll('[data-tilt]');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });
}

// --- 6. Navbar Effect ---
function initNavbar() {
    const nav = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}
