document.addEventListener('DOMContentLoaded', function () {
  const buttons = document.querySelectorAll('.button');

  buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
      button.style.transform = 'scale(1.02)';
    });
    button.addEventListener('mouseleave', () => {
      button.style.transform = '';
    });
  });

  const projectLinks = document.querySelectorAll('.project-card__link');
  projectLinks.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      alert('Thanks for checking out the portfolio! More project details are coming soon.');
    });
  });
});
