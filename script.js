document.addEventListener('DOMContentLoaded', () => {
    // --- Countdown Timer ---
    const countdownElement = document.getElementById('countdown');
    // Set target date to next New Year
    const currentYear = new Date().getFullYear();
    const nextYear = currentYear + 1;
    const newYearDate = new Date(`Jan 1, ${nextYear} 00:00:00`).getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = newYearDate - now;

        if (distance < 0) {
            countdownElement.innerHTML = "Happy New Year!";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        countdownElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();

    // --- Scroll Animations ---
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const scrollElements = document.querySelectorAll('.fade-in-scroll');
    scrollElements.forEach(el => observer.observe(el));

    // --- Hidden Message Reveal ---
    const surpriseBtn = document.getElementById('surprise-btn');
    const hiddenMessage = document.getElementById('hidden-message');

    if (surpriseBtn) {
        surpriseBtn.addEventListener('click', () => {
            hiddenMessage.style.display = 'block';
            // slight delay to allow display block to apply before opacity transition
            setTimeout(() => {
                hiddenMessage.classList.add('visible'); // we can also reuse the class or just add logic here
                hiddenMessage.style.opacity = '1';
            }, 50);
            surpriseBtn.style.display = 'none'; // Optional: hide button after click
        });
    }

    // --- Music Control (Direct Link) ---
    const musicBtn = document.getElementById('music-btn');

    if (musicBtn) {
        musicBtn.addEventListener('click', () => {
            // User requested to go to this specific YouTube Short link
            window.open('https://youtube.com/shorts/tnQQvetLEo4?si=V5i36HO1j8bwgpZ6', '_blank');
        });
    }

    // --- Floating Hearts Animation ---
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️'; // Request: Use simple heart char or SVG
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 2 + 3 + 's'; // 3-5s

        document.getElementById('hearts-container').appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }

    setInterval(createHeart, 300);

    // --- Stars Background (Simple static or twinkling) ---
    // For now, let's keep it simple with the hearts, but we can add stars if requested. 
    // The CSS gradient handles the "night sky" feel.
});
