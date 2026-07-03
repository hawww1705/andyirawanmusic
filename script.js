/* ==========================================================================
   ANDY IRAWAN MUSIC - INTERACTIVE SCRIPT
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
    initLoadingScreen();
    initCustomCursor();
    initStickyHeader();
    initScrollProgress();
    initScrollToTop();
    initHeroParticles();
    initScrollReveal();
    initInteractiveExperience();
    initPortfolio();
    initVideoCarousel();
    initStatsCounter();
    initTimelineProgress();
    initTestimonials();
    initContactForm();
    initWhatsAppConcierge();
    initConstellationFooter();
});

/* 1. Loading Screen */
function initLoadingScreen() {
    const loader = document.getElementById('loading-screen');
    window.addEventListener('load', () => {
        setTimeout(() => {
            if (loader) {
                loader.style.opacity = '0';
                setTimeout(() => {
                    loader.style.visibility = 'hidden';
                }, 800);
            }
        }, 1200); // Luxury delay
    });
}

/* 2. Custom Cursor */
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.custom-cursor-follower');

    if (!cursor || !follower) return;

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    // Smooth lag animation for follower
    function animateFollower() {
        let dx = mouseX - followerX;
        let dy = mouseY - followerY;
        
        followerX += dx * 0.15;
        followerY += dy * 0.15;
        
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
        
        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Hover elements
    const hoverables = document.querySelectorAll('a, button, .filter-btn, .portfolio-item, .video-card, .interactive-card, .testi-dot, input, textarea');
    hoverables.forEach(item => {
        item.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            follower.classList.add('hover');
        });
        item.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            follower.classList.remove('hover');
        });
    });
}

/* 3. Sticky Navigation Header */
function initStickyHeader() {
    const header = document.querySelector('header');
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('header nav');
    const navLinks = document.querySelectorAll('header nav ul li a');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });

    // Mobile Hamburger
    if (navToggle && nav) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            nav.classList.toggle('active');
        });

        // Close nav on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                nav.classList.remove('active');
            });
        });
    }
}

/* 4. Scroll Progress Indicator */
function initScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');
    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (progressBar) {
            progressBar.style.width = scrolled + '%';
        }
    });
}

