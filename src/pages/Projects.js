import React, { useState } from "react";
import styles from "../styles/Projects.module.css";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Création d’une plateforme web pour la promotion et l’optimisation des services d’assurance : Cas assurance Ny Havana Ambatondrazaka ",
      description: "Architecture et développement d'une plateforme SaaS complète pour l'assurance digitale, avec gestion des polices, paiements en ligne et tableau de bord analytique en temps réel.",
      longDescription: "Migration d'un système legacy vers une architecture microservices avec React frontend et Node.js backend. Implémentation de l'authentification JWT, paiements sécurisés Stripe, et dashboard de business intelligence.",
      image: "./image1.png",
      tags: ["React", "PHP", "MySQL", "WAMP64", "API"],
      category: "fullstack",
      year: "2025",
      github: "",
      demo: "",
      client: "Assurance Ny Havana Ambatondrazaka",
      role: "Lead Developer & Architect",
      metrics: {
        performance: "+40%",
        users: "5K+",
        uptime: "90.9%"
      }
    },
    {
      id: 2,
      title: "Système de gestion de parc informatique ",
      description: "Gestion simplifiée du parc informatique d’une organisation.",
      longDescription: "Application web centralisant les équipements et leur suivi, pour une maintenance et une gestion optimisées." ,
      image: "./park.png",
      tags: ["HTML", "Css", "PHP", "Mysql"],
      category: "backend et frontend",
      year: "2023",
      github: "",
      demo: null,
      client: "projet etudiant universitaire",
      role: "Architect",
      metrics: {
      assets: "150+ équipements",
      efficiency: "+50% gestion optimisée",
      incidents: "-70% pannes non suivies"

      }
    },
    {
      id: 3,
      title: "Système de Gestion Scolaire",
      description: "Plateforme unifiée de gestion administrative pour établissements scolaires avec module parents, enseignants et administration.",
      longDescription: "Conception d'une architecture scalable capable de gérer 10K+ utilisateurs simultanés. Features : bulletins numériques, emploi du temps dynamique, communication parent-école, et analytics éducatifs.",
      image: "./ge.png",
      tags: ["PHP", "HTML", "Css", "MySQL", "WAMP", "WebSocket"],
      category: "fullstack",
      year: "2024",
      github: null,
      demo: "",
      client: "Réseau de Lycées",
      role: "Full-Stack Developer & Consultant",
      metrics: {
        schools: "3+",
        users: "10K+",
        satisfaction: "95%"
      }
    },
    {
      id: 6,
      title: "E-commerce Platform Analytics Suite",
      description: "Suite analytique pour plateforme e-commerce, en cours de développement, visant à améliorer le pricing et les recommandations.",
      longDescription: "Projet en cours : mise en place d’un système de collecte et traitement des données en temps réel, avec l’objectif d’implémenter des modèles analytiques pour optimiser les ventes et le marketing.",
      image: "./E.png",
      tags: ["Python", "Apache Spark", "Airflow", "React", "D3.js", "TensorFlow"],
      category: "data",
      year: "2026",
      github: "",
      demo: null,
      client: "Personnel",
      role: "Data Engineer & Frontend Lead",
      metrics: {
      revenue: "En cours",
      conversion: "En cours",
      dataPoints: "Collecte en cours"
      }
    }
  ];

  const categories = [
    { id: "all", label: "Tous les projets", count: projects.length },
    { id: "fullstack", label: "Full-Stack", count: projects.filter(p => p.category === "fullstack").length },
    { id: "backend", label: "Backend & API", count: projects.filter(p => p.category === "backend").length },
    { id: "mobile", label: "Mobile", count: projects.filter(p => p.category === "mobile").length },
    { id: "data", label: "Data & AI", count: projects.filter(p => p.category === "data").length }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className={styles.projectsSection}>
      <div className={styles.container}>
        
        {/* En-tête avec animation */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>02.</span>
          <h1 className={styles.title}>
            <span className={styles.titleHighlight}>Réalisations</span> & Cas d'études
          </h1>
          <div className={styles.titleLine}></div>
        </div>

        <p className={styles.sectionDescription}>
          Sélection de projets d'architecture logicielle à grande échelle, 
          illustrant mon expertise en conception de systèmes scalables et maintenables.
        </p>

        {/* Filtres */}
        <div className={styles.filterContainer}>
          <div className={styles.filters}>
            {categories.map(category => (
              <button
                key={category.id}
                className={`${styles.filterBtn} ${activeFilter === category.id ? styles.active : ''}`}
                onClick={() => setActiveFilter(category.id)}
              >
                {category.label}
                <span className={styles.filterCount}>{category.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grille de projets */}
        <div className={styles.projectsGrid}>
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              className={styles.projectCard}
              onMouseEnter={() => setSelectedProject(project.id)}
              onMouseLeave={() => setSelectedProject(null)}
            >
              {/* Overlay d'image avec effet */}
              <div className={styles.imageContainer}>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className={styles.projectImg} 
                />
                <div className={styles.imageOverlay}>
                  <div className={styles.yearBadge}>{project.year}</div>
                  <div className={styles.metricsPreview}>
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div key={key} className={styles.metric}>
                        <span className={styles.metricValue}>{value}</span>
                        <span className={styles.metricLabel}>{key}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contenu du projet */}
              <div className={styles.projectContent}>
                <div className={styles.projectHeader}>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <div className={styles.projectRole}>{project.role}</div>
                </div>
                
                <p className={styles.projectDescription}>{project.description}</p>
                
                <div className={styles.projectTags}>
                  {project.tags.map((tag, index) => (
                    <span key={index} className={styles.tag}>{tag}</span>
                  ))}
                </div>

                <div className={styles.projectFooter}>
                  <div className={styles.projectClient}>
                    <span className={styles.clientLabel}>Client:</span>
                    <span className={styles.clientName}>{project.client}</span>
                  </div>
                  
                  <div className={styles.projectLinks}>
                    {project.github && (
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={styles.linkIcon}
                        title="Code source"
                      >
                        <svg className={styles.icon} viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                      </a>
                    )}
                    
                    {project.demo && (
                      <a 
                        href={project.demo} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={styles.linkIcon}
                        title="Live Demo"
                      >
                        <svg className={styles.icon} viewBox="0 0 24 24">
                          <path d="M14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3m-2 16H5V5h7V3H5c-1.11 0-2 .89-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7z"/>
                        </svg>
                      </a>
                    )}
                    
                    <button 
                      className={styles.detailsBtn}
                      onClick={() => setSelectedProject(project.id)}
                    >
                      Details
                      <svg className={styles.arrowIcon} viewBox="0 0 24 24">
                        <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats globales */}
        <div className={styles.globalStats}>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>2+</span>
            <span className={styles.statLabel}>Projets livrés</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>2+</span>
            <span className={styles.statLabel}>Années d'expérience</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>80.9%</span>
            <span className={styles.statLabel}>Satisfaction client</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>8+</span>
            <span className={styles.statLabel}>Technologies maîtrisées</span>
          </div>
        </div>

        {/* Modal pour détails projet (simplifié) */}
        {selectedProject && (
          <div className={styles.projectModal}>
            <div className={styles.modalContent}>
              <button 
                className={styles.closeModal}
                onClick={() => setSelectedProject(null)}
              >
                ×
              </button>
              <h2>{projects.find(p => p.id === selectedProject)?.title}</h2>
              <p>{projects.find(p => p.id === selectedProject)?.longDescription}</p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}