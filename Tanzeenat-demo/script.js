
// TANZEENAT - HOMEPAGE JAVASCRIPT

// Mobile Navigation
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');

        const isOpen = nav.classList.contains('active');

        menuToggle.textContent = isOpen ? '✕' : '☰';
        menuToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu after clicking a navigation link
    nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            menuToggle.textContent = '☰';
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

console.log('Tanzeenat Homepage Loaded Successfully!');
function showDemoMessage() {
    alert("Thank you for your interest in Tanzeenat Boutique! WhatsApp ordering will be activated soon.");
}
function subscribeDemo(event) {
    event.preventDefault();

    const email = document.getElementById("newsletter-email").value;

    alert("Thank you for your interest in Tanzeenat Boutique! Newsletter subscription is a demo feature. Email: " + email);

    event.target.reset();
}