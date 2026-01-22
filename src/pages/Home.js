import React, { useEffect, useState } from "react";
import styles from "../styles/Home.module.css";

export default function Home() {
  const [typedText, setTypedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const roles = ["Junior Full-Stack Engineer", "Solution Architect", "Tech Lead", "DevOps"];
  const currentRole = roles[Math.floor(currentIndex / 2) % roles.length];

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
    // Créer un lien pour télécharger le CV
    const link = document.createElement('a');
    link.href = './manda.pdf';
    link.download = 'Dimbinilaina_Manda_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Notification
    console.log("CV téléchargé !");
  };

  const stats = [
    { value: "2+", label: "Années d'Expertise" },
    { value: "5+", label: "Projets Complexes" },
    { value: "80,9%", label: "Satisfaction Client" },
    { value: "8+", label: "Technologies Maîtrisées" },
  ];

  const techStack = [
    { name: "React", level: "Avancé" },
    { name: "TypeScript", level: "Avancé" },
    { name: "Node.js", level: "Avancé" },
    { name: "MySql", level: "Avancé" },
    { name: "PHP", level: "Avancé" },
    { name: "PostgreSQL", level: "Expert" },
    { name: "Python", level: "Avancé" },
    { name: "C++", level: "Avancé" },
  ];

  return (
    <section className={styles.heroSection} id="hero">
      {/* Background Effects */}
      <div className={styles.backgroundElements}>
        <div className={styles.gradientOrb1}></div>
        <div className={styles.gradientOrb2}></div>
        <div className={styles.gradientOrb3}></div>
        <div className={styles.gridOverlay}></div>
      </div>

      <div className={styles.container}>
        <div className={styles.heroLayout}>
          {/* Colonne gauche: Contenu */}
          <div className={styles.heroContent}>
            {/* Badge d'introduction */}
            <div className={styles.introBadge}>
              <span className={styles.badgeDot}></span>
              Disponible pour des missions stratégiques
            </div>

            {/* Titre principal */}
            <div className={styles.titleContainer}>
              <h1 className={styles.preTitle}>Bonjour, je suis</h1>
              <div className={styles.mainTitleWrapper}>
                <h1 className={styles.mainTitle}>
                  <span className={styles.nameHighlight}>DIMBINILAINA Manda Ny Ony Liantsoa</span>
                </h1>
                <div className={styles.titleLine}></div>
              </div>
              
              {/* Typing Animation */}
              <div className={styles.roleContainer}>
                <span className={styles.rolePrefix}>//</span>
                <h2 className={styles.roleTitle}>
                  <span className={styles.typedText}>{typedText}</span>
                  <span className={styles.cursor}>|</span>
                </h2>
              </div>
            </div>

            {/* Description */}
            <p className={styles.description}>
              Je suis un <span className={styles.highlight}>développeur senior Full-Stack</span> et 
              <span className={styles.highlight}> architecte logiciel</span> passionné par la création 
              de solutions scalables et performantes. Avec une expertise approfondie dans le développement 
              d'applications web modernes et des architectures cloud, je transforme des idées complexes 
              en produits robustes et efficaces.
            </p>

            {/* Boutons d'action */}
            <div className={styles.buttonGroup}>
              <button 
                className={`${styles.ctaButton} ${styles.primaryButton}`} 
                onClick={scrollToProjects}
              >
                <span className={styles.buttonContent}>
                  Voir mes réalisations
                  <svg className={styles.buttonArrow} viewBox="0 0 24 24">
                    <path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/>
                  </svg>
                </span>
                <span className={styles.buttonGlow}></span>
              </button>
              
              <button 
                className={`${styles.ctaButton} ${styles.secondaryButton}`} 
                onClick={downloadCV}
              >
                <span className={styles.buttonContent}>
                  <svg className={styles.downloadIcon} viewBox="0 0 24 24">
                    <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
                  </svg>
                  Télécharger mon CV
                </span>
              </button>
            </div>

            {/* Stats */}
            <div className={styles.statsGrid}>
              {stats.map((stat, index) => (
                <div key={index} className={styles.statItem}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>

            {/* Tech stack badges */}
            <div className={styles.techStack}>
              <div className={styles.techLabel}>Expertises Techniques:</div>
              <div className={styles.techBadges}>
                {techStack.map((tech, index) => (
                  <span key={index} className={styles.techBadge}>
                    {tech.name}
                    <span className={styles.techLevel}>{tech.level}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Colonne droite: Photo */}
          <div className={styles.heroImage}>
            <div className={styles.imageContainer}>
              <div className={styles.imageWrapper}>
                <img 
                  src="./manda1.png" 
                  alt="Dimbinilaina Manda - junior Developer"
                  className={styles.profileImage}
                />
                <div className={styles.imageGlow}></div>
                <div className={styles.imageBadge}>
                  <span className={styles.badgeIcon}>💻</span>
                  <span className={styles.badgeText}>En ligne</span>
                </div>
              </div>
              
              {/* Badge d'expérience flottant */}
              <div className={styles.experienceBadge}>
                <div className={styles.experienceContent}>
                  <span className={styles.experienceYears}>2+</span>
                  <span className={styles.experienceText}>
                    Années<br/>d'Expertise
                  </span>
                </div>
              </div>

              {/* Badge de certification */}
              <div className={styles.certificationBadge}>
                <div className={styles.certificationContent}>
                  <span className={styles.certIcon}>🏆</span>
                  <div className={styles.certInfo}>
                    <span className={styles.certTitle}>Certifié</span>
                    <span className={styles.certSubtitle}>Full-Stack Dev</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Infos complémentaires */}
            <div className={styles.profileInfo}>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>🎓</span>
                <span className={styles.infoText}>Master 1 en Informatique</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>💼</span>
                <span className={styles.infoText}>Junior Developer</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className={styles.scrollIndicator}>
          <div className={styles.mouse}>
            <div className={styles.wheel}></div>
          </div>
          <span className={styles.scrollText}>Explorer mes compétences</span>
        </div>
      </div>

      {/* Floating particles */}
      <div className={styles.floatingParticles}>
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className={styles.particle}
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          ></div>
        ))}
      </div>
    </section>
  );
}