/* 5. Scroll to Top */
function initScrollToTop() {
    const btn = document.querySelector('.scroll-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    if (btn) {
        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

/* 6. Hero Floating Gold Particles */
function initHeroParticles() {
    const canvas = document.getElementById('hero-particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;
    
    window.addEventListener('resize', () => {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
    });

    const particles = [];
    const maxParticles = 65;

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * width;
            this.y = height + Math.random() * 50;
            this.size = Math.random() * 2 + 0.8;
            this.speedY = -(Math.random() * 0.7 + 0.3);
            this.speedX = Math.random() * 0.4 - 0.2;
            this.alpha = Math.random() * 0.5 + 0.3;
            this.fadeSpeed = Math.random() * 0.005 + 0.002;
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            
            // Subtle sway
            this.speedX += Math.sin(this.y * 0.01) * 0.01;

            this.alpha -= this.fadeSpeed;
            if (this.alpha <= 0 || this.y < 0) {
                this.reset();
            }
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(212, 175, 55, ${this.alpha})`;
            // Gold glow
            ctx.shadowBlur = 5;
            ctx.shadowColor = '#D4AF37';
            ctx.fill();
            ctx.shadowBlur = 0; // Reset
        }
    }

    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
        // Scatter initial Y positions
        particles[i].y = Math.random() * height;
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();

    // Parallax background scroll effect
    const bgImg = document.querySelector('.hero-bg-image');
    window.addEventListener('scroll', () => {
        if (bgImg) {
            let offset = window.pageYOffset;
            bgImg.style.transform = `scale(1.05) translateY(${offset * 0.15}px)`;
        }
    });
}

/* 7. Scroll Reveal Animation */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    function checkReveal() {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        
        reveals.forEach(element => {
            const revealTop = element.getBoundingClientRect().top;
            
            if (revealTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', checkReveal);
    checkReveal(); // Trigger once on load
}

/* 8. Interactive Performance Experience & Soundwave */
function initInteractiveExperience() {
    const section = document.querySelector('.interactive-experience');
    const cards = document.querySelectorAll('.interactive-card');
    const spotlight = document.querySelector('.interactive-spotlight');
    const canvas = document.getElementById('soundwave-canvas');

    if (!section || !canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = section.offsetWidth;
    let height = canvas.height = 150;
    
    window.addEventListener('resize', () => {
        width = canvas.width = section.offsetWidth;
        height = canvas.height = 150;
    });

    let waveActive = false;
    let activeType = 'default'; // 'orchestra' or 'bigband'
    let waveOffset = 0;

    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            waveActive = true;
            activeType = card.dataset.type;
            
            // Elegant background shift
            if (activeType === 'orchestra') {
                section.style.backgroundColor = '#050505';
                if (spotlight) {
                    spotlight.style.background = 'radial-gradient(circle, rgba(212, 175, 55, 0.18) 0%, rgba(0,0,0,0) 70%)';
                    spotlight.style.transform = 'translate(-70%, -50%) scale(1.1)';
                }
            } else if (activeType === 'bigband') {
                section.style.backgroundColor = '#0b0404'; // Warm jazz shade
                if (spotlight) {
                    spotlight.style.background = 'radial-gradient(circle, rgba(229, 192, 76, 0.16) 0%, rgba(0,0,0,0) 70%)';
                    spotlight.style.transform = 'translate(-30%, -50%) scale(1.1)';
                }
            }
        });

        card.addEventListener('mouseleave', () => {
            waveActive = false;
            activeType = 'default';
            section.style.backgroundColor = 'var(--secondary-color)';
            if (spotlight) {
                spotlight.style.background = 'radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, rgba(0,0,0,0) 70%)';
                spotlight.style.transform = 'translate(-50%, -50%)';
            }
        });
    });

    // Render Soundwave
    function drawSoundwave() {
        ctx.clearRect(0, 0, width, height);

        if (waveActive) {
            ctx.beginPath();
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = activeType === 'orchestra' ? 'rgba(212, 175, 55, 0.6)' : 'rgba(200, 200, 200, 0.6)';
            
            let lines = activeType === 'orchestra' ? 3 : 2;
            
            for (let l = 0; l < lines; l++) {
                ctx.beginPath();
                ctx.strokeStyle = l === 0 ? 'rgba(212, 175, 55, 0.6)' : `rgba(212, 175, 55, ${0.4 - l * 0.15})`;
                if (activeType === 'bigband') {
                    ctx.strokeStyle = l === 0 ? 'rgba(200, 200, 200, 0.6)' : `rgba(200, 200, 200, ${0.3 - l * 0.1})`;
                }
                
                for (let x = 0; x < width; x += 10) {
                    // Compose multiple sine waves for realistic sound profile
                    let baseFreq = activeType === 'orchestra' ? 0.005 : 0.01;
                    let y = height / 2;
                    
                    let amp = activeType === 'orchestra' 
                        ? (Math.sin(x * 0.002 + waveOffset) * 20 + Math.cos(x * 0.008 - waveOffset) * 10) 
                        : (Math.sin(x * 0.005 + waveOffset * 1.5) * 15 + Math.sin(x * 0.02) * 5);
                    
                    // Fade out at borders
                    let borderFade = Math.sin((x / width) * Math.PI);
                    y += amp * borderFade * (1 + l * 0.3);
                    
                    if (x === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();
            }
            waveOffset += 0.05;
        } else {
            // Flat elegant line fading out
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(212, 175, 55, 0.1)';
            ctx.lineWidth = 1;
            ctx.moveTo(0, height / 2);
            ctx.lineTo(width, height / 2);
            ctx.stroke();
        }

        requestAnimationFrame(drawSoundwave);
    }
    drawSoundwave();
}

/* 9. Portfolio Filter & Lightbox */
function initPortfolio() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.portfolio-item');
    const lightbox = document.querySelector('.lightbox');
    const lightboxImg = lightbox ? lightbox.querySelector('.lightbox-img') : null;
    const lightboxTitle = lightbox ? lightbox.querySelector('.lightbox-title') : null;
    const lightboxCat = lightbox ? lightbox.querySelector('.lightbox-cat') : null;
    const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

    if (!items.length) return;

    // Filter Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.dataset.filter;

            items.forEach(item => {
                if (filterValue === 'all' || item.dataset.category === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Lightbox Logic
    items.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('.portfolio-image');
            const title = item.querySelector('.portfolio-hover-title').textContent;
            const categoryText = item.querySelector('.portfolio-hover-category').textContent;

            if (lightbox && lightboxImg) {
                lightboxImg.src = img.src;
                lightboxTitle.textContent = title;
                lightboxCat.textContent = categoryText;
                lightbox.classList.add('active');
            }
        });
    });

    if (lightboxClose && lightbox) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
        });
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
            }
        });
    }
}

/* 10. YouTube Video Carousel & Modal */
function initVideoCarousel() {
    const carousel = document.querySelector('.video-carousel');
    const nextBtn = document.querySelector('.carousel-nav.next');
    const prevBtn = document.querySelector('.carousel-nav.prev');
    const videoCards = document.querySelectorAll('.video-card');
    const videoModal = document.querySelector('.video-modal');
    const videoIframe = document.querySelector('.video-iframe');
    const videoClose = document.querySelector('.video-modal-close');

    if (!carousel) return;

    let autoScrollInterval;

    // Navigation buttons
    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            clearInterval(autoScrollInterval);
            carousel.scrollLeft += carousel.offsetWidth * 0.75;
            startAutoScroll();
        });

        prevBtn.addEventListener('click', () => {
            clearInterval(autoScrollInterval);
            carousel.scrollLeft -= carousel.offsetWidth * 0.75;
            startAutoScroll();
        });
    }

    // Auto Play Slider
    function startAutoScroll() {
        autoScrollInterval = setInterval(() => {
            // Check if scroll is at the end
            if (carousel.scrollLeft + carousel.offsetWidth >= carousel.scrollHeight) {
                carousel.scrollLeft = 0;
            } else {
                carousel.scrollLeft += 2; // Slow elegant slide
            }
        }, 30);
    }
    // Start autoscroll if user screen matches desktop/tablet
    if (window.innerWidth > 768) {
        // Simple pixel-based autoscroll is fine, but to make it feel natural:
        // We do step scrolling:
        clearInterval(autoScrollInterval);
        autoScrollInterval = setInterval(() => {
            const cardWidth = carousel.querySelector('.video-card').offsetWidth + 30;
            if (carousel.scrollLeft + carousel.offsetWidth >= carousel.scrollWidth - 10) {
                carousel.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                carousel.scrollBy({ left: cardWidth, behavior: 'smooth' });
            }
        }, 4000);
    }

    // Pause on hover
    carousel.addEventListener('mouseenter', () => clearInterval(autoScrollInterval));
    carousel.addEventListener('mouseleave', () => {
        if (window.innerWidth > 768) {
            autoScrollInterval = setInterval(() => {
                const cardWidth = carousel.querySelector('.video-card').offsetWidth + 30;
                if (carousel.scrollLeft + carousel.offsetWidth >= carousel.scrollWidth - 10) {
                    carousel.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    carousel.scrollBy({ left: cardWidth, behavior: 'smooth' });
                }
            }, 4000);
        }
    });

    // YouTube Modal Video Open
    videoCards.forEach(card => {
        card.addEventListener('click', () => {
            const youtubeId = card.dataset.youtubeId;
            if (videoModal && videoIframe) {
                videoIframe.src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1`;
                videoModal.classList.add('active');
            }
        });
    });

    if (videoClose && videoModal) {
        videoClose.addEventListener('click', () => {
            videoModal.classList.remove('active');
            if (videoIframe) videoIframe.src = '';
        });
        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                videoModal.classList.remove('active');
                if (videoIframe) videoIframe.src = '';
            }
        });
    }
}

