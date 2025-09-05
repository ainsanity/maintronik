// Advanced Custom Cursor System
class AdvancedCursor {
    constructor() {
        this.cursor = document.querySelector('.advanced-cursor');
        this.cursorMain = document.querySelector('.cursor-main');
        this.cursorTrail = document.querySelector('.cursor-trail');
        this.cursorParticles = document.querySelector('.cursor-particles');
        this.cursorIcon = document.querySelector('.cursor-icon');
        
        this.mouseX = 0;
        this.mouseY = 0;
        this.cursorX = 0;
        this.cursorY = 0;
        this.trailX = 0;
        this.trailY = 0;
        
        this.particles = [];
        this.isVisible = false;
        
        this.init();
        this.createParticles();
        this.animate();
    }

    init() {
        // Show cursor on mouse enter
        document.addEventListener('mouseenter', () => {
            this.isVisible = true;
            this.cursor.classList.add('active');
        });

        // Hide cursor on mouse leave
        document.addEventListener('mouseleave', () => {
            this.isVisible = false;
            this.cursor.classList.remove('active');
        });

        // Track mouse movement
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });

        // Service cards - tool cursor
        const serviceCards = document.querySelectorAll('.service-card, .plan-card');
        serviceCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.cursor.classList.add('tool');
                this.cursorIcon.textContent = '🔧';
            });
            card.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('tool');
            });
        });

        // Buttons - magnetic cursor
        const buttons = document.querySelectorAll('.btn, .filter-btn');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', (e) => {
                this.cursor.classList.add('magnetic');
                this.addMagneticEffect(e.target);
            });
            button.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('magnetic');
                this.removeMagneticEffect();
            });
        });

        // Links - pointer cursor
        const links = document.querySelectorAll('a, .nav__link');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
                this.cursorIcon.textContent = '👆';
                this.cursor.classList.add('tool');
            });
            link.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover', 'tool');
            });
        });

        // Text inputs - text cursor
        const textInputs = document.querySelectorAll('input[type="text"], input[type="email"], textarea');
        textInputs.forEach(input => {
            input.addEventListener('mouseenter', () => {
                this.cursor.classList.add('text');
            });
            input.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('text');
            });
        });

        // Portfolio items - view cursor
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        portfolioItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                this.cursor.classList.add('tool');
                this.cursorIcon.textContent = '👁️';
            });
            item.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('tool');
            });
        });

        // Job cards - application cursor
        const jobCards = document.querySelectorAll('.job-card');
        jobCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.cursor.classList.add('tool');
                this.cursorIcon.textContent = '📄';
            });
            card.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('tool');
            });
        });
    }

    createParticles() {
        for (let i = 0; i < 6; i++) {
            const particle = document.createElement('div');
            particle.className = 'cursor-particle';
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: var(--color-primary);
                border-radius: 50%;
                pointer-events: none;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            this.cursorParticles.appendChild(particle);
            this.particles.push({
                element: particle,
                x: 0,
                y: 0,
                delay: i * 0.1
            });
        }
    }

    addMagneticEffect(element) {
        const handleMouseMove = (e) => {
            const rect = element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const distance = Math.sqrt(
                Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2)
            );
            
            if (distance < 100) {
                const strength = (100 - distance) / 100;
                const pullX = (centerX - e.clientX) * strength * 0.3;
                const pullY = (centerY - e.clientY) * strength * 0.3;
                
                this.cursorMain.style.transform = `translate(calc(-50% + ${pullX}px), calc(-50% + ${pullY}px))`;
                this.cursorTrail.style.transform = `translate(calc(-50% + ${pullX * 0.5}px), calc(-50% + ${pullY * 0.5}px))`;
            }
        };
        
        document.addEventListener('mousemove', handleMouseMove);
        element._magneticHandler = handleMouseMove;
    }

    removeMagneticEffect() {
        this.cursorMain.style.transform = 'translate(-50%, -50%)';
        this.cursorTrail.style.transform = 'translate(-50%, -50%)';
    }

    animate() {
        // Smooth cursor movement with easing
        this.cursorX += (this.mouseX - this.cursorX) * 0.2;
        this.cursorY += (this.mouseY - this.cursorY) * 0.2;
        
        this.trailX += (this.mouseX - this.trailX) * 0.1;
        this.trailY += (this.mouseY - this.trailY) * 0.1;

        if (this.isVisible) {
            this.cursorMain.style.left = this.cursorX + 'px';
            this.cursorMain.style.top = this.cursorY + 'px';
            
            this.cursorTrail.style.left = this.trailX + 'px';
            this.cursorTrail.style.top = this.trailY + 'px';
            
            this.cursorIcon.style.left = this.cursorX + 'px';
            this.cursorIcon.style.top = this.cursorY + 'px';

            // Animate particles
            this.particles.forEach((particle, index) => {
                const delay = index * 2;
                particle.x += (this.mouseX - particle.x) * (0.05 + index * 0.01);
                particle.y += (this.mouseY - particle.y) * (0.05 + index * 0.01);
                
                particle.element.style.left = particle.x + 'px';
                particle.element.style.top = particle.y + 'px';
                
                if (this.cursor.classList.contains('magnetic')) {
                    particle.element.style.opacity = '0.6';
                } else {
                    particle.element.style.opacity = '0';
                }
            });
        }

        requestAnimationFrame(() => this.animate());
    }
}

