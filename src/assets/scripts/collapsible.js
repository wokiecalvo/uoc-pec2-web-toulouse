document.addEventListener('DOMContentLoaded', () => {
  // Selecciona todos los colapsibles
  const collapsibles = document.querySelectorAll('.collapsible-container');

  collapsibles.forEach((item) => {
    const toggle = item.querySelector('[data-toggle]');
    if (!toggle) return;

    toggle.addEventListener('click', () => {
      // Alterna la clase activa del colapsable actual
      item.classList.toggle('active');

      // Cierra los demás (opcional)
      collapsibles.forEach((other) => {
        if (other !== item) other.classList.remove('active');
      });
    });
  });
});