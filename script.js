const links = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.page');

function showSection(id) {
  sections.forEach(section => {
    section.classList.remove('active');
    if (section.id === id) section.classList.add('active');
  });

  links.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + id) link.classList.add('active');
  });
}

links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    showSection(targetId);
    history.pushState(null, null, '#' + targetId);
  });
});

window.addEventListener('load', () => {
  const hash = window.location.hash.substring(1) || 'home';
  showSection(hash);
});