// Enhanced Service Toggle with Faster Animations
class EnhancedServiceToggle {
    constructor() {
        this.toggleInput = document.getElementById('serviceToggle');
        this.toggleLabels = document.querySelectorAll('.toggle-label');
        this.maintenanceServices = document.querySelector('.maintenance-services');
        this.digitalServices = document.querySelector('.digital-services');
        this.serviceTypeElements = document.querySelectorAll('.service-type');
        this.serviceDescriptions = document.querySelectorAll('.service-description');
        this.floatingIcons = document.querySelectorAll('.float-element');
        this.bookingOptions = document.querySelector('.service-select');
        this.sectionTitle = document.querySelector('.services .section-title');
        this.heroShowcase = document.querySelectorAll('.service-showcase');
        
        this.init();
    }

    init() {
        this.toggleInput.addEventListener('change', () => {
            this.switchServices();
        });

        this.toggleLabels.forEach(label => {
            label.addEventListener('click', () => {
                const service = label.getAttribute('data-service');
                if (service === 'digital' && !this.toggleInput.checked) {
                    this.toggleInput.checked = true;
                    this.switchServices();
                } else if (service === 'maintenance' && this.toggleInput.checked) {
                    this.toggleInput.checked = false;
                    this.switchServices();
                }
            });
        });
    }

    switchServices() {
        const isDigital = this.toggleInput.checked;
        
        // Update toggle labels with faster animation
        this.toggleLabels.forEach(label => {
            const service = label.getAttribute('data-service');
            label.style.transition = 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            
            if ((isDigital && service === 'digital') || (!isDigital && service === 'maintenance')) {
                label.classList.add('active');
            } else {
                label.classList.remove('active');
            }
        });

        // Faster service switching animation
        if (isDigital) {
            this.animateServiceSwitch(this.maintenanceServices, this.digitalServices);
        } else {
            this.animateServiceSwitch(this.digitalServices, this.maintenanceServices);
        }

        // Update service type text with typewriter effect
        this.serviceTypeElements.forEach(element => {
            this.typewriterEffect(element, isDigital ? 'Digital' : 'Maintenance');
        });

        // Update section title
        if (this.sectionTitle) {
            const newTitle = `Premium <span class="service-type highlight-text">${isDigital ? 'Digital' : 'Maintenance'}</span> Services`;
            this.sectionTitle.innerHTML = newTitle;
        }

        // Faster description switching
        this.serviceDescriptions.forEach(desc => {
            desc.style.transition = 'all 0.4s ease';
            if (desc.classList.contains('maintenance-desc')) {
                if (isDigital) {
                    desc.style.opacity = '0';
                    desc.style.transform = 'translateY(-20px)';
                    setTimeout(() => desc.classList.add('hidden'), 200);
                } else {
                    desc.classList.remove('hidden');
                    setTimeout(() => {
                        desc.style.opacity = '1';
                        desc.style.transform = 'translateY(0)';
                    }, 50);
                }
            } else if (desc.classList.contains('digital-desc')) {
                if (isDigital) {
                    desc.classList.remove('hidden');
                    setTimeout(() => {
                        desc.style.opacity = '1';
                        desc.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    desc.style.opacity = '0';
                    desc.style.transform = 'translateY(-20px)';
                    setTimeout(() => desc.classList.add('hidden'), 200);
                }
            }
        });

        // Animate floating icons with stagger effect
        this.floatingIcons.forEach((icon, index) => {
            icon.style.transition = `all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${index * 0.1}s`;
            
            if (icon.classList.contains('maintenance-icon')) {
                if (isDigital) {
                    icon.style.opacity = '0';
                    icon.style.transform = 'translateY(40px) rotate(180deg) scale(0.5)';
                    setTimeout(() => icon.classList.add('hidden'), 300);
                } else {
                    icon.classList.remove('hidden');
                    setTimeout(() => {
                        icon.style.opacity = '0.9';
                        icon.style.transform = 'translateY(0) rotate(0deg) scale(1)';
                    }, index * 100);
                }
            } else if (icon.classList.contains('digital-icon')) {
                if (isDigital) {
                    icon.classList.remove('hidden');
                    setTimeout(() => {
                        icon.style.opacity = '0.9';
                        icon.style.transform = 'translateY(0) rotate(0deg) scale(1)';
                    }, index * 100);
                } else {
                    icon.style.opacity = '0';
                    icon.style.transform = 'translateY(40px) rotate(-180deg) scale(0.5)';
                    setTimeout(() => icon.classList.add('hidden'), 300);
                }
            }
        });

        // Update hero showcase
        this.heroShowcase.forEach(showcase => {
            showcase.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            
            if (showcase.classList.contains('maintenance-showcase')) {
                if (isDigital) {
                    showcase.style.opacity = '0';
                    showcase.style.transform = 'scale(0.8) rotateY(90deg)';
                    setTimeout(() => showcase.classList.add('hidden'), 200);
                } else {
                    showcase.classList.remove('hidden');
                    setTimeout(() => {
                        showcase.style.opacity = '1';
                        showcase.style.transform = 'scale(1) rotateY(0deg)';
                    }, 50);
                }
            } else if (showcase.classList.contains('digital-showcase')) {
                if (isDigital) {
                    showcase.classList.remove('hidden');
                    setTimeout(() => {
                        showcase.style.opacity = '1';
                        showcase.style.transform = 'scale(1) rotateY(0deg)';
                    }, 50);
                } else {
                    showcase.style.opacity = '0';
                    showcase.style.transform = 'scale(0.8) rotateY(-90deg)';
                    setTimeout(() => showcase.classList.add('hidden'), 200);
                }
            }
        });

        // Update booking options
        if (this.bookingOptions) {
            this.updateBookingOptions(isDigital);
        }
    }

    typewriterEffect(element, text) {
        element.style.opacity = '0';
        setTimeout(() => {
            element.textContent = '';
            element.style.opacity = '1';
            let i = 0;
            const typeInterval = setInterval(() => {
                element.textContent += text[i];
                i++;
                if (i >= text.length) {
                    clearInterval(typeInterval);
                }
            }, 50);
        }, 200);
    }

    updateBookingOptions(isDigital) {
        const select = this.bookingOptions;
        const currentValue = select.value;
        
        // Animate select update
        select.style.transition = 'all 0.3s ease';
        select.style.transform = 'scale(0.95)';
        select.style.opacity = '0.7';
        
        setTimeout(() => {
            select.innerHTML = '<option value="">Select Service Category</option>';
            
            if (isDigital) {
                select.innerHTML += `
                    <optgroup label="💻 Digital Services">
                        <option value="web">💻 Website Development</option>
                        <option value="social">📱 Social Media Management</option>
                    </optgroup>
                `;
            } else {
                select.innerHTML += `
                    <optgroup label="🔧 Maintenance Services">
                        <option value="electrical">⚡ Electrical Services</option>
                        <option value="plumbing">🔧 Plumbing Services</option>
                        <option value="civil">🏗️ Civil Works & Construction</option>
                    </optgroup>
                `;
            }
            
            select.style.transform = 'scale(1)';
            select.style.opacity = '1';
        }, 150);
    }

    animateServiceSwitch(hideElement, showElement) {
        // Faster hide animation
        hideElement.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        hideElement.style.opacity = '0';
        hideElement.style.transform = 'translateY(40px) scale(0.95)';
        
        setTimeout(() => {
            hideElement.classList.remove('active');
            hideElement.classList.add('hidden');
            
            // Faster show animation
            showElement.classList.remove('hidden');
            showElement.classList.add('active');
            showElement.style.opacity = '0';
            showElement.style.transform = 'translateY(40px) scale(0.95)';
            
            setTimeout(() => {
                showElement.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                showElement.style.opacity = '1';
                showElement.style.transform = 'translateY(0) scale(1)';
            }, 50);
        }, 200);
    }
}

// Enhanced Smooth Scrolling with Faster Animation
class EnhancedSmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        const navLinks = document.querySelectorAll('.nav__link, .hero-cta, .btn--outline');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                let targetId = '';
                if (link.classList.contains('hero-cta')) {
                    targetId = '#booking';
                } else if (link.classList.contains('btn--outline')) {
                    targetId = '#services';
                } else {
                    targetId = link.getAttribute('href');
                }
                
                const target = document.querySelector(targetId);
                if (target) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight - 20;
                    
                    // Faster smooth scrolling
                    this.smoothScrollTo(targetPosition, 800);
                }
            });
        });
    }

    smoothScrollTo(target, duration) {
        const start = window.pageYOffset;
        const distance = target - start;
        let startTime = null;

        const easeInOutCubic = (t) => {
            return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
        };

        const animation = (currentTime) => {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);
            const ease = easeInOutCubic(progress);
            
            window.scrollTo(0, start + distance * ease);
            
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        };

        requestAnimationFrame(animation);
    }
}

