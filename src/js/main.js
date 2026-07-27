/**
 * Controlador Principal (Main Application Entry Point)
 * Orquesta la inicialización del tema, el renderizado de datos y los listeners globales.
 */

import { initThemeToggle } from './themeToggle.js';
import { renderPortfolio } from './render.js';

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar Tema (Claro / Oscuro)
  initThemeToggle();

  // Renderizar contenido dinámico
  renderPortfolio();

  // Inicializar Menú Móvil
  initMobileMenu();
});

function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Cerrar menú al hacer clic en un enlace
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }
}
