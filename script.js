// Smooth Scroll for navigation links
const links = document.querySelectorAll('header nav ul li a');
for (const link of links) {
    link.addEventListener('click', function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
}

// Shop Now Button Scroll
const shopNowBtn = document.getElementById('shopNowBtn');
shopNowBtn.addEventListener('click', () => {
    const productsSection = document.getElementById('products');
    productsSection.scrollIntoView({ behavior: 'smooth' });
});

// Change header background on scroll
window.addEventListener('scroll', function(){
    const header = document.querySelector('header');
    if(window.scrollY > 50){
        header.style.backgroundColor = '#111';
    } else {
        header.style.backgroundColor = '#222';
    }
});

// Simple contact form validation
const form = document.querySelector('form[name="contactForm"]');
form.addEventListener('submit', function(e){
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if(name === "" || email === "" || message === ""){
        alert("Please fill all the fields before sending!");
        e.preventDefault();
    } else {
        alert("Thanks for contacting us! We will get back to you soon.");
        form.reset();
        e.preventDefault(); // إزالة هذا السطر إذا عندك backend جاهز
    }
});
