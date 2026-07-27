/**
 * Capa de Presentación / Renderizado (Render Layer)
 * Genera e inyecta la estructura HTML dinámicamente desde los datos.
 */

import { PORTFOLIO_DATA } from './data.js';

export function renderPortfolio() {
  renderHero();
  renderAbout();
  renderSkills();
  renderTimeline();
  renderProjects();
  renderPDFSection();
  renderCertificatesSection();
  renderSocialLinks();
}

function renderHero() {
  const container = document.getElementById('hero-container');
  if (!container) return;

  const { name, title, phrase } = PORTFOLIO_DATA.personalInfo;
  container.innerHTML = `
    <span class="hero-badge">Portafolio Profesional</span>
    <h1 class="hero-title"><span class="highlight">${name}</span></h1>
    <p class="hero-phrase">"${phrase}"</p>
    <div class="hero-actions">
      <a href="#proyectos" class="btn btn-primary">
        Ver Proyectos Realizados
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
      <a href="#curriculum" class="btn btn-outline">
        Ver Curriculum (PDF)
      </a>
    </div>
  `;
}

function renderAbout() {
  const container = document.getElementById('about-container');
  if (!container) return;

  const { title, bio, details } = PORTFOLIO_DATA.personalInfo;
  container.innerHTML = `
    <div class="about-card">
      <div class="grid-2" style="align-items: center;">
        <div class="about-photo" style="text-align: center;">
          <div style="width: 250px; height: 250px; border-radius: 50%; overflow: hidden; margin: 0 auto; border: 4px solid var(--border-color); box-shadow: var(--shadow-md);">
            <!-- Foto de perfil del usuario -->
            <img src="assets/img/profile.jpg" alt="Foto de perfil" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" style="width: 100%; height: 100%; object-fit: cover;" />
            <div style="display: none; width: 100%; height: 100%; background-color: var(--bg-secondary); align-items: center; justify-content: center; color: var(--text-muted);">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </div>
          </div>
        </div>
        <div class="about-text">
          <h3 style="font-size: 1.5rem; margin-bottom: 0.75rem;">${title}</h3>
          <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">${bio}</p>
          
          <div class="about-details">
            <div class="detail-item">
              <span class="detail-label">Nombre</span>
              <span class="detail-value">${PORTFOLIO_DATA.personalInfo.name}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Edad</span>
              <span class="detail-value">${details.age}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Formación</span>
              <span class="detail-value">${details.status}</span>
            </div>
            <div class="detail-item">
              <span class="detail-label">Experiencia</span>
              <span class="detail-value">${details.experience}</span>
            </div>
          </div>
          
          <!-- Hobbies / Gustos -->
          <div style="margin-top: 2rem; border-top: 1px solid var(--border-color); padding-top: 1.5rem;">
            <span style="display: block; font-size: 0.85rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.75rem;">Gustos e Intereses</span>
            <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
              ${PORTFOLIO_DATA.personalInfo.hobbies.map(hobby => `
                <span style="background-color: var(--bg-tertiary); color: var(--text-secondary); padding: 0.4rem 0.8rem; border-radius: var(--radius-full); font-size: 0.85rem; border: 1px solid var(--border-color);">${hobby}</span>
              `).join('')}
            </div>
          </div>

        </div>
      </div>
    </div>
  `;
}

function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.skills.map(skill => `
    <div class="skill-card">
      <div class="skill-header">
        <span class="skill-name">${skill.name}</span>
        <span class="skill-percentage">${skill.level}%</span>
      </div>
      <div class="skill-bar-bg">
        <div class="skill-bar-fill" style="width: ${skill.level}%;"></div>
      </div>
    </div>
  `).join('');
}

