// Intersection Observer for scroll animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Run animation once
        }
    });
}, observerOptions);

// Observe all elements with .fade-in class
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.fade-in').forEach((el) => {
        observer.observe(el);
    });
});

// Interactive Header Effects
document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('shadow-lg', 'bg-white');
            header.classList.remove('shadow-sm', 'bg-white/95');
        } else {
            header.classList.add('shadow-sm', 'bg-white/95');
            header.classList.remove('shadow-lg', 'bg-white');
        }
    });
});
