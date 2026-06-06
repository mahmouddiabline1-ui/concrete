// Intersection Observer for Fade-in Animations
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // Adjusted for earlier trigger on long pages
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.reveal-on-scroll');
    hiddenElements.forEach(el => observer.observe(el));
});

// Navbar Transition on Scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('py-4', 'bg-rich-black/95');
        navbar.classList.remove('py-6', 'bg-rich-black/0');
    } else {
        navbar.classList.add('py-6', 'bg-rich-black/0');
        navbar.classList.remove('py-4', 'bg-rich-black/95');
    }
});

// Slider Logic
let currentSlide = 0;
const track = document.getElementById('sliderTrack');

function moveSlider(direction) {
    // Calculate limits dynamically
    const maxSlides = window.innerWidth > 768 ? 2 : 3;

    currentSlide += direction;

    if (currentSlide < 0) currentSlide = 0;
    if (currentSlide > maxSlides) currentSlide = maxSlides;

    // In RTL, items stack from Right.
    // Moving "Next" (direction 1) means we want to see items to the Left.
    // This requires moving the track to the Right (positive X).

    const slideWidth = window.innerWidth > 768 ? 45 : 85; // matches CSS min-w %
    const translateVal = currentSlide * (slideWidth + 2); // +2 approximates gap

    track.style.transform = `translateX(${translateVal}%)`;
}
