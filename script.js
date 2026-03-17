// Sticky Header Navigation
const header = document.querySelector('.header');
const menuIcon = document.querySelector('.menu-icon i');
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    header.classList.toggle('sticky', window.scrollY > 100);
});

// Mobile Menu Toggle
menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');

window.addEventListener('scroll', () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                let targetLink = document.querySelector('header nav a[href*=' + id + ']');
                if(targetLink) targetLink.classList.add('active');
            });
        }
    });

    // Automatically close mobile menu when scrolling
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
});

// Dynamic Typing Effect
const textArray = ["Emerging Data Analyst", "Power BI Specialist", "Data Enthusiast"];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

const typingDelay = 100;
const erasingDelay = 60;
const newTextDelay = 2000;
const typingSpan = document.querySelector(".text-animation span");

function type() {
    if(!typingSpan) return;
    
    const currentText = textArray[textIndex];
    if (isDeleting) {
        typingSpan.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingSpan.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    typeSpeed = isDeleting ? erasingDelay : typingDelay;

    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = newTextDelay;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textArray.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

// Initialize typing effect after DOM Content Loads
document.addEventListener("DOMContentLoaded", function() {    
    if(textArray.length) setTimeout(type, newTextDelay + 250);
});
