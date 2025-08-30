// Mobile Menu Toggle

const navMenu = document.querySelector('header nav ul');

const navToggle = document.createElement('div');

navToggle.innerHTML = '&#9776;';

navToggle.style.cursor = 'pointer';

navToggle.style.color = '#fff';

document.querySelector('header nav').prepend(navToggle);

navToggle.addEventListener('click', () => {

  navMenu.classList.toggle('active');

});

// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener('click', function (e) {

    e.preventDefault();

    document.querySelector(this.getAttribute('href')).scrollIntoView({

      behavior: 'smooth'

    });

  });

});