// Fade-in animation when scrolling
const fadeElements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
});

fadeElements.forEach(el => observer.observe(el));

// Simple join form message
document.querySelector('.join-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert("Thank you for joining Urban Roots! 🌿 We'll reach out soon.");
});