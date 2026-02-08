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
  FaBullseye,
  FaCar,
  FaShieldAlt,
  FaTrophy,
  FaAward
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
            <span className={styles.titleHighlight}>Profil</span> & Compétences
          </h1>
          <div className={styles.titleLine}></div>
        </div>

        {/* Structure en deux colonnes */}
        <div className={styles.contentGrid}>
          
          {/* Colonne gauche : Introduction et Philosophie */}
          <div className={styles.introColumn}>
            <div className={styles.introCard}>
              <h2 className={styles.subtitle}>
                Étudiant Master IA & Développeur Full-Stack
              </h2>
              <p className={styles.description}>
                Actuellement en Master 1 d'Ingénierie Logicielle et Intelligence Artificielle, 
                je combine théorie académique et pratique technique pour développer des solutions 
                innovantes. Passionné par le développement web et l'IA, je cherche à appliquer 
                mes connaissances dans des projets concrets tout en continuant à apprendre les 
                technologies émergentes.
              </p>
              
              {/* Philosophie technique */}
              <div className={styles.philosophy}>
                <h3 className={styles.philosophyTitle}>Philosophie de Travail</h3>
                <div className={styles.philosophyItems}>
                  <div className={styles.philosophyItem}>
                    <div className={styles.philosophyIcon}>🧠</div>
                    <span className={styles.philosophyText}>Apprentissage Continu</span>
                  </div>
                  <div className={styles.philosophyItem}>
                    <div className={styles.philosophyIcon}>🔬</div>
                    <span className={styles.philosophyText}>Recherche & Innovation</span>
                  </div>
                  <div className={styles.philosophyItem}>
                    <div className={styles.philosophyIcon}>🎯</div>
                    <span className={styles.philosophyText}>Solutions Pragmatiques</span>
                  </div>
                  <div className={styles.philosophyItem}>
                    <div className={styles.philosophyIcon}>🤝</div>
                    <span className={styles.philosophyText}>Collaboration Active</span>
                  </div>
                </div>
              </div>

              {/* Parcours éducatif et certifications */}
              <div className={styles.education}>
                <h3 className={styles.educationTitle}>Formation & Certifications</h3>
                <div className={styles.educationItems}>
                  <div className={styles.educationCard}>
                    <div className={styles.educationIcon}>
                      <FaGraduationCap />
                    </div>
                    <div className={styles.educationContent}>
                      <h4>Master 1 en Ingénierie Logicielle & IA</h4>
                      <p>Science d'Ingénieur Logiciel et Intelligence Artificielle</p>
                      <span className={styles.educationYear}>2026 - En cours</span>
                    </div>
                  </div>
                  <div className={styles.educationCard}>
                    <div className={styles.educationIcon}>
                      <FaBook />
                    </div>
                    <div className={styles.educationContent}>
                      <h4>Auto-formation Intensive</h4>
                      <p>Développement Web Full-Stack & Data Science</p>
                      <span className={styles.educationYear}>2026 - Présent</span>
                    </div>
                  </div>
                  
                  {/* Certification Cyber Swat Madagascar */}
                  <div className={styles.educationCard}>
                    <div className={styles.educationIcon}>
                      <FaTrophy />
                    </div>
                    <div className={styles.educationContent}>
                      <h4>Cyber Swat Madagascar - Winning Team</h4>
                      <p>2ème Position - UMBREAKABLE OSINT 101 Challenge</p>
                      <span className={styles.educationYear}>2023</span>
                      <div className={styles.certificationBadge}>
                        <FaAward className={styles.badgeIcon} />
                        <span>Certification Cybersécurité</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Permis de conduire */}
                  <div className={styles.educationCard}>
                    <div className={styles.educationIcon}>
                      <FaCar />
                    </div>
                    <div className={styles.educationContent}>
                      <h4>Permis de Conduire Catégorie A</h4>
                      <p>Permis moto - Mobilité garantie</p>
                      <span className={styles.educationYear}>2025</span>
                      <div className={styles.licenseBadge}>
                        <span>Catégorie A</span>
                      </div>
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
                    <p>Lot 17A Ikianja Ambomangakely, Antananarivo</p>
                    <small>Mobile et disponible</small>
                  </div>
                </a>
                
                <div className={styles.contactItem}>
                  <div className={styles.contactIcon}>
                    <FaClock />
                  </div>
                  <div className={styles.contactDetails}>
                    <strong>Disponibilité</strong>
                    <p>Recherche de stage Master 1 IA</p>
                    <small>Stage R&D, Développement IA, Web</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne droite : Compétences et Experience */}
          <div className={styles.skillsColumn}>
            
            {/* Stack technique complète */}
            <div className={styles.skillsCard}>
              <h3 className={styles.skillsTitle}>Stack Technique</h3>
              
              <div className={styles.skillCategory}>
                <h4 className={styles.categoryTitle}>
                  <span className={styles.categoryIcon}>🧠</span>
                  Intelligence Artificielle & Data
                </h4>
                <div className={styles.skillItems}>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <FaPython className={styles.skillIcon} />
                        <span>Python (IA/ML)</span>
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
                        <FaTools className={styles.skillIcon} />
                        <span>TensorFlow / PyTorch</span>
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
                        <FaDatabase className={styles.skillIcon} />
                        <span>Data Processing</span>
                      </div>
                      <span className={styles.skillPercentage}>75%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '75%'}}></div>
                    </div>
                  </div>
                  <div className={styles.skillItem}>
                    <div className={styles.skillHeader}>
                      <div className={styles.skillName}>
                        <FaChartLine className={styles.skillIcon} />
                        <span>Data Visualization</span>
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
                        <span>Python (Backend)</span>
                      </div>
                      <span className={styles.skillPercentage}>75%</span>
                    </div>
                    <div className={styles.skillBar}>
                      <div className={styles.skillLevel} style={{width: '75%'}}></div>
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

            {/* Métriques académiques */}
            <div className={styles.metricsGrid}>
              <div className={styles.metricCard}>
                <div className={styles.metricValue}>Master 1</div>
                <div className={styles.metricLabel}>Ingénierie Logicielle & IA</div>
                <div className={styles.metricBar}></div>
              </div>
              <div className={styles.metricCard}>
                <div className={styles.metricValue}>7+</div>
                <div className={styles.metricLabel}>Projets Académiques</div>
                <div className={styles.metricBar}></div>
              </div>
              <div className={styles.metricCard}>
                <div className={styles.metricValue}>15+</div>
                <div className={styles.metricLabel}>Technologies Explorées</div>
                <div className={styles.metricBar}></div>
              </div>
              <div className={styles.metricCard}>
                <div className={styles.metricValue}>2</div>
                <div className={styles.metricLabel}>Certifications</div>
                <div className={styles.metricBar}></div>
              </div>
            </div>

          </div>
        </div>

        {/* Objectifs académiques et professionnels */}
        <div className={styles.goalsSection}>
          <h3 className={styles.goalsTitle}>Objectifs Académiques & Professionnels</h3>
          <div className={styles.goalsGrid}>
            <div className={styles.goalCard}>
              <div className={styles.goalIcon}>
                <FaBullseye />
              </div>
              <h4>Stage R&D en IA</h4>
              <p>Trouver un stage de Master 1 dans la recherche et développement en Intelligence Artificielle</p>
            </div>
            <div className={styles.goalCard}>
              <div className={styles.goalIcon}>
                <FaRocket />
              </div>
              <h4>Projet de Recherche ML</h4>
              <p>Développer un projet de recherche en Machine Learning appliqué pour mon Master</p>
            </div>
            <div className={styles.goalCard}>
              <div className={styles.goalIcon}>
                <FaHandshake />
              </div>
              <h4>Collaboration Industrielle</h4>
              <p>Travailler avec des entreprises sur des projets concrets en IA et développement web</p>
            </div>
            <div className={styles.goalCard}>
              <div className={styles.goalIcon}>
                <FaChartLine />
              </div>
              <h4>Expertise Technique</h4>
              <p>Approfondir mes compétences en Deep Learning et MLOps pour l'année prochaine</p>
            </div>
          </div>
        </div>

        {/* CTA pour stage */}
        <div className={styles.ctaSection}>
          <p className={styles.ctaText}>
            Vous recherchez un stagiaire passionné par l'IA et le développement web ?
          </p>
          <a 
            href="https://wa.me/+261389893867" 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.ctaButton}
          >
            Discutons d'un stage
            <span className={styles.ctaArrow}>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}