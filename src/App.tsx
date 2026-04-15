import { useState, useEffect, type ComponentType, type SVGProps } from 'react'
import * as Lucide from 'lucide-react'
import './App.css'

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number | string;
  className?: string;
}

type LucideIcon = ComponentType<IconProps>;

function App() {
  const Icons = Lucide as unknown as Record<string, LucideIcon>;

  // Gestion du thème avec persistance locale
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    // Par défaut en mode sombre si rien n'est enregistré
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    // Applique la classe au body pour que le CSS puisse réagir via les variables
    document.body.className = isDark ? 'dark-mode' : 'light-mode';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const renderIcon = (IconComponent: LucideIcon | undefined, props: IconProps = {}) => {
    if (!IconComponent) return null;
    return <IconComponent {...props} />;
  };

  const projects = [
    {
      title: "DevGuide Bot",
      company: "Projet de Fin d'Études",
      desc: "Agent intelligent pour l'onboarding des développeurs via IA Générative.",
      details: "Mise en place d'une architecture RAG (Retrieval-Augmented Generation) avec LangGraph et ChromaDB pour automatiser l'assistance technique.",
      techs: ["Python", "LangChain", "ChromaDB", "LLM"],
      icon: "Cpu"
    },
    {
      title: "OCR AI Platform",
      company: "Projet de Stage",
      desc: "Extraction automatisée de données sur documents structurés.",
      details: "Développement d'un backend Spring Boot intégré à Tesseract OCR et une interface Angular pour la gestion des flux de documents.",
      techs: ["Java", "Spring Boot", "Tesseract", "Angular", "Docker"],
      icon: "ScanText"
    },
    {
      title: "HNES Form Builder",
      company: "Projet Professionnel",
      desc: "SaaS de création de formulaires dynamiques complexes.",
      details: "Architecture basée sur un moteur de rendu JSON-to-Form. Gestion d'états complexes et déploiement scalable sur infrastructure AWS.",
      techs: ["React", "TypeScript", "Redux", "AWS"],
      icon: "FormInput"
    },
    {
      title: "Plateforme de Recrutement",
      company: "Projet Académique",
      desc: "Système de matching entre offres et candidats.",
      details: "Développement fullstack d'une plateforme permettant la gestion des candidatures avec une architecture microservices.",
      techs: ["Node.js", "Express", "MongoDB", "React"],
      icon: "Users"
    }
  ];

  return (
    <div className="portfolio-root">
      {/* Header / Nav */}
      <header className="main-header">
<div className="logo">LOUAY ALOINE<span>.</span></div>        <nav>
          <a href="#projets">Projets</a>
          <a href="#contact">Contact</a>
          <button 
            className="theme-toggle" 
            onClick={() => setIsDark(!isDark)}
            aria-label="Changer le thème"
          >
            {isDark ? renderIcon(Icons.Sun, { size: 18 }) : renderIcon(Icons.Moon, { size: 18 })}
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-box">
          <span className="availability">Disponible pour de nouvelles opportunités</span>
          <h1>Ingénieur FullStack <br/> & Expert IA Générative</h1>
          <p className="hero-subtitle">Diplômé de l'ENSI. Je conçois des solutions innovantes alliant robustesse logicielle et intelligence artificielle.</p>
          <div className="hero-actions">
            <a href="#projets" className="btn-main">Découvrir mes projets</a>
            <a href="mailto:louay.aloine@ensi-uma.tn" className="btn-sub">Me contacter</a>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projets" className="projects-section">
        <h2 className="section-title">Sélection de projets</h2>
        <div className="projects-container">
          {projects.map((p, i) => (
            <div key={i} className="card">
              <div className="card-inner">
                <div className="card-head">
                  <div className="icon-wrapper">
                    {renderIcon(Icons[p.icon] || Icons.Code, { size: 22 })}
                  </div>
                  <span className="company-tag">{p.company}</span>
                </div>
                <h3>{p.title}</h3>
                <p className="desc">{p.desc}</p>
                <p className="details">{p.details}</p>
                <div className="tags">
                  {p.techs.map(t => <span key={t} className="tech-tag">{t}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer / Contact */}
<footer id="contact" className="footer">
  <div className="footer-content">
    <h2>On discute de votre projet ?</h2>
    <div className="contact-links">
      <a href="mailto:louay.aloine@ensi-uma.tn" className="link-item">Email</a>
      <a href="https://linkedin.com/in/louay-aloine-75a92b1ba/" target="_blank" rel="noopener noreferrer" className="link-item">LinkedIn</a>
    </div>
    
    {/* Ta nouvelle signature complète */}
    <div className="footer-signature">
      <p className="copyright">© 2026 Louay Aloine — Ingénieur ENSI</p>
      <p className="specialties">Ingénieur en Génie Logiciel | Expert FullStack & Intelligence Artificielle</p>
    </div>
  </div>
</footer>
    </div>
  )
}

export default App