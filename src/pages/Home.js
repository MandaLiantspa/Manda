import React, { useEffect, useState } from "react";
import styles from "../styles/Home.module.css";

export default function Home() {
  const [typedText, setTypedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const roles = ["Étudiant Master IA", "Développeur Python", "Ingénieur Logiciel", "Chercheur en IA"];
  const currentRole = roles[Math.floor(currentIndex / 2) % roles.length];
  const [showPythonCode, setShowPythonCode] = useState(false);

  // Animation de texte typewriter
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < currentRole.length) {
          setTypedText(currentRole.slice(0, typedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (typedText.length > 0) {
          setTypedText(currentRole.slice(0, typedText.length - 1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => prev + 1);
        }
      }
    }, isDeleting ? 50 : 150);
    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentRole]);

  // Animation pour le code Python
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPythonCode(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const scrollToProjects = () => {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      const headerHeight = document.querySelector('header')?.offsetHeight || 0;
      const elementPosition = projectsSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const contactMe = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = './manda.pdf';
    link.download = 'Dimbinilaina_Manda_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const stats = [
    { value: "Master 1", label: "Ingénierie Logicielle & IA" },
    { value: "5+", label: "Projets Académiques" },
    { value: "100%", label: "Motivation" },
    { value: "10+", label: "Technologies Explorées" },
  ];

  const techStack = [
    { name: "Python", level: "Avancé", icon: "🐍" },
    { name: "TensorFlow", level: "Intermédiaire", icon: "🧠" },
    { name: "React", level: "Intermédiaire", icon: "⚛️" },
    { name: "JavaScript", level: "Intermédiaire", icon: "📜" },
    { name: "SQL", level: "Intermédiaire", icon: "🗄️" },
    { name: "Git", level: "Avancé", icon: "📚" },
    { name: "Docker", level: "Débutant", icon: "🐳" },
    { name: "PyTorch", level: "Débutant", icon: "🔥" },
  ];

  // Code Python pour afficher votre nom
  const pythonCode = `# Développeur IA & Ingénieur Logiciel
# Portfolio Professionnel

class IngenieurIA:
    def __init__(self):
        self.nom = "DIMBINILAINA Manda Ny Ony Liantsoa"
        self.titre = "Étudiant Master 1"
        self.specialisation = "Science d'Ingénieur Logiciel & IA"
        self.universite = "Oniversity Fjkm Ravelojaona"
        
    def presenter(self):
        print(f"🔬 {self.nom}")
        print(f"📚 {self.titre} - {self.specialisation}")
        print(f"🎓 {self.universite}")
        return "Prêt à relever les défis de l'IA !"

# Instance du développeur
moi = IngenieurIA()
presentation = moi.presenter()

>>> ${showPythonCode ? '🔬 DIMBINILAINA Manda Ny Ony Liantsoa' : ''}
${showPythonCode ? '>>> 📚 Étudiant Master 1 - Science d\'Ingénieur Logiciel & IA' : ''}
${showPythonCode ? '>>> 🎓 Oniversity Fjkm Ravelojaona' : ''}
${showPythonCode ? '>>> "Prêt à relever les défis de l\'IA !"' : ''}`;

  return (
    <section className={styles.heroSection} id="hero">
      {/* Background Effects */}
      <div className={styles.backgroundElements}>
        <div className={styles.gradientOrb1}></div>
        <div className={styles.gradientOrb2}></div>
        <div className={styles.gradientOrb3}></div>
        <div className={styles.gridOverlay}></div>
        <div className={styles.codeBackground}></div>
      </div>

      <div className={styles.container}>
        <div className={styles.heroLayout}>
          {/* Colonne gauche: Contenu avec code Python */}
          <div className={styles.heroContent}>
            {/* Badge d'introduction */}
            <div className={styles.introBadge}>
              <span className={styles.badgeDot}></span>
              Étudiant Passionné en Intelligence Artificielle
            </div>

            {/* Code Python Style VS Code */}
            <div className={styles.pythonCodeContainer}>
              <div className={styles.codeHeader}>
                <div className={styles.codeDots}>
                  <span className={styles.codeDotRed}></span>
                  <span className={styles.codeDotYellow}></span>
                  <span className={styles.codeDotGreen}></span>
                </div>
                <span className={styles.codeFileName}>portfolio.py</span>
              </div>
              <pre className={styles.pythonCode}>
                <code>
                  {pythonCode.split('\n').map((line, index) => (
                    <div key={index} className={styles.codeLine}>
                      <span className={styles.lineNumber}>{index + 1}</span>
                      <span className={`
                        ${line.includes('#') ? styles.codeComment : ''}
                        ${line.includes('class') || line.includes('def') ? styles.codeKeyword : ''}
                        ${line.includes('self.') ? styles.codeAttribute : ''}
                        ${line.includes('print') || line.includes('>>>') ? styles.codeFunction : ''}
                        ${line.includes('"Prêt') ? styles.codeString : ''}
                      `}>
                        {line}
                      </span>
                    </div>
                  ))}
                </code>
              </pre>
              <div className={styles.codeTerminal}>
                <span className={styles.terminalPrompt}>$</span>
                <span className={styles.terminalCommand}> python portfolio.py</span>
                <span className={styles.cursor}>▋</span>
              </div>
            </div>

            {/* Typing Animation */}
            <div className={styles.roleContainer}>
              <span className={styles.rolePrefix}>#</span>
              <h2 className={styles.roleTitle}>
                <span className={styles.typedText}>{typedText}</span>
                <span className={styles.cursor}>|</span>
              </h2>
            </div>

            {/* Description adaptée */}
            <p className={styles.description}>
              Je suis un <span className={styles.highlight}>étudiant en Master 1 d'Ingénierie Logicielle et Intelligence Artificielle</span> passionné par le développement d'<span className={styles.highlight}>applications intelligentes</span> et la <span className={styles.highlight}>recherche en IA</span>. 
              Actuellement en formation intensive, je combine théorie académique et projets pratiques pour maîtriser les dernières technologies du domaine.
            </p>

            {/* Boutons d'action */}
            <div className={styles.buttonGroup}>
              <button 
                className={`${styles.ctaButton} ${styles.primaryButton}`} 
                onClick={scrollToProjects}
              >
                <span className={styles.buttonContent}>
                  <span className={styles.buttonIcon}>🚀</span>
                  Découvrir mes projets
                  <svg className={styles.buttonArrow} viewBox="0 0 24 24">
                    <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
                  </svg>
                </span>
                <span className={styles.buttonGlow}></span>
              </button>
              
              <button 
                className={`${styles.ctaButton} ${styles.secondaryButton}`} 
                onClick={contactMe}
              >
                <span className={styles.buttonContent}>
                  <span className={styles.buttonIcon}>💬</span>
                  Échanger
                </span>
              </button>
            </div>

            {/* Stats académiques */}
            <div className={styles.statsGrid}>
              {stats.map((stat, index) => (
                <div key={index} className={styles.statItem}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Colonne droite: Photo et stack technique */}
          <div className={styles.heroImage}>
            <div className={styles.imageContainer}>
              <div className={styles.imageWrapper}>
                <img 
                  src="./manda1.png" 
                  alt="Dimbinilaina Manda - Étudiant en IA"
                  className={styles.profileImage}
                />
                <div className={styles.imageGlow}></div>
                <div className={styles.imageBadge}>
                  <span className={styles.badgeIcon}>🎯</span>
                  <span className={styles.badgeText}>En recherche de stage</span>
                </div>
              </div>
              
              {/* Badge académique */}
              <div className={styles.experienceBadge}>
                <div className={styles.experienceContent}>
                  <span className={styles.experienceYears}>M1</span>
                  <span className={styles.experienceText}>
                    Ingénierie<br/>Logicielle & IA
                  </span>
                </div>
              </div>
            </div>

            {/* Stack technique avec icônes */}
            <div className={styles.techStackVisual}>
              <h3 className={styles.techStackTitle}>Stack Technique</h3>
              <div className={styles.techGrid}>
                {techStack.map((tech, index) => (
                  <div 
                    key={index} 
                    className={styles.techCard}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <span className={styles.techIcon}>{tech.icon}</span>
                    <div className={styles.techInfo}>
                      <span className={styles.techName}>{tech.name}</span>
                      <div className={styles.skillBar}>
                        <div 
                          className={styles.skillLevel}
                          style={{ 
                            width: tech.level === 'Avancé' ? '85%' : 
                                   tech.level === 'Intermédiaire' ? '65%' : '40%'
                          }}
                        ></div>
                      </div>
                      <span className={styles.techLevel}>{tech.level}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Objectifs académiques */}
            <div className={styles.academicGoals}>
              <h4 className={styles.goalsTitle}>🎯 Objectifs 2024</h4>
              <ul className={styles.goalsList}>
                <li>✅ Masteriser Python & TensorFlow</li>
                <li>🔜 Stage en R&D IA</li>
                <li>📘 Projet de recherche ML</li>
                <li>🌍 Contribuer à l'Open Source</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className={styles.scrollIndicator} onClick={scrollToProjects}>
          <div className={styles.mouse}>
            <div className={styles.wheel}></div>
          </div>
          <span className={styles.scrollText}>Explorer mon portfolio</span>
        </div>
      </div>

      {/* Floating code elements */}
      <div className={styles.floatingElements}>
        {[...Array(15)].map((_, i) => (
          <div 
            key={i} 
            className={styles.codeElement}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          >
            {['{', '}', '[', ']', '(', ')', ';', '=', 'def', 'class', 'import'].map((char, idx) => (
              <span key={idx} className={styles.codeChar}>{char}</span>
            ))}
          </div>
        ))}
      </div>

      {/* Terminal-style footer */}
      <div className={styles.terminalFooter}>
        <div className={styles.terminalOutput}>
          <span className={styles.outputLine}>
            <span className={styles.outputPrompt}>~$</span> whoami
          </span>
          <span className={styles.outputLine}>
            <span className={styles.outputText}>dimbinilaina_manda</span>
          </span>
          <span className={styles.outputLine}>
            <span className={styles.outputPrompt}>~$</span> status --academic
          </span>
          <span className={styles.outputLine}>
            <span className={styles.outputText}>📚 Master 1 IA • 🚀 En formation • 🔍 Recherche de stage</span>
          </span>
        </div>
      </div>
    </section>
  );
}