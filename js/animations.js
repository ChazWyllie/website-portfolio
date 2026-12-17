// ================================================================
// ANIMATIONS.JS - Project card tilt and GSAP entrance animations
// ================================================================
// Section fade-ins ([data-animate]), the mobile menu, smooth anchor
// scrolling and the header style are handled by index.html and
// css/styles.css. This file only layers extra motion on top of them,
// and does nothing if a library failed to load or the visitor has
// asked their system for reduced motion.
//
// Everything is wrapped in an IIFE so its names cannot collide with
// the page's own scripts.

(function () {
    'use strict';

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    initTilt();
    if (!reduceMotion) initScrollAnimations();

    // ------------------------------------------------------------
    // 1. Project card tilt (mouse and trackpad only)
    // ------------------------------------------------------------
    function initTilt() {
        if (typeof VanillaTilt === 'undefined') return;

        document.querySelectorAll('[data-tilt]').forEach(card => {
            // vanilla-tilt may already have set the card up with its own
            // defaults (15 degree tilt, phone gyroscope on), so start clean.
            if (card.vanillaTilt) card.vanillaTilt.destroy();

            if (finePointer && !reduceMotion) {
                VanillaTilt.init(card, {
                    max: 8,
                    scale: 1.03,
                    speed: 400,
                    gyroscope: false
                });
            }
        });
    }

    // ------------------------------------------------------------
    // 2. Scroll-triggered entrances
    // ------------------------------------------------------------
    function initScrollAnimations() {
        if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
        gsap.registerPlugin(ScrollTrigger);

        // Only animate elements inside the sections, never a [data-animate]
        // section itself: its CSS reveal starts at opacity 0, and a GSAP
        // .from() on it would read that 0 as the end value and keep the
        // section invisible.
        reveal('.about-image-wrapper', '#about', { y: 30 });
        reveal('.about-text', '#about', { y: 30, delay: 0.15 });
        reveal('.course-item', '#courses', { y: 20, stagger: 0.04 });
        reveal('.project-card', '#projects', { y: 40, stagger: 0.1 });
        reveal('.experience-item', '#experience', { y: 30, stagger: 0.15 });
        reveal('.contact-card', '#contact', { y: 30, stagger: 0.1 });

        // Hero text drifts down slightly as the page scrolls past it.
        // Wide screens only: on phones the hero text sits too close to
        // the About section for the drift to stay clear of it.
        const heroContent = document.querySelector('.hero-content');
        if (heroContent && window.matchMedia('(min-width: 769px)').matches) {
            gsap.to(heroContent, {
                y: 60,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }
    }

    // Fade and lift elements in, once, when their section scrolls into view
    function reveal(selector, trigger, vars) {
        const targets = document.querySelectorAll(selector);
        if (!targets.length) return;

        gsap.from(targets, Object.assign({
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            // Hand the styles back to CSS (and the tilt effect) when done
            clearProps: 'opacity,transform',
            scrollTrigger: {
                trigger: trigger,
                start: 'top 75%',
                once: true
            }
        }, vars));
    }
})();
