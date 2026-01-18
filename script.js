// Vitiligo Empowerment Script
// Tone: warm, inclusive, bold, uplifting

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Uplifting message on load
window.addEventListener('load', function() {
    console.log("Welcome to Vitiligo Empowerment! You're beautiful just as you are.");
});