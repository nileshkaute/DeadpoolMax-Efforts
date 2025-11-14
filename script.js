gsap.registerPlugin(ScrollTrigger);

// HERO ANIMATIONS
const heroTimeline = gsap.timeline({ defaults: { ease: 'power4.out' } });
heroTimeline
    .to('.hero-title', { opacity: 1, scale: 1, duration: 1.2, ease: 'elastic.out(1, 0.5)' })
    .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
    .to('.hero-tagline', { opacity: 1, duration: 0.6 }, '-=0.4')
    .to('.hero-scroll', { opacity: 1, duration: 0.6 }, '-=0.3')
    .to('.deadpool-hero-image', { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }, '-=0.5');

// Enhanced bullet hole animations
gsap.to('.bullet-hole', {
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
    },
    y: 100,
    stagger: 0.1
});

// ORIGIN SECTION
gsap.to('.origin-section .section-title', {
    scrollTrigger: { trigger: '.origin-section', start: 'top 70%' },
    opacity: 1, y: 0, duration: 0.8
});

gsap.to('.origin-section .marker-font', {
    scrollTrigger: { trigger: '.origin-section', start: 'top 70%' },
    opacity: 1, duration: 0.6, delay: 0.2
});

gsap.to('.origin-text', {
    scrollTrigger: { trigger: '.origin-section', start: 'top 60%' },
    opacity: 1, x: 0, duration: 1, ease: 'power3.out'
});

gsap.to('.origin-image', {
    scrollTrigger: { trigger: '.origin-section', start: 'top 60%' },
    opacity: 1, x: 0, duration: 1, ease: 'power3.out'
});

// POWERS SECTION
gsap.to('.powers-section .section-title', {
    scrollTrigger: { trigger: '.powers-section', start: 'top 70%' },
    opacity: 1, duration: 0.8
});

gsap.to('.powers-section .marker-font', {
    scrollTrigger: { trigger: '.powers-section', start: 'top 70%' },
    opacity: 1, duration: 0.6, delay: 0.2
});

gsap.to('.power-card', {
    scrollTrigger: { trigger: '.powers-section', start: 'top 60%' },
    opacity: 1, rotation: 0, duration: 0.8, stagger: 0.2, ease: 'back.out(1.7)'
});

gsap.to('.power-bubble', {
    scrollTrigger: { trigger: '.powers-section', start: 'top 40%' },
    opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.4)'
});

// GALLERY SECTION
gsap.to('.gallery-section .section-title', {
    scrollTrigger: { trigger: '.gallery-section', start: 'top 70%' },
    opacity: 1, duration: 0.8
});

gsap.to('.gallery-section .marker-font', {
    scrollTrigger: { trigger: '.gallery-section', start: 'top 70%' },
    opacity: 1, duration: 0.6, delay: 0.2
});

gsap.to('.gallery-item', {
    scrollTrigger: { trigger: '.gallery-section', start: 'top 60%' },
    opacity: 1, scale: 1, duration: 0.6, stagger: 0.15, ease: 'back.out(1.5)'
});

gsap.to('.gallery-caption', {
    scrollTrigger: { trigger: '.gallery-section', start: 'top 40%' },
    opacity: 1, duration: 0.8
});

// QUOTES SECTION WITH CHANGING TEXT
const quotes = [
    "MAXIMUM EFFORT!",
   
    "Whose balls did I have to fondle to get my own movie?",
    "You're about to be killed by a Zamboni!",
    "I'd love to see you try to break the fourth wall.",
    "Crime's the disease. I'm the cure. No wait, that's RoboCop."
];

let quoteIndex = 0;

gsap.to('.quotes-section .section-title', {
    scrollTrigger: { trigger: '.quotes-section', start: 'top 70%' },
    opacity: 1, duration: 0.8
});

gsap.to('.quotes-section .marker-font', {
    scrollTrigger: { trigger: '.quotes-section', start: 'top 70%' },
    opacity: 1, duration: 0.6, delay: 0.2
});

gsap.to('.quote-bubble', {
    scrollTrigger: { trigger: '.quotes-section', start: 'top 60%' },
    opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)'
});

gsap.to('.quote-note', {
    scrollTrigger: { trigger: '.quotes-section', start: 'top 50%' },
    opacity: 1, duration: 0.6
});

ScrollTrigger.create({
    trigger: '.quotes-section',
    start: 'top center',
    end: 'bottom center',
    scrub: true,
    onUpdate: (self) => {
        const newIndex = Math.floor(self.progress * quotes.length);
        if (newIndex !== quoteIndex && newIndex < quotes.length) {
            quoteIndex = newIndex;
            gsap.to('.changing-quote', {
                opacity: 0, scale: 0.8, duration: 0.2,
                onComplete: () => {
                    document.querySelector('.changing-quote').textContent = quotes[quoteIndex];
                    gsap.to('.changing-quote', { opacity: 1, scale: 1, duration: 0.3 });
                }
            });
        }
    }
});

// VILLAINS SECTION
gsap.to('.villains-section .section-title', {
    scrollTrigger: { trigger: '.villains-section', start: 'top 70%' },
    opacity: 1, duration: 0.8
});

gsap.to('.villains-section .marker-font', {
    scrollTrigger: { trigger: '.villains-section', start: 'top 70%' },
    opacity: 1, duration: 0.6, delay: 0.2
});

