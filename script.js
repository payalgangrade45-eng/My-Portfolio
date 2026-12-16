// Demo contact form. It shows a message but does not send an email.
// To receive messages, connect this form to a backend or email service.
function showMessage(event) {
  event.preventDefault();
  document.getElementById('formStatus').textContent =
    'Thank you! Your message form is working as a demo.';
  event.target.reset();
}

// Close the mobile navigation menu after selecting a section.
document.querySelectorAll('.navbar-nav .nav-link').forEach(function(link) {
  link.addEventListener('click', function() {
    const menu = document.querySelector('.navbar-collapse');
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
