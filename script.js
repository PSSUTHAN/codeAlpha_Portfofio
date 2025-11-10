document.addEventListener('DOMContentLoaded', function() {
            
            // --- Mobile Menu Toggle ---
            const menuBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            
            menuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
            
            // Close mobile menu when a link is clicked
            mobileMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                });
            });
            
            // --- Smooth Scrolling ---
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    const targetElement = document.querySelector(targetId);
                    
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
            
            // --- Active Nav Link Highlighting on Scroll ---
            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('nav a.nav-link');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const id = entry.target.id;
                        
                        navLinks.forEach(link => {
                            link.classList.remove('nav-link-active');
                            if (link.href.includes(`#${id}`)) {
                                link.classList.add('nav-link-active');
                            }
                        });
                        
                        // Special case for home (top of page)
                        if (id === 'home') {
                            navLinks.forEach(link => link.classList.remove('nav-link-active'));
                        }
                    }
                });
            }, { 
                rootMargin: '-50% 0px -50% 0px' // Trigger when section is in the middle 50% of viewport
            });

            sections.forEach(section => {
                observer.observe(section);
            });
            
            // --- Contact Form Simulation ---
            const contactForm = document.getElementById('contact-form');
            const formStatus = document.getElementById('form-status');

            if (contactForm) {
                contactForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const submitBtn = contactForm.querySelector('button[type="submit"]');
                    
                    submitBtn.disabled = true;
                    submitBtn.textContent = 'Sending...';
                    formStatus.classList.add('hidden');

                    // Simulate a network request
                    setTimeout(() => {
                        submitBtn.disabled = false;
                        submitBtn.textContent = 'Send Message';
                        
                        formStatus.textContent = 'Thank you! Your message has been sent.';
                        formStatus.classList.remove('hidden', 'text-red-600');
                        formStatus.classList.add('text-green-600', 'p-3', 'rounded-md', 'bg-green-100');
                        
                        contactForm.reset();
                    }, 2000);
                });
            }
        });