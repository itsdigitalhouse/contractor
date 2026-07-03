function toggleMenu() {
    const nav = document.getElementById('nav-menu');
    nav.classList.toggle('active');
}

document.addEventListener("DOMContentLoaded", () => {
    // Nav, Logo, aur Hero elements ko select kiya
    const targets = document.querySelectorAll('.logo, .nav, .badge, h1, p, .hero-btns');
    
    // Sab ko pehle ready state mein rakha
    targets.forEach(el => el.classList.add('animate-ready'));
    
    // Short delay ke baad trigger kiya taake smooth effect aaye
    setTimeout(() => {
        targets.forEach(el => el.classList.add('animate-triggered'));
    }, 100);
});

/*FEATURE GRID */
// JS mein bas ek line add karni hai ya ye update karna hai
const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach(el => el.classList.add('animate-ready'));

setTimeout(() => {
    featureCards.forEach(el => el.classList.add('animate-triggered'));
}, 800); // Hero ke baad thoda delay

/*ABOUT */
document.addEventListener("DOMContentLoaded", () => {
    const images = document.querySelector('.about-images');
    const content = document.querySelector('.about-content');

    // 1. Initial State: Hidden
    images.classList.add('scroll-hidden');
    content.classList.add('scroll-hidden');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 2. Trigger State: Remove hidden, naturally animates to opacity 1 and x:0
                images.classList.remove('scroll-hidden');
                content.classList.remove('scroll-hidden');
            }
        });
    }, { threshold: 0.2 });

    observer.observe(document.querySelector('.about-section'));
});

/*COUNTER */
// Ye function logic handle karega
function startCounting() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        // Agar pehle se count ho chuka hai toh wapis na chale
        if (counter.classList.contains('counted')) return;

        const target = +counter.getAttribute('data-target');
        let count = 0;
        const speed = 50; // Speed yahan se adjust karo

        const update = () => {
            if (count < target) {
                count += Math.ceil(target / speed);
                counter.innerText = count;
                setTimeout(update, 20);
            } else {
                counter.innerText = target + "+";
                counter.classList.add('counted'); // Lock lag gaya taake baar baar na chale
            }
        };
        update();
    });
}

// Scroll par trigger karega
window.addEventListener('scroll', () => {
    const section = document.querySelector('.counter-section');
    if (!section) return;
    
    const sectionPos = section.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.3; // Screen ka 70% hissa

    if (sectionPos < screenPos) {
        startCounting();
    }
});

/*VIDEO */
const video = document.querySelector('.hero-video');
const container = document.querySelector('.video-container');

container.addEventListener('mouseenter', () => video.play());
container.addEventListener('mouseleave', () => {
    video.pause();
    video.currentTime = 0;
});

/*HAMBURGER*/
// Add this in your script file
const menuToggle = document.getElementById('mobile-menu');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});

/*TYPE WRITER */
document.addEventListener("DOMContentLoaded", function() {
    // Ab hum .m-feature-card ko target karenge
    document.querySelectorAll('.m-feature-card').forEach(card => {
        const p = card.querySelector('.m-typewriter'); // Nayi class .m-typewriter
        const fullText = card.getAttribute('data-text');
        let timer;

        card.addEventListener('mouseenter', () => {
            p.textContent = "";
            let i = 0;
            clearInterval(timer);
            timer = setInterval(() => {
                if (i < fullText.length) {
                    p.textContent += fullText.charAt(i);
                    i++;
                } else {
                    clearInterval(timer);
                }
            }, 30);
        });

        card.addEventListener('mouseleave', () => {
            clearInterval(timer);
            p.textContent = ""; // Mouse hatate hi text saaf
        });
    });
});






