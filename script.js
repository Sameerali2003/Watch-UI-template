// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Custom Cursor (Only for desktop)
if (window.innerWidth > 1024) {
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');

    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1
        });
        gsap.to(follower, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.3
        });
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = 1;
        follower.style.opacity = 1;
    });

    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = 0;
        follower.style.opacity = 0;
    });
}

// Hero Animations on Load
const heroTimeline = gsap.timeline({ defaults: { ease: "power4.out" } });

heroTimeline
    .from('.overline', { y: 20, opacity: 0, duration: 1, delay: 0.5 })
    .from('.hero-title', { y: 50, opacity: 0, duration: 1.2 }, "-=0.8")
    .from('.hero-description', { y: 30, opacity: 0, duration: 1 }, "-=1")
    .from('.hero-btns a', { y: 20, opacity: 0, duration: 0.8, stagger: 0.2 }, "-=0.8")
    .from('.stats-row', { opacity: 0, duration: 1 }, "-=0.5")
    .from('.hero-visual', { x: 50, opacity: 0, duration: 1.5, ease: "power2.out" }, "-=1.5")
    .from('.floating-ui', { scale: 0, opacity: 0, duration: 0.8, stagger: 0.3 }, "-=1");

// Hero Image 3D Tilt Effect
const heroSection = document.querySelector('.hero');
const heroImg = document.querySelector('.hero-img');

if (heroSection && heroImg) {
    heroSection.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth / 2 - e.pageX) / 25;
        const y = (window.innerHeight / 2 - e.pageY) / 25;

        gsap.to(heroImg, {
            rotationY: x,
            rotationX: y,
            duration: 1,
            ease: "power2.out"
        });
    });

    // Reset on leave
    heroSection.addEventListener('mouseleave', () => {
        gsap.to(heroImg, { rotationY: 0, rotationX: 0, duration: 1 });
    });
}

// ScrollTrigger for Features
gsap.from('.feature-card', {
    scrollTrigger: {
        trigger: '.features-grid',
        start: 'top 80%',
    },
    y: 100,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
});

// ScrollTrigger for Showcase/Parallax
gsap.from('.showcase-content', {
    scrollTrigger: {
        trigger: '.showcase',
        start: 'top 70%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    scale: 0.9,
    duration: 1.5
});


// Anime.js - Background Particles
// Create random particles
const particleContainer = document.getElementById('particles-container');
const particleCount = 20;

for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = Math.random() * 5 + 'px';
    particle.style.height = particle.style.width;
    particle.style.background = 'rgba(79, 70, 229, ' + (Math.random() * 0.5) + ')'; // Accent color with transparency
    particle.style.borderRadius = '50%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.left = Math.random() * 100 + '%';
    particleContainer.appendChild(particle);
}

// Animate them
anime({
    targets: '#particles-container div',
    translateY: [
        { value: -20, duration: 2000 },
        { value: 20, duration: 2000 }
    ],
    translateX: [
        { value: 20, duration: 2000 },
        { value: -20, duration: 2000 }
    ],
    opacity: [
        { value: 0.2, duration: 2000 },
        { value: 0.8, duration: 2000 }
    ],
    scaling: [
        { value: 1.2, duration: 2000 },
        { value: 0.8, duration: 2000 }
    ],
    delay: anime.stagger(200),
    direction: 'alternate',
    loop: true,
    easing: 'easeInOutSine'
});


// Simple Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        const isClosed = navLinks.style.display === 'none' || navLinks.style.display === '';

        if (isClosed) {
            navLinks.style.display = 'flex';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '80px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.flexDirection = 'column';
            navLinks.style.background = 'rgba(5,5,5,0.95)';
            navLinks.style.padding = '20px';
            navLinks.style.textAlign = 'center';

            gsap.from(navLinks.children, {
                y: 20,
                opacity: 0,
                stagger: 0.1
            });
        } else {
            navLinks.style.display = 'none';
        }
    });
}


// Vision Section Parallax
gsap.to('.vision-img', {
    scrollTrigger: {
        trigger: '.vision-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
    },
    y: 50
});

// Staggered Fade-In for Vision Content
gsap.from('.vision-content > *', {
    scrollTrigger: {
        trigger: '.vision-content',
        start: 'top 80%',
    },
    x: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out"
});

// Specs Animation
gsap.from('.spec-item', {
    scrollTrigger: {
        trigger: '.specs-container',
        start: 'top 85%',
    },
    y: 30,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "back.out(1.7)"
});

// Modal Logic
const modal = document.getElementById('preorder-modal');
const openBtns = document.querySelectorAll('.open-modal-btn'); // Use class to target multiple buttons
const closeBtn = document.querySelector('.close-modal');

if (modal && closeBtn) {
    const openModal = (e) => {
        e.preventDefault();
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    };

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    // Attach to all preorder buttons (nav and cta)
    openBtns.forEach(btn => btn.addEventListener('click', openModal));

    // Attach to specific Nav button if not covered by class above (adding logic to cover all Pre-Order links)
    const navPreOrder = document.querySelector('.nav-actions .btn-primary');
    if (navPreOrder) navPreOrder.addEventListener('click', openModal);

    closeBtn.addEventListener('click', closeModal);

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Handle Form Submit
    const form = document.querySelector('.preorder-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;

            btn.innerText = 'Processing...';

            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-check"></i> Reserved!';
                btn.style.background = '#10b981'; // Green success color

                setTimeout(() => {
                    closeModal();
                    btn.innerText = originalText;
                    btn.style.background = '';
                    form.reset();
                }, 2000);
            }, 1500);
        });
    }
}