// Enhanced Scroll Animations with Faster Triggers
class EnhancedScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.05,
            rootMargin: '0px 0px -20px 0px'
        };
        this.init();
    }

    init() {
        // Intersection observer for faster animations
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                    entry.target.classList.add('fade-in');
                }
            });
        }, this.observerOptions);

        // Observe elements with stagger animation
        const animatedElements = document.querySelectorAll('.service-card, .plan-card, .job-card, .portfolio-item, .contact-item, .testimonial-card, .faq-item');
        animatedElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(40px)';
            element.style.transitionDelay = `${index * 0.1}s`;
            this.observer.observe(element);
        });

        // Enhanced header scroll effect
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                this.handleHeaderScroll();
            }, 10);
        });
    }

    handleHeaderScroll() {
        const header = document.querySelector('.header');
        const scrollY = window.scrollY;
        
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Parallax effect for hero background
        const heroBackground = document.querySelector('.hero__background');
        if (heroBackground && scrollY < window.innerHeight) {
            heroBackground.style.transform = `translateY(${scrollY * 0.5}px)`;
        }
    }
}

// Enhanced Portfolio Filter with Faster Animations
class EnhancedPortfolioFilter {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.portfolioItems = document.querySelectorAll('.portfolio-item');
        this.init();
    }

    init() {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                this.filterPortfolio(filter);
                this.updateActiveButton(button);
            });
        });

        // Show all items initially with stagger animation
        this.portfolioItems.forEach((item, index) => {
            item.style.display = 'block';
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8) translateY(20px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                item.style.opacity = '1';
                item.style.transform = 'scale(1) translateY(0)';
            }, index * 100);
        });
    }

    filterPortfolio(filter) {
        this.portfolioItems.forEach((item, index) => {
            const category = item.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.transition = `all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${index * 0.05}s`;
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1) translateY(0)';
                }, 50);
            } else {
                item.style.transition = 'all 0.3s ease';
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8) translateY(20px)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    }

    updateActiveButton(activeButton) {
        this.filterButtons.forEach(button => {
            button.style.transition = 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            button.classList.remove('active');
        });
        activeButton.classList.add('active');
    }
}

