/**
 * Capa de Datos / Dominio (Data Layer)
 * Contiene la información estructurada del portafolio.
 */

export const PORTFOLIO_DATA = {
  personalInfo: {
    name: "Oliver Gabriel Contreras Castellanos",
    title: "Desarrollador Web Frontend & Backend",
    phrase: "Superando la ficción con la realidad.",
    bio: "Apasionado por la tecnología y la arquitectura de software. En constante aprendizaje y enfocado en construir aplicaciones estructuradas, intuitivas y responsivas utilizando estándares modernos de desarrollo.",
    details: {
      age: "18 años",
      status: "En formación activa en desarrollo de software",
      experience: "2+ años practicando y construyendo proyectos",
      contact: "ocontreras-2024150@kinal.edu.gt",
      location: "Guatemala"
    },
    hobbies: ["Ciencia Ficción", "Mitología", "Leyes", "Hardware"],
    linkedin: "https://www.linkedin.com/in/oliver-gabriel-contreras-castellanos-b9b074425?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    curriculumPath: "assets/docs/curriculum.pdf",
    certificatePath: "assets/docs/certificado.pdf"
  },

  skills: [
    { name: "HTML5 & Semántica Web", level: 90 },
    { name: "CSS3 & Layout Responsive", level: 85 },
    { name: "JavaScript ES6+", level: 80 },
    { name: "Git & GitHub", level: 85 },
    { name: "Arquitectura Frontend", level: 75 },
    { name: "Lógica Backend & Persistencia", level: 70 }
  ],

  timeline: [
    {
      period: "2026",
      title: "Arquitectura de Software y C#",
      institution: "Formación Especializada",
      description: "Aprendizaje del lenguaje C# y desarrollo avanzado de proyectos estructurados utilizando el patrón de diseño Clean Architecture."
    },
    {
      period: "2025",
      title: "Desarrollo Web Integral",
      institution: "Aprendizaje Práctico",
      description: "Aprendizaje y aplicación de tecnologías esenciales para desarrollo web, incluyendo HTML, JavaScript y el framework Spring Boot para el backend."
    },
    {
      period: "2024",
      title: "Inicios en Programación",
      institution: "Fundamentos Básicos",
      description: "Introducción a la lógica de programación mediante DFD, y aprendizaje de fundamentos básicos de Java utilizando el entorno de desarrollo NetBeans."
    }
  ],

  projects: [
    {
      id: "proyecto_1",
      name: "proyecto_1",
      badge: "Primer Proyecto",
      title: "Proyecto Inicial de Maquetación Web",
      description: "Proyecto fundamental y punto de partida en el desarrollo web. Esta iniciativa consistió en la creación de una estructura base que permitió consolidar los conocimientos esenciales de HTML, abarcando semántica web, organización de contenidos y buenas prácticas en la maquetación inicial de sitios estáticos.",
      repoUrl: "https://github.com/gc130041/proyecto_1",
      images: [
        "assets/img/proyecto_1_01.jpg",
        "assets/img/proyecto_1_02.jpg",
        "assets/img/proyecto_1_03.jpg"
      ]
    },
    {
      id: "KodiceKinal",
      name: "KodiceKinal",
      badge: "Sistema Comercial",
      title: "Gestor Comercial KodiceKinal",
      description: "Plataforma integral orientada a la gestión comercial de una librería. El sistema fue diseñado para optimizar las operaciones de venta, permitiendo una administración eficiente tanto del inventario de productos literarios como de la base de datos de clientes, garantizando un flujo de trabajo organizado y escalable.",
      repoUrl: "https://github.com/gc130041/KodiceKinal",
      images: [
        "assets/img/KodiceKinal_01.jpg",
        "assets/img/KodiceKinal_02.jpg",
        "assets/img/KodiceKinal_03.jpg"
      ]
    },
    {
      id: "pagina-web",
      name: "pagina-web",
      badge: "Rediseño Biográfico",
      title: "Portafolio Biográfico y Rediseño Educativo",
      description: "Sitio web personal y profesional que integra un portafolio biográfico interactivo mediante una línea de tiempo cronológica, destacando hitos y logros. Adicionalmente, el proyecto incluyó el rediseño estructurado y modernización visual de una plataforma educativa, enfocado en mejorar la experiencia de usuario (UX) y la accesibilidad.",
      repoUrl: "https://github.com/gc130041/pagina-web",
      images: [
        "assets/img/pagina-web_01.jpg",
        "assets/img/pagina-web_02.jpg",
        "assets/img/pagina-web_03.jpg"
      ]
    },
    {
      id: "GuiaDeUso",
      name: "GuíaDeUso",
      badge: "Colaboración Técnica",
      title: "Guía de Arquitectura Frontend, Backend y Persistencia",
      description: "Plataforma educativa colaborativa desarrollada para ilustrar de manera didáctica la arquitectura de software moderna. El proyecto desglosa de forma estructurada los conceptos de Frontend, Backend y la capa de Persistencia de datos, sirviendo como guía técnica para comprender el flujo completo de una aplicación. Desarrollado mediante metodologías de trabajo en equipo y control de versiones.",
      repoUrl: "https://github.com/gc130041/GuiaDeUso",
      images: [
        "assets/img/GuiaDeUso_01.jpg",
        "assets/img/GuiaDeUso_02.jpg",
        "assets/img/GuiaDeUso_03.jpg"
      ]
    }
  ]
};
