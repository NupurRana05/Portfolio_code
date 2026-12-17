// Mobile menu
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));

// Project filters
const buttons = document.querySelectorAll('[data-filter]');
buttons.forEach((button) => button.addEventListener('click', () => {
  const type = button.dataset.filter;
  buttons.forEach((b) => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('.card').forEach((card) => {
    card.hidden = type !== 'all' && card.dataset.cat !== type;
  });
}));
