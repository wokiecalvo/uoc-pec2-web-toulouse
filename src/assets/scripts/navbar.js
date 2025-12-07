export function setupNavbarDropdown() {
  const burgerToggle = document.getElementById('navbarToggle');
  const menu = document.getElementById('navbarMenu');

  if (burgerToggle && menu) {
    burgerToggle.addEventListener('click', () => {
      menu.classList.toggle('is-collapsed');
    });
  }
}