// Enhanced FAQ Handler
class EnhancedFAQHandler {
    constructor() {
        this.faqItems = document.querySelectorAll('.faq-item');
        this.init();
    }

    init() {
        this.faqItems.forEach((item, index) => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            const toggle = item.querySelector('.faq-toggle');

            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all other items
                this.faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        otherAnswer.style.maxHeight = '0';
                    }
                });

                // Toggle current item
                if (isActive) {
                    item.classList.remove('active');
                    answer.style.maxHeight = '0';
                } else {
                    item.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                }
            });

            // Animate FAQ items on scroll
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
}

// Enhanced Form Handler with Better UX
class EnhancedFormHandler {
    constructor() {
        this.bookingForm = document.getElementById('bookingForm');
        this.contactForm = document.getElementById('contactForm');
        this.jobApplicationForm = document.getElementById('jobApplicationForm');
        this.init();
    }

    init() {
        // Set minimum date to today for all date inputs
        const dateInputs = document.querySelectorAll('input[type="date"]');
        const today = new Date().toISOString().split('T')[0];
        dateInputs.forEach(input => {
            input.setAttribute('min', today);
        });

        // Enhanced form validation
        const inputs = document.querySelectorAll('.form-control');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });

        // Form submissions
        if (this.bookingForm) {
            this.bookingForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleBookingSubmit(e);
            });
        }

        if (this.contactForm) {
            this.contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleContactSubmit(e);
            });
        }

        if (this.jobApplicationForm) {
            this.jobApplicationForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleJobApplicationSubmit(e);
            });
        }
    }

    validateField(input) {
        const value = input.value.trim();
        let isValid = true;
        let message = '';

        if (input.required && !value) {
            isValid = false;
            message = 'This field is required';
        } else if (input.type === 'email' && value && !this.isValidEmail(value)) {
            isValid = false;
            message = 'Please enter a valid email address';
        } else if (input.type === 'tel' && value && !this.isValidPhone(value)) {
            isValid = false;
            message = 'Please enter a valid phone number';
        }

        this.showFieldValidation(input, isValid, message);
        return isValid;
    }

    clearFieldError(input) {
        input.style.borderColor = 'var(--color-border)';
        this.removeFieldError(input);
    }

    showFieldValidation(input, isValid, message) {
        if (isValid) {
            input.style.borderColor = 'var(--color-success)';
            this.removeFieldError(input);
        } else {
            input.style.borderColor = 'var(--color-error)';
            this.showFieldError(input, message);
        }
    }

    showFieldError(input, message) {
        this.removeFieldError(input);
        const error = document.createElement('div');
        error.className = 'field-error';
        error.textContent = message;
        error.style.cssText = `
            color: var(--color-error);
            font-size: var(--font-size-xs);
            margin-top: var(--space-4);
            opacity: 0;
            transform: translateY(-10px);
            transition: all 0.3s ease;
        `;
        input.parentNode.appendChild(error);
        
        setTimeout(() => {
            error.style.opacity = '1';
            error.style.transform = 'translateY(0)';
        }, 50);
    }

    removeFieldError(input) {
        const existingError = input.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.style.opacity = '0';
            existingError.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                if (existingError.parentNode) {
                    existingError.parentNode.removeChild(existingError);
                }
            }, 300);
        }
    }

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    isValidPhone(phone) {
        return /^[\+]?[\d\s\-\(\)]{10,}$/.test(phone);
    }

    showLoadingState(button) {
        button.classList.add('loading');
        button.disabled = true;
    }

    hideLoadingState(button) {
        button.classList.remove('loading');
        button.disabled = false;
    }

    handleBookingSubmit(e) {
        const button = e.target.querySelector('button[type="submit"]');
        this.showLoadingState(button);

        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        // Validate all fields
        const inputs = e.target.querySelectorAll('.form-control[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        setTimeout(() => {
            this.hideLoadingState(button);
            
            if (!isValid) {
                this.showNotification('Please fix the errors in the form.', 'error');
                return;
            }
            
            const emergencyText = data.emergency ? ' (Emergency Request)' : '';
            this.showNotification(`Booking request submitted successfully${emergencyText}! We will contact you within 2 hours.`, 'success');
            e.target.reset();
            
            // Clear field validations
            inputs.forEach(input => this.clearFieldError(input));
        }, 2000);
    }

    handleContactSubmit(e) {
        const button = e.target.querySelector('button[type="submit"]');
        this.showLoadingState(button);

        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        const inputs = e.target.querySelectorAll('.form-control[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        setTimeout(() => {
            this.hideLoadingState(button);
            
            if (!isValid) {
                this.showNotification('Please fix the errors in the form.', 'error');
                return;
            }
            
            this.showNotification('Message sent successfully! We will get back to you within 2 hours.', 'success');
            e.target.reset();
            
            inputs.forEach(input => this.clearFieldError(input));
        }, 2000);
    }

    handleJobApplicationSubmit(e) {
        const button = e.target.querySelector('button[type="submit"]');
        this.showLoadingState(button);

        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        const inputs = e.target.querySelectorAll('.form-control[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        setTimeout(() => {
            this.hideLoadingState(button);
            
            if (!isValid) {
                this.showNotification('Please complete all required fields.', 'error');
                return;
            }
            
            this.showNotification('Application submitted successfully! We will review and contact you soon.', 'success');
            e.target.reset();
            
            // Close modal
            const modal = document.getElementById('jobModal');
            modal.classList.add('hidden');
            
            inputs.forEach(input => this.clearFieldError(input));
        }, 2000);
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notif => {
            notif.style.transform = 'translateX(400px)';
            setTimeout(() => notif.remove(), 300);
        });
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        
        let backgroundColor = 'var(--color-primary)';
        let icon = 'ℹ️';
        if (type === 'success') {
            backgroundColor = 'var(--color-success)';
            icon = '✅';
        }
        if (type === 'error') {
            backgroundColor = 'var(--color-error)';
            icon = '❌';
        }
        
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 12px;">
                <span style="font-size: 18px;">${icon}</span>
                <span>${message}</span>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 30px;
            right: 30px;
            padding: 16px 24px;
            background: ${backgroundColor};
            color: white;
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
            z-index: 3000;
            transform: translateX(400px);
            transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            max-width: 350px;
            font-size: 14px;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after delay
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 400);
        }, 5000);
    }
}

