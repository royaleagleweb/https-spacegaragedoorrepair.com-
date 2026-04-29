// Mobile nav toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
}

// Contact form (front-end demo only — no backend)
const form = document.querySelector('#contactForm');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = form.querySelector('.form-msg');
        if (msg) {
            msg.classList.add('visible');
            msg.textContent = "Thanks! We received your request and will call you shortly.";
        }
        form.reset();
    });
}

// Animated counters
const stats = document.querySelectorAll('.hero-stat .num[data-target]');
if (stats.length) {
    const animate = (el) => {
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 60));
        const tick = () => {
            current += step;
            if (current >= target) {
                el.textContent = target.toLocaleString() + suffix;
                return;
            }
            el.textContent = current.toLocaleString() + suffix;
            requestAnimationFrame(tick);
        };
        tick();
    };

    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animate(entry.target);
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });

    stats.forEach(s => obs.observe(s));
}

// Year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
