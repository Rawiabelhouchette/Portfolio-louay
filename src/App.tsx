import { useState, type ComponentType, type SVGProps } from 'react'
import * as Lucide from 'lucide-react'
import './App.css'

/**
 * On définit un type propre pour les icônes Lucide.
 * Cela évite le 'any' et assure que les props passées sont valides.
 */
interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  strokeWidth?: number | string;
  className?: string;
}

type LucideIcon = ComponentType<IconProps>;

function App() {
  const [showContact, setShowContact] = useState(false)

  // On transforme l'import global en un dictionnaire typé
  const Icons = Lucide as unknown as Record<string, LucideIcon>;

  /**
   * Fonction de rendu sécurisée (Type-Safe)
   * Elle empêche le crash "Element type is invalid" si une icône manque.
   */
  const renderIcon = (IconComponent: LucideIcon | undefined, props: IconProps = {}) => {
    if (!IconComponent) return null;
    return <IconComponent {...props} />;
  };

  const projects = [
    {
      title: "DevGuide Bot (IA & RAG)",
      desc: "Agent intelligent pour l'automatisation de l'onboarding.",
      details: "Pipeline RAG avec LangGraph et ChromaDB pour gérer des flux documentaires complexes.",
      techs: ["Python", "LangChain", "Database"],
    },
    {
      title: "OCR AI Platform",
      desc: "Extraction automatisée de données de documents.",
      details: "Backend Spring Boot avec Tesseract, frontend Angular et déploiement Docker.",
      techs: ["Java", "Angular", "Docker"],
    },
    {
      title: "HNES Form Builder",
      desc: "SaaS de formulaires dynamiques complexes.",
      details: "Moteur JSON-to-Form avec authentification AWS Cognito et architecture Cloud.",
      techs: ["React", "TypeScript", "AWS"],
    }
  ];

  return (
    <div id="root">
      <section id="center">
        <div className="hero">
          <div className="base">
            {renderIcon(Icons.Cpu, { size: 120, strokeWidth: 1, className: "text-blue-600" })}
          </div>
          <div className="framework">
            {renderIcon(Icons.Sparkles, { size: 40, className: "text-purple-500" })}
          </div>
          <div className="vite">
            {renderIcon(Icons.Code, { size: 30, className: "text-blue-400" })}
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <h1 className="name-title">LOUAY ALOINE</h1>
          <p className="subtitle">Ingénieur FullStack & IA</p>
          <div className="badges-container">
            <code className="tech-tag">RAG Expert</code>
            <code className="tech-tag">Cloud Architect</code>
            <code className="tech-tag">FullStack Dev</code>
          </div>
        </div>
        
        <button className="counter" onClick={() => setShowContact(!showContact)}>
          {showContact ? "louay.aloine@ensi-uma.tn" : "Me contacter"}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          {renderIcon(Icons.Layers, { className: "icon", size: 32 })}
          <h2>Réalisations Techniques</h2>
          <div className="project-list">
            {projects.map((p, i) => (
              <div key={i} className="project-card">
                <h3>{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <p className="project-details">{p.details}</p>
                <div className="tech-stack">
                  {p.techs.map(t => (
                    <span key={t} className="tech-badge">{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="social">
          {renderIcon(Icons.Linkedin || Icons.User, { className: "icon", size: 32 })}
          <h2>Bio & Contact</h2>
          <p>ENSI Tunis | Expert en solutions FullStack conteneurisées et IA générative.</p>
          <ul className="contact-list">
            <li>
              <a href="https://linkedin.com/in/louay-aloine-75a92b1ba/" target="_blank" rel="noopener noreferrer">
                {renderIcon(Icons.ExternalLink, { size: 16 })} <span>LinkedIn</span>
              </a>
            </li>
            <li>
              <a href="mailto:louay.aloine@ensi-uma.tn">
                {renderIcon(Icons.Mail, { size: 16 })} <span>Email Direct</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer">
        <p>© 2026 Louay Aloine — Built with Vite & React</p>
      </section>
    </div>
  )
}

export default App