/* 11. Statistics Counter */
function initStatsCounter() {
    const statsSection = document.querySelector('.why-choose');
    const counters = document.querySelectorAll('.stat-number');

    if (!statsSection || !counters.length) return;

    let activated = false;

    const observer = new IntersectionObserver((entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !activated) {
            counters.forEach(counter => {
                const target = +counter.dataset.target;
                const speed = 200; // Alter speed here
                
                const updateCount = () => {
                    const value = +counter.innerText.replace('+', '');
                    const increment = target / speed;
                    
                    if (value < target) {
                        counter.innerText = Math.ceil(value + increment) + '+';
                        setTimeout(updateCount, 15);
                    } else {
                        counter.innerText = target + '+';
                    }
                };
                updateCount();
            });
            activated = true;
        }
    }, { threshold: 0.3 });

    observer.observe(statsSection);
}

/* 12. Experience Timeline Progress */
function initTimelineProgress() {
    const timeline = document.querySelector('.timeline-container');
    const items = document.querySelectorAll('.timeline-item');
    const fillLine = document.querySelector('.timeline-progress');

    if (!timeline || !items.length) return;

    window.addEventListener('scroll', () => {
        const rect = timeline.getBoundingClientRect();
        const viewHeight = window.innerHeight;
        
        // Calculate progress percentage through the timeline container
        let progress = (viewHeight - rect.top) / (rect.height + viewHeight * 0.4);
        progress = Math.min(Math.max(progress, 0), 1);
        
        if (fillLine) {
            fillLine.style.height = (progress * 100) + '%';
        }

        // Highlight items as they cross 65% height of the viewport
        items.forEach(item => {
            const itemRect = item.getBoundingClientRect();
            if (itemRect.top < viewHeight * 0.65) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    });
}

/* 13. Testimonials Slider */
function initTestimonials() {
    const slides = document.querySelectorAll('.testi-card');
    const dots = document.querySelectorAll('.testi-dot');
    
    if (!slides.length) return;

    let currentSlide = 0;
    let autoSlideInterval;

    function goToSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));

        currentSlide = index;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
            resetAutoSlide();
        });
    });

    function nextSlide() {
        let index = (currentSlide + 1) % slides.length;
        goToSlide(index);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    startAutoSlide();
}

