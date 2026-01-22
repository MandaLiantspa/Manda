import React from "react";
import { 
  FaGraduationCap, 
  FaBook,
  FaMapMarkerAlt, 
  FaEnvelope, 
  FaClock,
  FaReact,
  FaJsSquare,
  FaHtml5,
  FaCss3Alt,
  FaPhp,
  FaNodeJs,
  FaPython,
  FaDatabase,
  FaGitAlt,
  FaTools,
  FaGlobe,
  FaRocket,
  FaChartLine,
  FaHandshake,
  FaBullseye
} from "react-icons/fa";
import { 
  SiMysql,
  SiPostgresql,
  SiApache,
  SiVercel,
  SiBootstrap
} from "react-icons/si";
import styles from "../styles/About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={styles.container}>
        
        {/* En-tête avec numérotation professionnelle */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>03.</span>
          <h1 className={styles.title}>
            <span className={styles.titleHighlight}>Expertise</span> & Parcours
          </h1>
          <div className={styles.titleLine}></div>
        </div>

        {/* Structure en deux colonnes */}
        <div className={styles.contentGrid}>
          
          {/* Colonne gauche : Introduction et Philosophie */}
          <div className={styles.introColumn}>
            <div className={styles.introCard}>
              <h2 className={styles.subtitle}>
                Développeur Full-Stack Passionné
              </h2>
              <p className={styles.description}>
                Avec 2 ans d'expérience en développement web, je combine créativité et rigueur technique 
                pour créer des applications web modernes et performantes. Passionné par l'apprentissage continu, 
                je maîtrise les technologies frontend et backend tout en suivant les meilleures pratiques 
                de développement.
              </p>
              
              {/* Philosophie technique */}
              <div className={styles.philosophy}>
                <h3 className={styles.philosophyTitle}>Philosophie de Travail</h3>
                <div className={styles.philosophyItems}>
                  <div className={styles.philosophyItem}>
                    <div className={styles.philosophyIcon}>✓</div>
                    <span className={styles.philosophyText}>Code Propre & Maintenable</span>
                  </div>
                  <div className={styles.philosophyItem}>
                    <div className={styles.philosophyIcon}>🔄</div>
                    <span className={styles.philosophyText}>Apprentissage Continu</span>
                  </div>
                  <div className={styles.philosophyItem}>
                    <div className={styles.philosophyIcon}>🎯</div>
                    <span className={styles.philosophyText}>Solutions Pragmatiques</span>
                  </div>
                  <div className={styles.philosophyItem}>
                    <div className={styles.philosophyIcon}>🤝</div>
                    <span className={styles.philosophyText}>Collaboration Efficace</span>
                  </div>
                </div>
              </div>

              {/* Parcours éducatif */}
              <div className={styles.education}>
                <h3 className={styles.educationTitle}>Formation & Certification</h3>
                <div className={styles.educationItems}>
                  <div className={styles.educationCard}>
                    <div className={styles.educationIcon}>
                      <FaGraduationCap />
                    </div>
                    <div className={styles.educationContent}>
                      <h4>Licence en Informatique</h4>
                      <p>Université FJKM Ravelojaona</p>
                      <span className={styles.educationYear}>2025</span>
                    </div>
                  </div>
                  <div className={styles.educationCard}>
                    <div className={styles.educationIcon}>
                      <FaBook />
                    </div>
                    <div className={styles.educationContent}>
                      <h4>Auto-formation Intensive</h4>
                      <p>Développement Web Full-Stack</p>
                      <span className={styles.educationYear}>2022 - Présent</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact rapide */}
            <div className={styles.contactCard}>
              <h3 className={styles.contactTitle}>Contact Direct</h3>
              <div className={styles.contactInfo}>
                <a 
                  href="https://maps.google.com/?q=Antananarivo+Ikianja+Ambomangakely"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactItem}
                >
                  <div className={styles.contactIcon}>
                    <FaMapMarkerAlt />
                  </div>
                  <div className={styles.contactDetails}>
                    <strong>Localisation</strong>
                    <p>Antananarivo, Madagascar</p>
                    <small>Ouvert aux opportunités internationales</small>
                  </div>
                </a>
                
                <div className={styles.contactItem}>
                  <div className={styles.contactIcon}>
                    <FaClock />
                  </div>
                  <div className={styles.contactDetails}>
                    <strong>Disponibilité</strong>
                    <p>Immédiate</p>
                    <small>Temps plein ou freelance</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne droite : Compétences et Experience */}
          <div className={styles.skillsColumn}>
            
            {/* Stack technique complète */}
            <div className={styles.skillsCard}>
              <h3 className={styles.skillsTitle}>Expertise Technique</h3>
              
              <div className={styles.skillCategory}>
                <h4 className={styles.categoryTitle}>
                  <span className={styles.categoryIcon}>🎨</span>
                  Frontend & UI/UX
                </h4>
                <div className={styles.skillItems}>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <FaReact className={styles.skillIcon} />
                        <span>React.js</span>
                      </div>
                      <span className={styles.skillPercentage}>85%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '85%'}}></div>
                    </div>
                  </div>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <FaJsSquare className={styles.skillIcon} />
                        <span>JavaScript (ES6+)</span>
                      </div>
                      <span className={styles.skillPercentage}>90%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '90%'}}></div>
                    </div>
                  </div>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <FaHtml5 className={styles.skillIcon} />
                        <span>HTML5</span>
                      </div>
                      <span className={styles.skillPercentage}>95%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '95%'}}></div>
                    </div>
                  </div>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <FaCss3Alt className={styles.skillIcon} />
                        <span>CSS3 / SCSS</span>
                      </div>
                      <span className={styles.skillPercentage}>95%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '95%'}}></div>
                    </div>
                  </div>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <SiBootstrap className={styles.skillIcon} />
                        <span>Bootstrap</span>
                      </div>
                      <span className={styles.skillPercentage}>80%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '80%'}}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.skillCategory}>
                <h4 className={styles.categoryTitle}>
                  <span className={styles.categoryIcon}>⚙️</span>
                  Backend & Logique Métier
                </h4>
                <div className={styles.skillItems}>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <FaPhp className={styles.skillIcon} />
                        <span>PHP</span>
                      </div>
                      <span className={styles.skillPercentage}>85%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '85%'}}></div>
                    </div>
                  </div>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <FaNodeJs className={styles.skillIcon} />
                        <span>Node.js</span>
                      </div>
                      <span className={styles.skillPercentage}>60%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '60%'}}></div>
                    </div>
                  </div>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <FaPython className={styles.skillIcon} />
                        <span>Python</span>
                      </div>
                      <span className={styles.skillPercentage}>70%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '70%'}}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.skillCategory}>
                <h4 className={styles.categoryTitle}>
                  <span className={styles.categoryIcon}>🗄️</span>
                  Base de Données
                </h4>
                <div className={styles.skillItems}>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <SiMysql className={styles.skillIcon} />
                        <span>MySQL</span>
                      </div>
                      <span className={styles.skillPercentage}>90%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '90%'}}></div>
                    </div>
                  </div>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <SiPostgresql className={styles.skillIcon} />
                        <span>PostgreSQL</span>
                      </div>
                      <span className={styles.skillPercentage}>50%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '50%'}}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.skillCategory}>
                <h4 className={styles.categoryTitle}>
                  <span className={styles.categoryIcon}>🛠️</span>
                  Outils & DevOps
                </h4>
                <div className={styles.skillItems}>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <FaGitAlt className={styles.skillIcon} />
                        <span>Git / GitHub</span>
                      </div>
                      <span className={styles.skillPercentage}>70%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '70%'}}></div>
                    </div>
                  </div>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <FaTools className={styles.skillIcon} />
                        <span>WAMP / XAMPP</span>
                      </div>
                      <span className={styles.skillPercentage}>80%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '80%'}}></div>
                    </div>
                  </div>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <SiApache className={styles.skillIcon} />
                        <span>Apache</span>
                      </div>
                      <span className={styles.skillPercentage}>80%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '80%'}}></div>
                    </div>
                  </div>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <SiVercel className={styles.skillIcon} />
                        <span>Vercel</span>
                      </div>
                      <span className={styles.skillPercentage}>80%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '80%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Métriques réalistes */}
            <div className={styles.metricsGrid}>
              <div className={styles.metricCard}>
                <div className={styles.metricValue}>2+</div>
                <div className={styles.metricLabel}>Années d'expérience</div>
                <div className={styles.metricBar}></div>
              </div>
              <div className={styles.metricCard}>
                <div className={styles.metricValue}>5+</div>
                <div className={styles.metricLabel}>Projets réalisés</div>
                <div className={styles.metricBar}></div>
              </div>
              <div className={styles.metricCard}>
                <div className={styles.metricValue}>8+</div>
                <div className={styles.metricLabel}>Technologies</div>
                <div className={styles.metricBar}></div>
              </div>
              <div className={styles.metricCard}>
                <div className={styles.metricValue}>100%</div>
                <div className={styles.metricLabel}>Engagement</div>
                <div className={styles.metricBar}></div>
              </div>
            </div>

          </div>
        </div>

        {/* Objectifs professionnels */}
        <div className={styles.goalsSection}>
          <h3 className={styles.goalsTitle}>Objectifs & Aspirations</h3>
          <div className={styles.goalsGrid}>
            <div className={styles.goalCard}>
              <div className={styles.goalIcon}>
                <FaBullseye />
              </div>
              <h4>Architecture Scalable</h4>
              <p>Concevoir des architectures robustes et évolutives pour des projets à grande échelle</p>
            </div>
            <div className={styles.goalCard}>
              <div className={styles.goalIcon}>
                <FaRocket />
              </div>
              <h4>Innovation Technique</h4>
              <p>Explorer et implémenter les dernières technologies et bonnes pratiques du secteur</p>
            </div>
            <div className={styles.goalCard}>
              <div className={styles.goalIcon}>
                <FaHandshake />
              </div>
              <h4>Collaboration Expert</h4>
              <p>Travailler avec des équipes agiles et contribuer à des projets innovants</p>
            </div>
            <div className={styles.goalCard}>
              <div className={styles.goalIcon}>
                <FaChartLine />
              </div>
              <h4>Croissance Continue</h4>
              <p>Évoluer vers des rôles de lead technique et mentorat junior</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className={styles.ctaSection}>
          <p className={styles.ctaText}>
            Prêt à transformer vos idées en solutions numériques performantes ?
          </p>
          <a 
            href="https://wa.me/+261389893867" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.ctaButton}
          >
            Discutons de votre projet
            <span className={styles.ctaArrow}>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}