// Reveal cards
gsap.to('.villain-card', {
    scrollTrigger: { trigger: '.villains-section', start: 'top 60%' },
    opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out'
});


// HERO BUDDIES SECTION
gsap.to('.section-subtitle', {
    scrollTrigger: { trigger: '.section-subtitle', start: 'top 75%' },
    opacity: 1, y: 0, duration: 0.8
});

gsap.to('.hero-subtitle-text', {
    scrollTrigger: { trigger: '.section-subtitle', start: 'top 75%' },
    opacity: 1, duration: 0.6, delay: 0.2
});

gsap.to('.hero-card', {
    scrollTrigger: { trigger: '.section-subtitle', start: 'top 60%' },
    opacity: 1, rotation: 0, duration: 0.8, stagger: 0.2, ease: 'back.out(1.5)'
});

// FINAL SECTION
gsap.to('.final-title', {
    scrollTrigger: { trigger: '.final-section', start: 'top 60%' },
    opacity: 1, scale: 1, duration: 1, ease: 'elastic.out(1, 0.5)'
});

gsap.to('.final-subtitle', {
    scrollTrigger: { trigger: '.final-section', start: 'top 60%' },
    opacity: 1, y: 0, duration: 0.8, delay: 0.3
});

gsap.to('.final-tagline', {
    scrollTrigger: { trigger: '.final-section', start: 'top 60%' },
    opacity: 1, duration: 0.6, delay: 0.6
});

gsap.to('.final-buttons', {
    scrollTrigger: { trigger: '.final-section', start: 'top 50%' },
    opacity: 1, y: 0, duration: 0.8, delay: 0.4
});

gsap.to('.final-bubble', {
    scrollTrigger: { trigger: '.final-section', start: 'top 40%' },
    opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.4)'
});

// Enhanced parallax effects
gsap.to('.deadpool-hero-image', {
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
    },
    y: 100,
    ease: 'none'
});

// Interactive elements
document.querySelectorAll('.power-card, .hero-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, { scale: 1.05, duration: 0.3, ease: 'power2.out' });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card, { scale: 1, duration: 0.3, ease: 'power2.out' });
    });
});

// Random glitch effect on scroll
ScrollTrigger.create({
    trigger: 'body',
    start: 'top top',
    end: 'bottom bottom',
    onEnter: () => {
        document.querySelectorAll('.glitch').forEach(el => {
            gsap.to(el, {
                x: () => gsap.utils.random(-5, 5),
                y: () => gsap.utils.random(-5, 5),
                duration: 0.1,
                repeat: 1,
                yoyo: true
            });
        });
    }
});

// Blood drip animation enhancement
gsap.to('.blood-drip', {
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
    },
    y: 200,
    stagger: 0.2
});


// galary and traileer section


  // GALLERY SECTION ANIMATIONS
        gsap.to('.gallery-title', {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
                trigger: '.gallery-section',
                start: 'top 70%'
            }
        });

        gsap.to('.gallery-subtitle', {
            opacity: 1,
            duration: 0.8,
            delay: 0.3,
            scrollTrigger: {
                trigger: '.gallery-section',
                start: 'top 70%'
            }
        });

        // Masonry items scroll reveal with different directions
        gsap.utils.toArray('.reveal-left').forEach(item => {
            gsap.to(item, {
                opacity: 1,
                x: 0,
                rotation: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                    end: 'top 60%',
                    scrub: 1
                }
            });
        });

        gsap.utils.toArray('.reveal-right').forEach(item => {
            gsap.to(item, {
                opacity: 1,
                x: 0,
                rotation: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                    end: 'top 60%',
                    scrub: 1
                }
            });
        });

        gsap.utils.toArray('.reveal-up').forEach(item => {
            gsap.to(item, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1,
                ease: 'back.out(1.2)',
                scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                    end: 'top 60%',
                    scrub: 1
                }
            });
        });

        gsap.to('.gallery-note', {
            opacity: 1,
            duration: 0.8,
            scrollTrigger: {
                trigger: '.gallery-note',
                start: 'top 85%'
            }
        });

        // TRAILERS SECTION
        gsap.to('.trailer-title', {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
                trigger: '.trailers-section',
                start: 'top 70%'
            }
        });

        gsap.to('.trailer-subtitle', {
            opacity: 1,
            duration: 0.8,
            delay: 0.3,
            scrollTrigger: {
                trigger: '.trailers-section',
                start: 'top 70%'
            }
        });

        // Trailer cards reveal
        gsap.utils.toArray('.trailer-card').forEach((card, index) => {
            gsap.to(card, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    end: 'top 60%',
                    scrub: 1
                }
            });
        });

        gsap.to('.trailer-note', {
            opacity: 1,
            duration: 0.8,
            scrollTrigger: {
                trigger: '.trailer-note',
                start: 'top 85%'
            }
        });

        // VIDEO MODAL FUNCTIONALITY
        const modal = document.getElementById('videoModal');
        const closeBtn = document.getElementById('closeModal');
        const player = document.getElementById('youtubePlayer');
        const trailerCards = document.querySelectorAll('.trailer-card');

        trailerCards.forEach(card => {
            card.addEventListener('click', function() {
                const videoId = this.getAttribute('data-video');
                player.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });

        function closeModal() {
            modal.classList.remove('active');
            player.src = '';
            document.body.style.overflow = 'auto';
        }

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal();
            }
        });