/* 14. Contact Form */
function initContactForm() {
    const form = document.querySelector('.contact-form-container');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = form.querySelector('#name').value;
        const date = form.querySelector('#date').value;
        const type = form.querySelector('#type').value;
        const venue = form.querySelector('#venue').value;
        const message = form.querySelector('#message').value;

        // Custom validation check
        if (!name || !date || !type || !venue) {
            alert('Please fill out all required fields.');
            return;
        }

        // Create luxury WhatsApp text
        const text = `Hello Andy Irawan Music, I would like to book a luxury musical performance.
Here are the details:
- Name: ${name}
- Event Date: ${date}
- Event Type: ${type}
- Venue: ${venue}
- Message: ${message}`;

        const waUrl = `https://wa.me/628161931932?text=${encodeURIComponent(text)}`;
        
        // Open WA in a new window/tab
        window.open(waUrl, '_blank');
        form.reset();
    });
}

/* 15. Floating WhatsApp Concierge */
function initWhatsAppConcierge() {
    const concierge = document.querySelector('.wa-concierge');
    const waBtn = document.querySelector('.wa-btn');
    const waWindow = document.querySelector('.wa-window');
    const closeBtn = document.querySelector('.wa-window-close');

    if (!concierge) return;

    // Show concierge after 5 seconds
    setTimeout(() => {
        concierge.classList.add('visible');
    }, 5000);

    if (waBtn && waWindow) {
        waBtn.addEventListener('click', () => {
            waWindow.classList.toggle('active');
        });
    }

    if (closeBtn && waWindow) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            waWindow.classList.remove('active');
        });
    }
}

/* 16. BenchCode Dev constellation & Easter Egg */
function initConstellationFooter() {
    const canvas = document.getElementById('constellation-canvas');
    const signature = document.querySelector('.developer-signature');
    const tooltip = document.querySelector('.dev-tooltip');

    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
    });

    const stars = [];
    const maxStars = 45;
    const connectionDist = 100;

    class Star {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 1.5 + 0.5;
            this.speedX = Math.random() * 0.2 - 0.1;
            this.speedY = Math.random() * 0.2 - 0.1;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Loop screen edges
            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(212, 175, 55, 0.4)';
            ctx.fill();
        }
    }

    for (let i = 0; i < maxStars; i++) {
        stars.push(new Star());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Update and draw stars
        stars.forEach(star => {
            star.update();
            star.draw();
        });

        // Draw connections
        for (let i = 0; i < stars.length; i++) {
            for (let j = i + 1; j < stars.length; j++) {
                let dx = stars[i].x - stars[j].x;
                let dy = stars[i].y - stars[j].y;
                let dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < connectionDist) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(212, 175, 55, ${0.05 * (1 - dist / connectionDist)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(stars[i].x, stars[i].y);
                    ctx.lineTo(stars[j].x, stars[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();

    // Easter Egg hover logic (3 seconds)
    let hoverTimer;
    if (signature && tooltip) {
        signature.addEventListener('mouseenter', () => {
            hoverTimer = setTimeout(() => {
                tooltip.classList.add('active');
            }, 3000); // 3 seconds hover
        });

        signature.addEventListener('mouseleave', () => {
            clearTimeout(hoverTimer);
            tooltip.classList.remove('active');
        });
    }
}