// Enhanced Modal Handler
class EnhancedModalHandler {
    constructor() {
        this.modal = document.getElementById('jobModal');
        this.closeButton = document.querySelector('.modal__close');
        this.overlay = document.querySelector('.modal__overlay');
        this.jobButtons = document.querySelectorAll('.job-card__btn');
        this.positionInput = document.querySelector('input[name="position"]');
        this.init();
    }

    init() {
        // Open modal when job buttons are clicked
        this.jobButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const jobCard = e.target.closest('.job-card');
                const jobTitle = jobCard.querySelector('.job-card__title').textContent;
                this.openModal(jobTitle);
            });
        });

        // Close modal events
        if (this.closeButton) {
            this.closeButton.addEventListener('click', () => {
                this.closeModal();
            });
        }

        if (this.overlay) {
            this.overlay.addEventListener('click', () => {
                this.closeModal();
            });
        }

        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal && !this.modal.classList.contains('hidden')) {
                this.closeModal();
            }
        });
    }

    openModal(jobTitle) {
        if (this.positionInput) {
            this.positionInput.value = jobTitle;
        }
        if (this.modal) {
            this.modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
            
            // Animate modal content
            const content = this.modal.querySelector('.modal__content');
            content.style.transform = 'scale(0.8) translateY(50px)';
            content.style.opacity = '0';
            
            setTimeout(() => {
                content.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                content.style.transform = 'scale(1) translateY(0)';
                content.style.opacity = '1';
            }, 50);
        }
    }

    closeModal() {
        if (this.modal) {
            const content = this.modal.querySelector('.modal__content');
            content.style.transition = 'all 0.3s ease';
            content.style.transform = 'scale(0.8) translateY(50px)';
            content.style.opacity = '0';
            
            setTimeout(() => {
                this.modal.classList.add('hidden');
                document.body.style.overflow = '';
            }, 300);
        }
    }
}

// Enhanced Chat Handler with Advanced Features
class EnhancedChatHandler {
    constructor() {
        this.chatButton = document.getElementById('chatButton');
        this.isOpen = false;
        this.init();
    }

    init() {
        if (this.chatButton) {
            this.chatButton.addEventListener('click', () => {
                if (!this.isOpen) {
                    this.openChatModal();
                }
            });
        }
    }

