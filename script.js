/**
 * Varansii Cafe — Varanasi Theme Website
 * Interactive JavaScript Engine
 */

document.addEventListener('DOMContentLoaded', () => {

    // ============================================
    // PRELOADER
    // ============================================
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.style.overflow = '';
        }, 1800);
        document.body.style.overflow = 'hidden';
    }

    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ============================================
    // MOBILE NAV TOGGLE
    // ============================================
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('open');
            document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
        });

        // Close menu on link click
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // ============================================
    // ACTIVE NAV LINK ON SCROLL
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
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

    window.addEventListener('scroll', updateActiveLink);

    // ============================================
    // HERO PARTICLES
    // ============================================
    const heroParticles = document.getElementById('heroParticles');
    if (heroParticles) {
        const colors = ['#C9A84C', '#E87A20', '#FFB347', '#E8D48B', '#FFE5B4'];
        for (let i = 0; i < 25; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            const size = Math.random() * 4 + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.animationDuration = `${Math.random() * 6 + 4}s`;
            particle.style.animationDelay = `${Math.random() * 8}s`;
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            heroParticles.appendChild(particle);
        }
    }

    // ============================================
    // MENU FILTERING
    // ============================================
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuCards = document.querySelectorAll('.menu-card');

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            menuTabs.forEach(t => {
                t.classList.remove('active');
                t.removeAttribute('aria-selected');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            const category = tab.dataset.category;

            // Filter cards with animation
            menuCards.forEach((card, index) => {
                const cardCategory = card.dataset.category;

                if (category === 'all' || cardCategory === category) {
                    card.classList.remove('hidden');
                    card.style.animation = 'none';
                    card.offsetHeight; // Trigger reflow
                    card.style.animation = `fadeIn 0.4s ease forwards`;
                    card.style.animationDelay = `${index * 0.05}s`;
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ============================================
    // TESTIMONIAL SLIDER
    // ============================================
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialDots = document.querySelectorAll('.testimonial-dot');
    let currentTestimonial = 0;
    let testimonialInterval;

    function showTestimonial(index) {
        testimonialCards.forEach(card => card.classList.remove('active'));
        testimonialDots.forEach(dot => {
            dot.classList.remove('active');
            dot.setAttribute('aria-selected', 'false');
        });

        testimonialCards[index].classList.add('active');
        testimonialDots[index].classList.add('active');
        testimonialDots[index].setAttribute('aria-selected', 'true');
        currentTestimonial = index;
    }

    function startTestimonialAutoPlay() {
        stopTestimonialAutoPlay();
        testimonialInterval = setInterval(() => {
            const next = (currentTestimonial + 1) % testimonialCards.length;
            showTestimonial(next);
        }, 5000);
    }

    function stopTestimonialAutoPlay() {
        if (testimonialInterval) clearInterval(testimonialInterval);
    }

    testimonialDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showTestimonial(index);
            startTestimonialAutoPlay();
        });
        if (index === 0) {
            dot.setAttribute('aria-selected', 'true');
        }
    });

    if (testimonialCards.length > 0) {
        startTestimonialAutoPlay();
    }

    // ============================================
    // COUNTER ANIMATION
    // ============================================
    const statNumbers = document.querySelectorAll('.stat-number');

    function animateCounter(element) {
        const target = parseFloat(element.dataset.target);
        const isDecimal = target % 1 !== 0;
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = eased * target;

            if (isDecimal) {
                element.textContent = current.toFixed(1);
            } else {
                element.textContent = Math.floor(current);
            }

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                if (isDecimal) {
                    element.textContent = target.toFixed(1);
                } else {
                    element.textContent = target;
                }
            }
        }

        requestAnimationFrame(update);
    }

    // Intersection Observer for stats
    const statsSection = document.querySelector('.stats');
    let statsAnimated = false;

    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statsAnimated) {
                    statsAnimated = true;
                    statNumbers.forEach(animateCounter);
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        statsObserver.observe(statsSection);
    }

    // ============================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================
    const revealElements = document.querySelectorAll('.section-title, .about-grid, .menu-grid, .ambiance-grid, .stats-grid, .contact-grid, .testimonials-slider, .section-desc, .section-tag');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => {
        el.classList.add('reveal');
        revealObserver.observe(el);
    });

    // ============================================
    // BACK TO TOP BUTTON
    // ============================================
    const backToTop = document.getElementById('backToTop');

    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ============================================
    // CONTACT FORM HANDLING
    // ============================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Reservation Sent! ✓';
            submitBtn.style.background = '#4CAF50';
            submitBtn.style.borderColor = '#4CAF50';

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.style.borderColor = '';
                contactForm.reset();
            }, 3000);
        });
    }

    // Set minimum date for reservation
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

    // ============================================
    // NEWSLETTER FORM
    // ============================================
    const newsletterBtn = document.getElementById('newsletterBtn');
    const newsletterInput = document.getElementById('newsletterEmail');

    if (newsletterBtn && newsletterInput) {
        newsletterBtn.addEventListener('click', (e) => {
        e.preventDefault();
            const email = newsletterInput.value.trim();
            if (email && email.includes('@')) {
                newsletterInput.value = '';
                newsletterInput.placeholder = 'Subscribed! 🎉';
                setTimeout(() => {
                    newsletterInput.placeholder = 'Your Email';
                }, 3000);
            } else {
                newsletterInput.style.borderColor = '#ff4444';
                setTimeout(() => {
                    newsletterInput.style.borderColor = '';
                }, 2000);
            }
        });
    }

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // AMBIANCE CARD PARALLAX EFFECT
    // ============================================
    const ambianceCards = document.querySelectorAll('.ambiance-card');

    ambianceCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            const bg = card.querySelector('.ambiance-card-bg');
            if (bg) {
                bg.style.transform = `scale(1.08) translate(${x * 10}px, ${y * 10}px)`;
            }
        });

        card.addEventListener('mouseleave', () => {
            const bg = card.querySelector('.ambiance-card-bg');
            if (bg) {
                bg.style.transform = '';
            }
        });
    });

    // ============================================
    // KEYBOARD NAVIGATION
    // ============================================
    document.addEventListener('keydown', (e) => {
        // Escape closes mobile menu
        if (e.key === 'Escape' && navMenu.classList.contains('open')) {
            navToggle.click();
        }
    });

    console.log('%c🪷 Ganga Ghat Cafe', 'font-size: 24px; font-weight: bold; color: #E87A20;');
    console.log('%cWhere the Ganges meets Gastronomy', 'font-size: 14px; color: #C9A84C;');

}); // End DOMContentLoaded
