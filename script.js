// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {

    /**
     * 🟢 NAVBAR SCROLL EFFECT
     */
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /**
     * 🟢 SMOOTH SCROLLING FOR NAV LINKS
     */
    const navLinks = document.querySelectorAll('.nav-links a, .scroll-indicator, .hero-btns a');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // Only handle internal links
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    const navHeight = navbar.offsetHeight;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    /**
     * 🟢 REVEAL ANIMATIONS ON SCROLL
     * Uses Intersection Observer API for performance
     */
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                // Optionally remove this if you only want it to animate once
                // entry.target.classList.remove('active');
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% of element is visible
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before it hits the viewport
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

    /**
     * 🟢 MOBILE MENU TOGGLE (Simple implementation)
     */
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }

    /**
     * 🟢 PARALLAX EFFECT FOR HERO IMAGE
     */
    const heroImage = document.querySelector('.hero-image');

    document.addEventListener('mousemove', (e) => {
        if (!heroImage) return;

        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;

        const moveX = mouseX * 30; // Max 30px move
        const moveY = mouseY * 30; // Max 30px move

        heroImage.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });

    /**
     * 🟢 ADDING DYNAMIC SKILL CARDS DATA (If needed in future)
     * For now, they are statically in the HTML.
     */

    /**
     * 🟢 CONTACT FORM SUBMISSION
     */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;

            btn.innerText = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                alert('Thank you for your message, Bhumika will get back to you soon!');
                contactForm.reset();
                btn.innerText = originalText;
                btn.disabled = false;
            }, 1500);
        });
    }

    /**
     * 🟢 PARTICLE EFFECT FOR BACKGROUND
     */
    const createParticles = () => {
        const bgWrapper = document.querySelector('.bg-wrapper');
        const canvas = document.createElement('canvas');
        canvas.classList.add('particle-canvas');
        bgWrapper.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        let width, height, particles;

        const resize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initParticles();
        };

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2 + 1;
                this.speedX = Math.random() * 1 - 0.5;
                this.speedY = Math.random() * 1 - 0.5;
                this.opacity = Math.random() * 0.5 + 0.1;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x > width) this.x = 0;
                else if (this.x < 0) this.x = width;
                if (this.y > height) this.y = 0;
                else if (this.y < 0) this.y = height;
            }

            draw() {
                ctx.fillStyle = `rgba(255, 138, 122, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const initParticles = () => {
            particles = [];
            const count = Math.floor(width / 15);
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animate);
        };

        window.addEventListener('resize', resize);
        resize();
        animate();
    };

    createParticles();

    console.log("🚀 Bhumika's Portfolio Script Initialized");
});