    openChatModal() {
        this.isOpen = true;
        
        // Create enhanced chat modal
        const chatModal = document.createElement('div');
        chatModal.className = 'chat-modal enhanced-chat-modal';
        chatModal.innerHTML = `
            <div class="chat-modal__overlay"></div>
            <div class="chat-modal__content">
                <div class="chat-modal__header">
                    <div class="chat-header-info">
                        <div class="chat-avatar">💬</div>
                        <div class="chat-details">
                            <h3>Live Support</h3>
                            <span class="chat-status">Online • Typically responds in minutes</span>
                        </div>
                    </div>
                    <button class="chat-modal__close">&times;</button>
                </div>
                <div class="chat-modal__messages">
                    <div class="chat-message chat-message--bot">
                        <div class="message-content">
                            <div class="message-avatar">🤖</div>
                            <div class="message-text">
                                Hello! Welcome to MaintroNik. How can we help you today?
                            </div>
                        </div>
                        <div class="message-time">${this.getCurrentTime()}</div>
                    </div>
                </div>
                <div class="chat-modal__suggestions">
                    <button class="suggestion-btn" data-message="I need emergency electrical service">⚡ Emergency Service</button>
                    <button class="suggestion-btn" data-message="I want a quote for plumbing work">🔧 Get Quote</button>
                    <button class="suggestion-btn" data-message="Tell me about your website services">💻 Website Services</button>
                </div>
                <div class="chat-modal__input">
                    <input type="text" placeholder="Type your message..." class="chat-input">
                    <button class="chat-send-btn">
                        <span class="send-icon">➤</span>
                    </button>
                </div>
            </div>
        `;

        // Enhanced styling
        chatModal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 3000;
            display: flex;
            align-items: flex-end;
            justify-content: flex-end;
            padding: 20px;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        const overlay = chatModal.querySelector('.chat-modal__overlay');
        overlay.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.4);
            backdrop-filter: blur(4px);
        `;

        const content = chatModal.querySelector('.chat-modal__content');
        content.style.cssText = `
            position: relative;
            background: var(--color-surface);
            border-radius: 16px;
            width: 380px;
            height: 500px;
            display: flex;
            flex-direction: column;
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
            transform: translateY(50px) scale(0.9);
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            border: 1px solid var(--color-border);
            overflow: hidden;
        `;

        document.body.appendChild(chatModal);

        // Animate in
        setTimeout(() => {
            chatModal.style.opacity = '1';
            content.style.transform = 'translateY(0) scale(1)';
        }, 50);

        this.setupChatFunctionality(chatModal);
    }

    setupChatFunctionality(chatModal) {
        const closeBtn = chatModal.querySelector('.chat-modal__close');
        const overlayBtn = chatModal.querySelector('.chat-modal__overlay');
        const input = chatModal.querySelector('.chat-input');
        const sendBtn = chatModal.querySelector('.chat-send-btn');
        const messagesContainer = chatModal.querySelector('.chat-modal__messages');
        const suggestionBtns = chatModal.querySelectorAll('.suggestion-btn');

        // Handle close
        [closeBtn, overlayBtn].forEach(btn => {
            btn.addEventListener('click', () => {
                this.closeChatModal(chatModal);
            });
        });

        // Handle suggestion buttons
        suggestionBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const message = btn.getAttribute('data-message');
                input.value = message;
                this.sendMessage(input, messagesContainer, chatModal);
            });
        });

        // Handle send message
        const sendMessage = () => {
            this.sendMessage(input, messagesContainer, chatModal);
        };

        sendBtn.addEventListener('click', sendMessage);
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });

        // Auto-focus input
        setTimeout(() => {
            input.focus();
        }, 500);
    }

    sendMessage(input, messagesContainer, chatModal) {
        const message = input.value.trim();
        if (message) {
            // Add user message
            const userMsg = this.createMessage(message, 'user');
            messagesContainer.appendChild(userMsg);

            // Hide suggestions after first message
            const suggestions = chatModal.querySelector('.chat-modal__suggestions');
            if (suggestions) {
                suggestions.style.opacity = '0';
                suggestions.style.transform = 'translateY(-10px)';
                setTimeout(() => {
                    suggestions.style.display = 'none';
                }, 300);
            }

            // Show typing indicator
            const typingIndicator = this.createTypingIndicator();
            messagesContainer.appendChild(typingIndicator);

            // Simulate bot response
            setTimeout(() => {
                messagesContainer.removeChild(typingIndicator);
                
                const botResponse = this.generateBotResponse(message);
                const botMsg = this.createMessage(botResponse, 'bot');
                messagesContainer.appendChild(botMsg);
                
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }, 1000 + Math.random() * 2000);

            input.value = '';
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }

    createMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message chat-message--${type}`;
        
        const isBot = type === 'bot';
        messageDiv.innerHTML = `
            <div class="message-content">
                ${isBot ? '<div class="message-avatar">🤖</div>' : ''}
                <div class="message-text">${text}</div>
                ${!isBot ? '<div class="message-avatar">👤</div>' : ''}
            </div>
            <div class="message-time">${this.getCurrentTime()}</div>
        `;

