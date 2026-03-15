window.addEventListener('scroll', function() {
  const navbar = document.getElementById('navbar');
  
  // If the scroll is more than 50px from the top
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});