/**
 * Controlador de Tema (Theme Switcher)
 * Gestiona el cambio entre modo claro (default) y modo oscuro,
 * persistiendo la preferencia en localStorage.
 */

export function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  
  // Establecer modo claro por defecto si no existe en localStorage
  const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
    });
  }
}