        // Animate message in
        messageDiv.style.opacity = '0';
        messageDiv.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            messageDiv.style.transition = 'all 0.3s ease';
            messageDiv.style.opacity = '1';
            messageDiv.style.transform = 'translateY(0)';
        }, 50);

        return messageDiv;
    }

    createTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'chat-message chat-message--bot typing-indicator';
        typingDiv.innerHTML = `
            <div class="message-content">
                <div class="message-avatar">🤖</div>
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;

        // Add typing animation CSS
        const style = document.createElement('style');
        style.textContent = `
            .typing-dots {
                display: flex;
                gap: 4px;
                padding: 12px 16px;
                background: var(--color-secondary);
                border-radius: 18px;
            }
            .typing-dots span {
                width: 6px;
                height: 6px;
                background: var(--color-text-secondary);
                border-radius: 50%;
                animation: typing 1.4s ease-in-out infinite;
            }
            .typing-dots span:nth-child(2) { animation-delay: 0.2s; }
            .typing-dots span:nth-child(3) { animation-delay: 0.4s; }
            @keyframes typing {
                0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
                30% { transform: translateY(-8px); opacity: 1; }
            }
        `;
        
        if (!document.querySelector('#typing-animation-style')) {
            style.id = 'typing-animation-style';
            document.head.appendChild(style);
        }

        return typingDiv;
    }

    generateBotResponse(message) {
        const responses = {
            emergency: [
                "I understand this is urgent! For emergency services, please call us immediately at +91 9036341109. Our emergency team is available 24/7 and can reach you within 2 hours.",
                "Emergency service activated! Please call +91 9036341109 right now. Our certified technicians are on standby for immediate dispatch."
            ],
            electrical: [
                "Our certified electricians handle everything from simple repairs to complex installations. We offer 2-year warranties and 24/7 emergency support. Would you like to schedule an inspection?",
                "Electrical services are our specialty! We're licensed, insured, and offer competitive pricing. Shall I connect you with our electrical team for a free quote?"
            ],
            plumbing: [
                "Our plumbing experts can handle any issue - leaks, clogs, installations, or repairs. We use quality materials and provide 1-year service guarantees. What specific plumbing help do you need?",
                "Plumbing problems? We've got you covered! Our team uses modern equipment and techniques. Emergency services available 24/7. What's the issue you're facing?"
            ],
            website: [
                "We create modern, responsive websites that drive business growth. Our packages start from ₹15,000 and include SEO optimization, mobile responsiveness, and 6-month support. Interested in learning more?",
                "Digital transformation is our expertise! We build websites that convert visitors to customers. Would you like to see our portfolio or discuss your specific requirements?"
            ],
            quote: [
                "I'd be happy to help you get a quote! Please call +91 9036341109 or fill out our booking form with your requirements. Our team will provide a detailed estimate within 2 hours.",
                "For accurate quotes, our experts need to understand your specific needs. You can book a free consultation through our website or call us directly at +91 9036341109."
            ],
            default: [
                "Thanks for reaching out! For immediate assistance, please call +91 9036341109. Our team is ready to help with all your maintenance and digital service needs.",
                "I'm here to help! You can book services through our website, call us at +91 9036341109, or tell me more about what you need assistance with.",
                "Great question! Our team specializes in maintenance and digital services. How can we help make your project successful?"
            ]
        };

        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent')) {
            return this.getRandomResponse(responses.emergency);
        } else if (lowerMessage.includes('electrical') || lowerMessage.includes('electric')) {
            return this.getRandomResponse(responses.electrical);
        } else if (lowerMessage.includes('plumbing') || lowerMessage.includes('plumber')) {
            return this.getRandomResponse(responses.plumbing);
        } else if (lowerMessage.includes('website') || lowerMessage.includes('digital')) {
            return this.getRandomResponse(responses.website);
        } else if (lowerMessage.includes('quote') || lowerMessage.includes('price') || lowerMessage.includes('cost')) {
            return this.getRandomResponse(responses.quote);
        } else {
            return this.getRandomResponse(responses.default);
        }
    }

    getRandomResponse(responses) {
        return responses[Math.floor(Math.random() * responses.length)];
    }

    getCurrentTime() {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    closeChatModal(chatModal) {
        const content = chatModal.querySelector('.chat-modal__content');
        content.style.transform = 'translateY(50px) scale(0.9)';
        chatModal.style.opacity = '0';
        
        setTimeout(() => {
            document.body.removeChild(chatModal);
            this.isOpen = false;
        }, 400);
    }
}

// Enhanced Service Card Handler
class EnhancedServiceCardHandler {
    constructor() {
        this.serviceCards = document.querySelectorAll('.service-card');
        this.init();
    }

    init() {
        this.serviceCards.forEach(card => {
            const button = card.querySelector('.service-card__btn');
            if (button) {
                button.addEventListener('click', (e) => {
                    e.preventDefault();
                    const serviceType = card.getAttribute('data-service');
                    this.scrollToBooking(serviceType);
                });
            }

            // Enhanced hover effects
            card.addEventListener('mouseenter', () => {
                card.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            });
        });

        // Enhanced plan card buttons
        const planButtons = document.querySelectorAll('.plan-card__btn');
        planButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const planCard = e.target.closest('.plan-card');
                const planName = planCard.querySelector('.plan-card__name').textContent;
                
                // Animate button
                button.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    button.style.transform = 'scale(1)';
                }, 150);
                
                const formHandler = new EnhancedFormHandler();
                formHandler.showNotification(`${planName} plan selected! Please contact us at +91 9036341109 to proceed with subscription.`, 'success');
            });
        });
    }

    scrollToBooking(serviceType = '') {
        const bookingSection = document.getElementById('booking');
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = bookingSection.offsetTop - headerHeight - 20;
        
        // Enhanced smooth scroll
        const smoothScroll = new EnhancedSmoothScroll();
        smoothScroll.smoothScrollTo(targetPosition, 800);

        // Pre-select service if provided
        if (serviceType) {
            setTimeout(() => {
                const serviceSelect = document.querySelector('.service-select');
                if (serviceSelect) {
                    serviceSelect.value = serviceType;
                    serviceSelect.style.borderColor = 'var(--color-primary)';
                    serviceSelect.focus();
                    
                    // Animate selection
                    serviceSelect.style.transform = 'scale(1.02)';
                    setTimeout(() => {
                        serviceSelect.style.transform = 'scale(1)';
                    }, 200);
                }
            }, 900);
        }
    }
}

// Performance Optimization Utilities
class PerformanceOptimizer {
    constructor() {
        this.init();
    }

    init() {
        // Debounce scroll events
        let scrollTimeout;
        const originalScrollHandler = window.addEventListener;
        
        // Throttle scroll events for better performance
        this.throttle = (func, limit) => {
            let inThrottle;
            return function() {
                const args = arguments;
                const context = this;
                if (!inThrottle) {
                    func.apply(context, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            }
        };

        // Optimize image loading
        this.lazyLoadImages();
        
        // Preload critical resources
        this.preloadCriticalResources();
    }

    lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    preloadCriticalResources() {
        const criticalResources = [
            'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap'
        ];

        criticalResources.forEach(resource => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = resource;
            link.as = 'style';
            document.head.appendChild(link);
        });
    }
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all enhanced components
    new AdvancedCursor();
    new EnhancedServiceToggle();
    new EnhancedSmoothScroll();
    new EnhancedScrollAnimations();
    new EnhancedPortfolioFilter();
    new EnhancedFAQHandler();
    new EnhancedFormHandler();
    new EnhancedModalHandler();
    new EnhancedChatHandler();
    new EnhancedServiceCardHandler();
    new PerformanceOptimizer();

    // Enhanced button interactions
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        // Add ripple effect
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        });
    });

    // Add ripple animation CSS
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
        
        .chat-modal__header {
            padding: 20px 24px;
            border-bottom: 1px solid var(--color-border);
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: linear-gradient(135deg, var(--color-primary), var(--color-teal-300));
            color: white;
        }
        
        .chat-header-info {
            display: flex;
            align-items: center;
            gap: 12px;
        }
        
        .chat-avatar {
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
        }
        
        .chat-details h3 {
            margin: 0;
            font-size: 16px;
            font-weight: 600;
        }
        
        .chat-status {
            font-size: 12px;
            opacity: 0.9;
        }
        
        .chat-modal__close {
            background: rgba(255, 255, 255, 0.2);
            border: none;
            color: white;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.3s ease;
        }
        
        .chat-modal__close:hover {
            background: rgba(255, 255, 255, 0.3);
        }
        
        .chat-modal__messages {
            flex: 1;
            padding: 20px;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 16px;
            background: var(--color-background);
        }
        
        .chat-message {
            display: flex;
            flex-direction: column;
            gap: 4px;
        }
        
        .message-content {
            display: flex;
            align-items: flex-end;
            gap: 8px;
        }
        
        .chat-message--user .message-content {
            flex-direction: row-reverse;
        }
        
        .message-avatar {
            width: 28px;
            height: 28px;
            background: var(--color-secondary);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
            flex-shrink: 0;
        }
        
        .chat-message--user .message-avatar {
            background: var(--color-primary);
            color: white;
        }
        
        .message-text {
            padding: 12px 16px;
            border-radius: 18px;
            max-width: 250px;
            font-size: 14px;
            line-height: 1.4;
        }
        
        .chat-message--bot .message-text {
            background: var(--color-secondary);
            color: var(--color-text);
        }
        
        .chat-message--user .message-text {
            background: var(--color-primary);
            color: white;
        }
        
        .message-time {
            font-size: 11px;
            color: var(--color-text-secondary);
            margin-left: 36px;
        }
        
        .chat-message--user .message-time {
            text-align: right;
            margin-left: 0;
            margin-right: 36px;
        }
        
        .chat-modal__suggestions {
            padding: 16px 20px 0;
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            transition: all 0.3s ease;
        }
        
        .suggestion-btn {
            padding: 8px 12px;
            background: var(--color-secondary);
            border: 1px solid var(--color-border);
            border-radius: 20px;
            font-size: 12px;
            cursor: pointer;
            transition: all 0.3s ease;
            color: var(--color-text);
        }
        
        .suggestion-btn:hover {
            background: var(--color-primary);
            color: white;
            border-color: var(--color-primary);
        }
        
        .chat-modal__input {
            padding: 16px 20px 20px;
            border-top: 1px solid var(--color-border);
            display: flex;
            gap: 12px;
            background: var(--color-surface);
        }
        
        .chat-input {
            flex: 1;
            padding: 12px 16px;
            border: 2px solid var(--color-border);
            border-radius: 25px;
            font-size: 14px;
            outline: none;
            transition: border-color 0.3s ease;
            background: var(--color-background);
            color: var(--color-text);
        }
        
        .chat-input:focus {
            border-color: var(--color-primary);
        }
        
        .chat-send-btn {
            width: 44px;
            height: 44px;
            background: var(--color-primary);
            border: none;
            border-radius: 50%;
            color: white;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            font-size: 16px;
        }
        
        .chat-send-btn:hover {
            background: var(--color-primary-hover);
            transform: scale(1.05);
        }
        
        .fade-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(rippleStyle);

    // Enhanced loading animations for hero elements
    const heroElements = document.querySelectorAll('.hero__badge, .hero__title .animate-text, .hero__description, .hero__stats, .hero__buttons');
    heroElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${index * 0.1}s`;
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100 + (index * 100));
    });

    // Enhanced navbar active state
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');

    const updateActiveNavLink = () => {
        let current = '';
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    };

    // Throttle the scroll event for performance
    let scrollThrottle;
    window.addEventListener('scroll', () => {
        if (scrollThrottle) clearTimeout(scrollThrottle);
        scrollThrottle = setTimeout(updateActiveNavLink, 10);
    });

    // Dynamic year in footer
    const currentYear = new Date().getFullYear();
    const footerBottom = document.querySelector('.footer__bottom .footer__copyright p');
    if (footerBottom) {
        footerBottom.textContent = `© ${currentYear} MaintroNik. All rights reserved.`;
    }

    // Performance monitoring
    console.log('🚀 MaintroNik website loaded successfully with enhanced features!');
    console.log('⚡ Fast animations enabled');
    console.log('🖱️ Advanced cursor active');
    console.log('📱 All interactive features ready');
});