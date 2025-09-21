// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});

// Dropdown toggle on mobile
const dropdown = document.querySelector('.dropdown');
dropdown.addEventListener('click', () => {
  dropdown.classList.toggle('show');
});
