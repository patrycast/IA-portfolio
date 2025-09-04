import React, { useState, useEffect, useRef } from 'react';

// Datos del Portafolio
const userData = {
  name: "Estudiante de Programación",
  role: "Desarrollador Full-Stack",
  bio: "Soy un apasionado desarrollador web full-stack con experiencia en la creación de aplicaciones web robustas y escalables. Me especializo en tecnologías modernas como React, Node.js y Python. Me encanta resolver problemas complejos y construir soluciones que tengan un impacto real.",
  email: "tu.email@example.com",
  socials: {
    github: "https://github.com/tu-usuario",
    linkedin: "https://linkedin.com/in/tu-usuario",
  },
  projects: [
    {
      title: "Plataforma de E-commerce",
      description: "Una plataforma completa de comercio electrónico construida con React, Node.js y Stripe para el procesamiento de pagos.",
      tags: ["React", "Node.js", "Express", "MySQL"],
      link: "https://github.com/tu-usuario/ecommerce-platform"
    },
    {
      title: "Clon de Trello",
      description: "Una aplicación de gestión de proyectos estilo Kanban con funcionalidad de arrastrar y soltar, implementada con React y Redux.",
      tags: ["React", "Redux", "Node.js", "Firebase"],
      link: "https://github.com/tu-usuario/trello-clone"
    },
    {
  title: "Sitio de Blog Personal",
      description: "Un blog dinámico con un sistema de gestión de contenido personalizado, construido con Gatsby y GraphQL.",
      tags: ["Gatsby", "GraphQL", "React", "Markdown"],
      link: "https://github.com/tu-usuario/personal-blog"
    },
  ],
  skills: [
    { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
    { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
    { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  ]
};

/**
 * Componente principal del portafolio.
 * @returns {JSX.Element} El componente de la aplicación.
 */
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState([
    {
      sender: 'bot',
      text: '¡Hola! Soy un asistente virtual. Puedes preguntarme sobre mis proyectos, habilidades o cómo contactarme.'
    }
  ]);
  const sectionRefs = useRef({});
  const chatMessagesRef = useRef(null);
  
  // Mensaje de bienvenida inicial del chatbot
  const initialChatHistory = [{
    sender: 'bot',
    text: '¡Hola! Soy un asistente virtual. Puedes preguntarme sobre mis proyectos, habilidades o cómo contactarme.'
  }];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('section-visible');
            entry.target.classList.remove('section-hidden');
          } else {
            entry.target.classList.add('section-hidden');
            entry.target.classList.remove('section-visible');
          }
        });
      },
      {
        threshold: 0.1,
      }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    // Scroll al final del chat cuando se actualizan los mensajes
    if (chatMessagesRef.current) {
      chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(userData.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };
  
  // Función para abrir o cerrar el chat
  const handleChatToggle = () => {
    if (chatOpen) {
      // Si el chat está abierto, lo cerramos y reiniciamos el historial
      setChatHistory(initialChatHistory);
    }
    setChatOpen(!chatOpen);
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (chatInput.trim() === "") return;

    const userMessage = chatInput.trim().toLowerCase();
    const newChatHistory = [...chatHistory, { sender: 'user', text: chatInput }];
    setChatHistory(newChatHistory);
    setChatInput("");

    let botResponse = 'Lo siento, no entiendo tu pregunta. Puedes preguntarme sobre "proyectos", "habilidades" o "contacto".';

    if (userMessage.includes("hola") || userMessage.includes("qué tal") || userMessage.includes("que tal")) {
      botResponse = '¡Hola! ¿En qué puedo ayudarte?';
    } else if (userMessage.includes("proyectos") || userMessage.includes("portafolio")) {
      const projectTitles = userData.projects.map(p => `• ${p.title}`).join('\n');
      botResponse = `He trabajado en los siguientes proyectos:\n${projectTitles}\n\nPuedes ver más detalles en la sección de Proyectos.`;
    } else if (userMessage.includes("habilidades") || userMessage.includes("tecnologías") || userMessage.includes("skills")) {
      const skillNames = userData.skills.map(s => s.name).join(', ');
      botResponse = `Mis habilidades incluyen: ${skillNames}. Puedes ver más detalles en la sección de Habilidades.`;
    } else if (userMessage.includes("github")) {
        botResponse = `Puedes ver mis proyectos en GitHub aquí: ${userData.socials.github}`;
    } else if (userMessage.includes("linkedin")) {
        botResponse = `Conecta conmigo en LinkedIn aquí: ${userData.socials.linkedin}`;
    } else if (userMessage.includes("contacto") || userMessage.includes("email") || userMessage.includes("correo")) {
      botResponse = `Puedes contactarme en mi correo electrónico: ${userData.email}.`;
    } else if (userMessage.includes("quien eres") || userMessage.includes("sobre ti") || userMessage.includes("bio")) {
      botResponse = userData.bio;
    }

    setTimeout(() => {
      setChatHistory(prev => [...prev, { sender: 'bot', text: botResponse }]);
    }, 1000);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;800&family=JetBrains+Mono:wght@400;700&display=swap');
        @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css');
        
        body {
          font-family: 'Inter', sans-serif;
          background-image:
            radial-gradient(at 75% 100%, #3a1a4f, transparent),
            radial-gradient(at 25% 0%, #1a304e, transparent),
            linear-gradient(to bottom, #101010, #000000);
          background-attachment: fixed;
          background-repeat: no-repeat;
          background-size: cover;
          color: #fff;
          line-height: 1.6;
          scroll-behavior: smooth;
        }

        .text-gradient {
          background-image: linear-gradient(to right, #00BFFF, #8A2BE2 50%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .header {
          background-color: #121212;
          position: sticky;
          top: 0;
          z-index: 50;
          padding: 1rem 0;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }

        .nav-container {
          max-width: 1280px;
          margin-left: auto;
          margin-right: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-left: 2rem;
          padding-right: 2rem;
        }

        .logo-link {
          font-size: 1.5rem;
          font-weight: 700;
          color: #00BFFF;
          font-family: 'JetBrains Mono', monospace;
        }

        .nav-menu {
          display: none;
          gap: 1rem;
        }

        @media (min-width: 768px) {
          .nav-menu {
            display: flex;
          }
        }

        .nav-link {
          color: #fff;
          position: relative;
          transition: color 0.3s ease;
          cursor: pointer;
        }

        .nav-link:hover {
          color: #8A2BE2;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -5px;
          width: 0;
          height: 2px;
          background-image: linear-gradient(to right, #00BFFF, #8A2BE2);
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .mobile-menu-btn {
          display: block;
          background: none;
          border: none;
          color: white;
          font-size: 1.5rem;
          cursor: pointer;
        }

        @media (min-width: 768px) {
          .mobile-menu-btn {
            display: none;
          }
        }

        .mobile-menu {
          display: none;
          background-color: #121212;
          padding-top: 1rem;
          padding-bottom: 0.5rem;
        }

        .mobile-menu.open {
          display: block;
        }

        .mobile-menu-link {
          display: block;
          padding: 0.5rem 1rem;
          margin: 0 0.5rem;
          border-radius: 0.375rem;
          transition: background-color 0.2s;
          cursor: pointer;
        }

        .mobile-menu-link:hover {
          background-color: #1F1F1F;
        }

        .main-content {
          max-width: 1280px;
          margin-left: auto;
          margin-right: auto;
          padding-left: 2rem;
          padding-right: 2rem;
        }

        .section-hidden {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }

        .section-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .section-heading {
          font-size: 1.875rem;
          font-weight: 700;
          text-align: center;
          margin-bottom: 2rem;
          background-image: linear-gradient(to right, #00BFFF, #8A2BE2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: calc(100vh - 80px);
          text-align: center;
          padding-bottom: 3rem;
        }

        .hero-title {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 1rem;
          font-family: 'JetBrains Mono', monospace;
        }

        @media (min-width: 640px) {
          .hero-title {
            font-size: 2.25rem;
          }
        }

        @media (min-width: 768px) {
          .hero-title {
            font-size: 3rem;
          }
        }

        @media (min-width: 1024px) {
          .hero-title {
            font-size: 3.75rem;
          }
        }

        .hero-subtitle {
          font-size: 1.125rem;
          font-family: 'JetBrains Mono', monospace;
        }

        @media (min-width: 768px) {
          .hero-subtitle {
            font-size: 1.25rem;
          }
        }

        .typing-text::after {
          content: '|';
          animation: blink-caret 0.75s step-end infinite;
        }

        @keyframes blink-caret {
          from, to { border-color: transparent }
          50% { border-color: #8A2BE2; }
        }

        .card {
          background-color: #1F1F1F;
          border: 1px solid #333;
          border-radius: 12px;
          padding: 2rem;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .card::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(138,43,226,0.2) 0%, rgba(0,0,0,0) 70%);
          opacity: 0;
          transition: opacity 0.5s ease;
        }

        .card:hover::before {
          opacity: 1;
        }

        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 16px rgba(138, 43, 226, 0.2);
          border-color: #8A2BE2;
        }

        .about-section {
          padding-top: 4rem;
          padding-bottom: 4rem;
        }

        .about-card {
          max-width: 960px;
          margin: auto;
        }

        .about-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .about-content {
            flex-direction: row;
          }
        }

        .profile-image {
          width: 12rem;
          height: 12rem;
          border-radius: 9999px;
          object-fit: cover;
          border-width: 4px;
          border-color: #8A2BE2;
          transition-property: transform;
          transition-duration: 300ms;
        }

        .profile-image:hover {
          transform: scale(1.05);
        }

        .about-text {
          color: #fff;
          font-size: 1.125rem;
        }

        .about-text.first {
          margin-bottom: 1rem;
        }

        .projects-section {
          padding-top: 4rem;
          padding-bottom: 4rem;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0, 1fr));
          gap: 1.5rem;
        }

        @media (min-width: 768px) {
          .projects-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (min-width: 1024px) {
          .projects-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        .project-card {
          display: block;
        }

        .project-card:hover {
          text-decoration-line: none;
        }

        .project-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: #fff;
        }

        .project-description {
          color: #fff;
          margin-bottom: 1rem;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          font-size: 0.875rem;
        }

        .project-tag {
          background-color: #2D2D2D;
          color: #fff;
          padding: 0.25rem 0.5rem;
          border-radius: 9999px;
        }

        .skills-section {
          padding-top: 4rem;
          padding-bottom: 4rem;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.5rem;
        }

        @media (min-width: 640px) {
          .skills-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (min-width: 1024px) {
          .skills-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }

        .skill-card {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .skill-logo {
          height: 4rem;
          width: 4rem;
          margin-bottom: 0.5rem;
          transition-property: transform;
          transition-duration: 300ms;
        }

        .skill-logo:hover {
          transform: scale(1.1);
        }

        .skill-title {
          font-weight: 600;
          color: #fff;
        }

        .skill-text {
          color: #9ca3af;
          font-size: 0.875rem;
        }

        .contact-section {
          padding-top: 4rem;
          padding-bottom: 4rem;
        }

        .contact-card {
          max-width: 672px;
          margin: auto;
          text-align: center;
        }

        .contact-text {
          font-size: 1.125rem;
          margin-bottom: 1rem;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
        }

        @media (min-width: 640px) {
          .contact-info {
            flex-direction: row;
          }
        }

        .email-text {
          color: #fff;
          font-size: 1.125rem;
          font-family: 'JetBrains Mono', monospace;
        }

        .copy-email-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #fff;
          transition: color 0.3s;
        }

        .copy-email-btn:hover {
          color: #fff;
        }

        .copy-message {
          margin-top: 0.5rem;
          color: #8A2BE2;
          transition-property: opacity;
          transition-duration: 300ms;
          opacity: 0;
        }

        .copy-message.visible {
          opacity: 1;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .social-link {
          color: #fff;
          transition-property: color;
          transition-duration: 300ms;
        }

        .social-link:hover {
          color: #fff;
        }

        .footer {
          text-align: center;
          padding-top: 1.5rem;
          padding-bottom: 1.5rem;
          color: #fff;
        }

        /* Estilos del Chatbot */
        .chatbot-container {
          position: fixed;
          bottom: 1.5rem;
          right: 1.5rem;
          z-index: 100;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 1rem;
        }

        .chat-button {
          background-image: linear-gradient(to right, #00BFFF, #8A2BE2);
          color: white;
          padding: 1rem;
          border-radius: 9999px;
          border: none;
          cursor: pointer;
          font-size: 1.5rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
          transition: transform 0.3s ease;
        }

        .chat-button:hover {
          transform: scale(1.1);
        }

        .chat-window {
          background-color: #1a1a1a;
          border: 1px solid #333;
          border-radius: 12px;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.2), 0 4px 6px -2px rgba(0, 0, 0, 0.1);
          width: 350px;
          height: 450px;
          display: flex;
          flex-direction: column;
          transition: transform 0.3s ease, opacity 0.3s ease;
          transform: translateY(20px);
          opacity: 0;
        }

        .chat-window.open {
          transform: translateY(0);
          opacity: 1;
        }

        .chat-header {
          background-color: #2D2D2D;
          padding: 1rem;
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: bold;
          color: white;
        }

        .chat-messages {
          flex-grow: 1;
          padding: 1rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        .chat-messages::-webkit-scrollbar {
          display: none;
        }

        .chat-message {
          padding: 0.75rem;
          border-radius: 12px;
          max-width: 85%;
          color: white;
        }

        .message-bot {
          background-color: #333;
          align-self: flex-start;
          text-align: left;
          white-space: pre-wrap;
        }

        .message-user {
          background-image: linear-gradient(to right, #00BFFF, #8A2BE2);
          align-self: flex-end;
          text-align: right;
        }

        .chat-input-container {
          display: flex;
          padding: 1rem;
          border-top: 1px solid #333;
        }

        .chat-input {
          flex-grow: 1;
          background-color: #2D2D2D;
          color: white;
          border: 1px solid #333;
          border-radius: 9999px;
          padding: 0.75rem 1rem;
          outline: none;
        }

        .chat-send-button {
          background-image: linear-gradient(to right, #00BFFF, #8A2BE2);
          color: white;
          border: none;
          padding: 0.75rem;
          border-radius: 9999px;
          margin-left: 0.5rem;
          cursor: pointer;
        }
      `}</style>
      <header className="header">
        <nav className="nav-container">
          <a href="#" className="logo-link">
            {'<Portafolio />'}
          </a>
          <div className="nav-menu">
            <a className="nav-link" onClick={() => scrollToSection('about')}>Sobre mí</a>
            <a className="nav-link" onClick={() => scrollToSection('projects')}>Proyectos</a>
            <a className="nav-link" onClick={() => scrollToSection('skills')}>Habilidades</a>
            <a className="nav-link" onClick={() => scrollToSection('contact')}>Contacto</a>
          </div>
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <i className="fa-solid fa-bars"></i>
          </button>
        </nav>
        <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <a className="mobile-menu-link" onClick={() => scrollToSection('about')}>Sobre mí</a>
          <a className="mobile-menu-link" onClick={() => scrollToSection('projects')}>Proyectos</a>
          <a className="mobile-menu-link" onClick={() => scrollToSection('skills')}>Habilidades</a>
          <a className="mobile-menu-link" onClick={() => scrollToSection('contact')}>Contacto</a>
        </div>
      </header>

      <main className="main-content">
        <section id="hero" className="hero-section section-hidden" ref={el => sectionRefs.current.hero = el}>
          <h1 className="hero-title">
            ¡Hola, soy <span className="text-gradient">{userData.name}</span>!
          </h1>
          <h2 className="hero-subtitle typing-text">{userData.role}</h2>
        </section>

        <section id="about" className="about-section section-hidden" ref={el => sectionRefs.current.about = el}>
          <h2 className="section-heading">Sobre mí</h2>
          <div className="about-card card">
            <div className="about-content">
              <img src="https://placehold.co/192x192/00BFFF/EFEFEF?text=Foto" alt="Foto de perfil" className="profile-image" />
              <div className="about-text">
                <p className="about-text first">{userData.bio}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="projects-section section-hidden" ref={el => sectionRefs.current.projects = el}>
          <h2 className="section-heading">Proyectos</h2>
          <div className="projects-grid">
            {userData.projects.map((project, index) => (
              <a key={index} href={project.link} target="_blank" rel="noopener noreferrer" className="project-card card">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="project-tag">{tag}</span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        <section id="skills" className="skills-section section-hidden" ref={el => sectionRefs.current.skills = el}>
          <h2 className="section-heading">Habilidades</h2>
          <div className="skills-grid">
            {userData.skills.map((skill, index) => (
              <div key={index} className="skill-card card">
                <img src={skill.logo} alt={`${skill.name} logo`} className="skill-logo" />
                <h3 className="skill-title">{skill.name}</h3>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section section-hidden" ref={el => sectionRefs.current.contact = el}>
          <h2 className="section-heading">Contacto</h2>
          <div className="contact-card card">
            <p className="contact-text">
              Puedes contactarme por correo o a través de mis redes sociales.
            </p>
            <div className="contact-info">
              <span className="email-text">{userData.email}</span>
              <button onClick={copyToClipboard} className="copy-email-btn">
                <i className="fa-solid fa-link"></i>
                <span>Copiar correo</span>
              </button>
            </div>
            <p className={`copy-message ${copied ? 'visible' : ''}`}>¡Copiado!</p>
            <div className="social-links">
              <a href={userData.socials.github} target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fa-brands fa-github fa-2x"></i>
              </a>
              <a href={userData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                <i className="fa-brands fa-linkedin fa-2x"></i>
              </a>
            </div>
          </div>
        </section>

        <footer className="footer">
          &copy; {new Date().getFullYear()} {userData.name}. Todos los derechos reservados.
        </footer>
      </main>

      {/* Chatbot */}
      <div className="chatbot-container">
        {chatOpen && (
          <div className="chat-window open">
            <div className="chat-header">
              <span>Asistente de {userData.name}</span>
              <button className="text-white" onClick={handleChatToggle}>
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <div className="chat-messages" ref={chatMessagesRef}>
              {chatHistory.map((msg, index) => (
                <div
                  key={index}
                  className={`chat-message ${msg.sender === 'bot' ? 'message-bot' : 'message-user'}`}
                >
                  {msg.text}
                </div>
              ))}
            </div>
            <form className="chat-input-container" onSubmit={handleChatSubmit}>
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="chat-input"
                placeholder="Escribe tu pregunta..."
              />
              <button type="submit" className="chat-send-button">
                <i className="fa-solid fa-paper-plane"></i>
              </button>
            </form>
          </div>
        )}
        <button className="chat-button" onClick={handleChatToggle}>
          {chatOpen ? (
            <i className="fa-solid fa-xmark"></i>
          ) : (
            <i className="fa-solid fa-robot"></i>
          )}
        </button>
      </div>
    </>
  );
}