function renderTimeline() {
  const container = document.getElementById('timeline-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.timeline.map(item => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <span class="timeline-date">${item.period}</span>
        <h4 class="timeline-title">${item.title}</h4>
        <div class="timeline-institution">${item.institution}</div>
        <p style="font-size: 0.9rem; color: var(--text-secondary);">${item.description}</p>
      </div>
    </div>
  `).join('');
}

function renderProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.projects.map(project => `
    <div class="project-card" id="project-${project.id}">
      <span class="project-badge-top">${project.badge}</span>
      
      <!-- Galería de 3 Imágenes por Proyecto -->
      <div class="project-gallery">
        ${project.images.map((imgSrc, index) => {
          const fileName = imgSrc.split('/').pop();
          return `
            <div class="project-img-wrapper" title="Imagen: ${fileName}">
              <img 
                src="${imgSrc}" 
                alt="${project.name} - Imagen ${index + 1}" 
                class="project-img" 
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
              />
              <div class="project-img-placeholder" style="display: none;">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom:4px;"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                <span>${fileName}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="project-body">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.description}</p>
        
        <div class="project-footer">
          <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
            Visitar Repositorio
          </a>
        </div>
      </div>
    </div>
  `).join('');
}

function renderPDFSection() {
  const container = document.getElementById('pdf-container');
  if (!container) return;

  const pdfPath = PORTFOLIO_DATA.personalInfo.curriculumPath;

  container.innerHTML = `
    <div class="pdf-container">
      <div style="margin-bottom: 1.5rem;">
        <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Currículum Vitae Virtual</h3>
        <p style="color: var(--text-secondary); font-size: 0.95rem;">Puedes previsualizar el documento completo directamente aquí o descargarlo en formato PDF.</p>
      </div>

      <iframe src="${pdfPath}" class="pdf-frame" title="Previsualización del Curriculum PDF">
        <div class="pdf-fallback">
          <p>Tu navegador no soporta la vista previa directa de archivos PDF.</p>
          <a href="${pdfPath}" download="curriculum.pdf" class="btn btn-primary" style="margin-top: 1rem;">Descargar Curriculum.pdf</a>
        </div>
      </iframe>

      <div style="display: flex; justify-content: center; gap: 1rem;">
        <a href="${pdfPath}" download="curriculum.pdf" class="btn btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Descargar curriculum.pdf
        </a>
        <a href="${pdfPath}" target="_blank" class="btn btn-outline">
          Abrir en Pantalla Completa
        </a>
      </div>
    </div>
  `;
}

function renderSocialLinks() {
  const container = document.getElementById('linkedin-button-container');
  if (!container) return;

  const linkedinUrl = PORTFOLIO_DATA.personalInfo.linkedin;
  container.innerHTML = `
    <a href="${linkedinUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 0.9rem 2.2rem; font-size: 1rem;">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
      Conectar en LinkedIn
    </a>
  `;
}

function renderCertificatesSection() {
  const container = document.getElementById('certificates-container');
  if (!container) return;

  const certificatePath = PORTFOLIO_DATA.personalInfo.certificatePath;

  container.innerHTML = `
    <div class="pdf-container">
      <div style="margin-bottom: 1.5rem;">
        <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Mis Certificados</h3>
        <p style="color: var(--text-secondary); font-size: 0.95rem;">Visualiza y descarga los certificados y diplomas obtenidos.</p>
      </div>

      <iframe src="${certificatePath}" class="pdf-frame" title="Previsualización de Certificado PDF">
        <div class="pdf-fallback">
          <p>Aún no se ha añadido un certificado o tu navegador no soporta la vista previa.</p>
          <a href="${certificatePath}" download="certificado.pdf" class="btn btn-primary" style="margin-top: 1rem;">Descargar Certificado.pdf</a>
        </div>
      </iframe>

      <div style="display: flex; justify-content: center; gap: 1rem;">
        <a href="${certificatePath}" download="certificado.pdf" class="btn btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Descargar certificado.pdf
        </a>
        <a href="${certificatePath}" target="_blank" class="btn btn-outline">
          Abrir en Pantalla Completa
        </a>
      </div>
    </div>
  `;
}
