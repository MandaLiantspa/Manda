import React, { useState, useEffect } from "react";
import styles from "../styles/Projects.module.css";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Ajout des nouveaux projets
  const projects = [
    {
      id: 1,
      title: "Création d'une plateforme web pour l'assurance Ny Havana Ambatondrazaka",
      shortDescription: "Plateforme complète de gestion d'assurance avec Python backend et interface web moderne.",
      description: "Architecture et développement d'une plateforme SaaS complète pour l'assurance digitale, avec gestion des polices, paiements en ligne et tableau de bord analytique en temps réel.",
      longDescription: `
        <h3>📋 Contexte du Projet</h3>
        <p>Migration d'un système legacy papier vers une solution digitale complète pour l'assurance Ny Havana Ambatondrazaka. Le projet visait à moderniser la gestion des polices d'assurance et améliorer l'expérience client.</p>
        
        <h3>🚀 Fonctionnalités Principales</h3>
        <ul>
          <li><strong>Gestion des polices d'assurance</strong> : Création, modification et suivi des contrats</li>
          <li><strong>Système de paiement intégré</strong> : Paiements sécurisés en ligne</li>
          <li><strong>Tableau de bord analytique</strong> : Statistiques en temps réel sur les ventes et réclamations</li>
          <li><strong>Espace client personnalisé</strong> : Accès aux documents et historique</li>
          <li><strong>Module de réclamations</strong> : Suivi automatisé des dossiers</li>
        </ul>
        
        <h3>🛠️ Stack Technique</h3>
        <div class="tech-stack">
          <span class="tech-item">Python (Django)</span>
          <span class="tech-item">React TypeScript</span>
          <span class="tech-item">PostgreSQL</span>
          <span class="tech-item">Docker</span>
          <span class="tech-item">REST API</span>
          <span class="tech-item">JWT Authentication</span>
        </div>
        
        <h3>📈 Résultats Concrets</h3>
        <ul>
          <li><strong>+40%</strong> d'efficacité opérationnelle</li>
          <li><strong>5000+</strong> utilisateurs actifs</li>
          <li><strong>90.9%</strong> de satisfaction client</li>
          <li>Réduction de <strong>60%</strong> du temps de traitement des réclamations</li>
        </ul>
      `,
      image: "./image1.png",
      tags: ["Python", "React", "TypeScript", "PostgreSQL", "Docker", "API"],
      category: "fullstack",
      year: "2025",
      github: "#",
      demo: "#",
      client: "Assurance Ny Havana Ambatondrazaka",
      role: "Lead Developer & Architect",
      metrics: {
        performance: "+40%",
        users: "5K+",
        uptime: "90.9%"
      },
      status: "Terminé",
      teamSize: "2 développeurs",
      duration: "6 mois"
    },
    {
      id: 2,
      title: "Portfolio Client Gestionnaire - React TypeScript",
      shortDescription: "Application web moderne pour la gestion de portfolio d'investissement.",
      description: "Plateforme complète de gestion de portfolios avec dashboards interactifs et analyse de marché.",
      longDescription: `
        <h3>🎯 Objectif du Projet</h3>
        <p>Développement d'une application web permettant aux gestionnaires de fortune de suivre et analyser leurs portfolios d'investissement en temps réel.</p>
        
        <h3>✨ Fonctionnalités Clés</h3>
        <ul>
          <li><strong>Dashboard interactif</strong> : Visualisation des performances en temps réel</li>
          <li><strong>Gestion multi-portfolios</strong> : Création et suivi de plusieurs portfolios</li>
          <li><strong>Analyse technique</strong> : Outils d'analyse graphique et indicateurs</li>
          <li><strong>Alertes personnalisées</strong> : Notifications sur les mouvements de marché</li>
          <li><strong>Rapports automatisés</strong> : Génération de rapports périodiques</li>
        </ul>
        
        <h3>💻 Technologies Utilisées</h3>
        <div class="tech-stack">
          <span class="tech-item">React 18</span>
          <span class="tech-item">TypeScript</span>
          <span class="tech-item">Redux Toolkit</span>
          <span class="tech-item">Chart.js</span>
          <span class="tech-item">Material-UI</span>
          <span class="tech-item">Firebase</span>
        </div>
        
        <h3>🚀 Défis Techniques</h3>
        <ul>
          <li>Intégration d'API financières en temps réel</li>
          <li>Gestion de données sensibles avec chiffrement</li>
          <li>Optimisation des performances pour des calculs complexes</li>
          <li>Interface responsive adaptée aux tablettes et desktop</li>
        </ul>
      `,
      image: "./faby.png",
      tags: ["React", "TypeScript", "Redux", "Chart.js", "Firebase", "Material-UI"],
      category: "frontend",
      year: "2024",
      github: "#",
      demo: "#",
      client: "Client Privé",
      role: "Frontend Developer",
      metrics: {
        performance: "95%",
        users: "50+",
        satisfaction: "98%"
      },
      status: "Terminé",
      teamSize: "Solo",
      duration: "3 mois"
    },
    {
      id: 3,
      title: "Portfolio Client Agronomie - React TypeScript",
      shortDescription: "Solution digitale pour la gestion de fermes et l'analyse agricole.",
      description: "Application web pour optimiser la production agricole avec suivi des cultures et météo.",
      longDescription: `
        <h3>🌱 Contexte Agricole</h3>
        <p>Développement d'une plateforme pour les agriculteurs modernes permettant de gérer leurs fermes, analyser les rendements et optimiser les ressources.</p>
        
        <h3>🌾 Fonctionnalités Agricoles</h3>
        <ul>
          <li><strong>Gestion des parcelles</strong> : Suivi détaillé de chaque zone de culture</li>
          <li><strong>Calendrier agricole</strong> : Planification des semis et récoltes</li>
          <li><strong>Suivi météo intégré</strong> : Données météorologiques en temps réel</li>
          <li><strong>Analyse des rendements</strong> : Comparaison historique des productions</li>
          <li><strong>Gestion des stocks</strong> : Inventaire des semences et produits</li>
          <li><strong>Rapports exportables</strong> : Données pour les subventions et analyses</li>
        </ul>
        
        <h3>🛠️ Architecture Technique</h3>
        <div class="tech-stack">
          <span class="tech-item">React TypeScript</span>
          <span class="tech-item">Leaflet Maps</span>
          <span class="tech-item">Chart.js</span>
          <span class="tech-item">Node.js API</span>
          <span class="tech-item">MongoDB</span>
          <span class="tech-item">Docker</span>
        </div>
        
        <h3>📊 Impact Agricole</h3>
        <ul>
          <li><strong>+25%</strong> d'optimisation des ressources</li>
          <li><strong>-30%</strong> de gaspillage d'eau</li>
          <li><strong>100+</strong> agriculteurs utilisateurs</li>
          <li><strong>95%</strong> de satisfaction utilisateur</li>
        </ul>
      `,
      image: "./mahel.png",
      tags: ["React", "TypeScript", "Leaflet", "Node.js", "MongoDB", "Docker"],
      category: "fullstack",
      year: "2024",
      github: "#",
      demo: "#",
      client: "Coopérative Agricole",
      role: "Full-Stack Developer",
      metrics: {
        optimization: "+25%",
        users: "100+",
        satisfaction: "95%"
      },
      status: "En production",
      teamSize: "3 développeurs",
      duration: "4 mois"
    },
    {
      id: 4,
      title: "Système de gestion de parc informatique",
      shortDescription: "Gestion simplifiée du parc informatique d'une organisation.",
      description: "Application web centralisant les équipements et leur suivi, pour une maintenance optimisée.",
      longDescription: `
        <h3>💻 Problématique</h3>
        <p>Développement d'une solution pour gérer le parc informatique d'une organisation, du suivi des équipements à la gestion des interventions techniques.</p>
        
        <h3>🔧 Fonctionnalités</h3>
        <ul>
          <li><strong>Inventaire complet</strong> : Suivi de tous les équipements informatiques</li>
          <li><strong>Gestion des interventions</strong> : Suivi des réparations et maintenance</li>
          <li><strong>Alertes automatiques</strong> : Notifications pour les garanties et maintenances</li>
          <li><strong>Rapports d'activité</strong> : Statistiques d'utilisation et coûts</li>
          <li><strong>Interface d'administration</strong> : Gestion des utilisateurs et permissions</li>
        </ul>
        
        <h3>🏗️ Stack Technique</h3>
        <div class="tech-stack">
          <span class="tech-item">HTML/CSS</span>
          <span class="tech-item">PHP</span>
          <span class="tech-item">MySQL</span>
          <span class="tech-item">JavaScript</span>
          <span class="tech-item">Bootstrap</span>
        </div>
        
        <h3>📈 Résultats</h3>
        <ul>
          <li><strong>150+</strong> équipements gérés</li>
          <li><strong>+50%</strong> d'efficacité de gestion</li>
          <li><strong>-70%</strong> de pannes non suivies</li>
          <li>Suivi complet du cycle de vie des équipements</li>
        </ul>
      `,
      image: "./park.png",
      tags: ["HTML", "CSS", "PHP", "MySQL", "Bootstrap"],
      category: "fullstack",
      year: "2023",
      github: "#",
      demo: null,
      client: "Projet Universitaire",
      role: "Développeur Full-Stack",
      metrics: {
        assets: "150+",
        efficiency: "+50%",
        incidents: "-70%"
      },
      status: "Terminé",
      teamSize: "Solo",
      duration: "2 mois"
    },
    {
      id: 5,
      title: "Système de Gestion Scolaire",
      shortDescription: "Plateforme unifiée de gestion administrative pour établissements scolaires.",
      description: "Solution complète avec modules parents, enseignants et administration.",
      longDescription: `
        <h3>🏫 Contexte Éducatif</h3>
        <p>Développement d'une plateforme de gestion scolaire complète pour moderniser l'administration des établissements éducatifs.</p>
        
        <h3>📚 Modules Principaux</h3>
        <ul>
          <li><strong>Module administration</strong> : Gestion des inscriptions, classes et emplois du temps</li>
          <li><strong>Espace enseignants</strong> : Saisie des notes, planning et communication</li>
          <li><strong>Portail parents</strong> : Suivi scolaire, bulletins et absences</li>
          <li><strong>Module finances</strong> : Gestion des frais scolaires et paiements</li>
          <li><strong>Bibliothèque numérique</strong> : Ressources pédagogiques en ligne</li>
        </ul>
        
        <h3>⚙️ Architecture</h3>
        <div class="tech-stack">
          <span class="tech-item">PHP</span>
          <span class="tech-item">HTML/CSS</span>
          <span class="tech-item">MySQL</span>
          <span class="tech-item">JavaScript</span>
          <span class="tech-item">WebSocket</span>
        </div>
        
        <h3>🎓 Impact</h3>
        <ul>
          <li><strong>3+</strong> établissements équipés</li>
          <li><strong>10K+</strong> utilisateurs actifs</li>
          <li><strong>95%</strong> de satisfaction utilisateur</li>
          <li>Réduction de <strong>40%</strong> des tâches administratives</li>
        </ul>
      `,
      image: "./ge.png",
      tags: ["PHP", "HTML", "CSS", "MySQL", "WebSocket"],
      category: "fullstack",
      year: "2024",
      github: null,
      demo: "#",
      client: "Réseau de Lycées",
      role: "Full-Stack Developer",
      metrics: {
        schools: "3+",
        users: "10K+",
        satisfaction: "95%"
      },
      status: "En production",
      teamSize: "2 développeurs",
      duration: "5 mois"
    },
    {
      id: 6,
      title: "E-commerce Analytics Suite",
      shortDescription: "Suite analytique avancée pour plateforme e-commerce.",
      description: "Système de collecte et analyse de données pour optimisation commerciale.",
      longDescription: `
        <h3>📊 Contexte Data</h3>
        <p>Développement d'une suite analytique complète pour une plateforme e-commerce, permettant l'analyse des performances et l'optimisation des stratégies.</p>
        
        <h3>📈 Fonctionnalités Analytics</h3>
        <ul>
          <li><strong>Tracking utilisateur</strong> : Analyse du parcours client</li>
          <li><strong>Dashboard temps réel</strong> : KPI commerciaux en direct</li>
          <li><strong>Prédictions de vente</strong> : Modèles ML pour les prévisions</li>
          <li><strong>Analyse comportementale</strong> : Segmentation des clients</li>
          <li><strong>Rapports automatisés</strong> : Export des données stratégiques</li>
        </ul>
        
        <h3>🧠 Stack Data Science</h3>
        <div class="tech-stack">
          <span class="tech-item">Python</span>
          <span class="tech-item">Apache Spark</span>
          <span class="tech-item">TensorFlow</span>
          <span class="tech-item">Airflow</span>
          <span class="tech-item">React</span>
          <span class="tech-item">D3.js</span>
        </div>
        
        <h3>🎯 Objectifs</h3>
        <ul>
          <li>Augmentation du taux de conversion</li>
          <li>Optimisation du panier moyen</li>
          <li>Réduction du taux d'abandon</li>
          <li>Personnalisation des recommandations</li>
        </ul>
      `,
      image: "./E.png",
      tags: ["Python", "Apache Spark", "Airflow", "React", "D3.js", "TensorFlow"],
      category: "data",
      year: "2026",
      github: "#",
      demo: null,
      client: "Personnel",
      role: "Data Engineer & Frontend Lead",
      metrics: {
        status: "En développement",
        features: "80%",
        mlModels: "3"
      },
      status: "En développement",
      teamSize: "Solo",
      duration: "En cours"
    },
    {
      id: 7,
      title: "UX MandaShop - Site E-commerce",
      shortDescription: "Site e-commerce moderne avec UX optimisée.",
      description: "Boutique en ligne complète avec focus sur l'expérience utilisateur et les performances.",
      longDescription: `
        <h3>🛍️ Projet E-commerce</h3>
        <p>Conception et développement d'un site e-commerce complet avec une attention particulière portée à l'expérience utilisateur et aux performances.</p>
        
        <h3>🌟 Features UX/UI</h3>
        <ul>
          <li><strong>Design responsive</strong> : Adapté à tous les appareils</li>
          <li><strong>Navigation intuitive</strong> : Architecture de l'information optimisée</li>
          <li><strong>Pages produit avancées</strong> : Galeries, zoom, avis</li>
          <li><strong>Panier intelligent</strong> : Suggestions et upsell</li>
          <li><strong>Checkout optimisé</strong> : Processus de paiement simplifié</li>
          <li><strong>Recherche avancée</strong> : Filtres et tri multicritères</li>
        </ul>
        
        <h3>💡 Technologies Frontend</h3>
        <div class="tech-stack">
          <span class="tech-item">HTML5</span>
          <span class="tech-item">CSS3 (Flexbox/Grid)</span>
          <span class="tech-item">JavaScript ES6+</span>
          <span class="tech-item">LocalStorage API</span>
          <span class="tech-item">Responsive Design</span>
          <span class="tech-item">Web Performance</span>
        </div>
        
        <h3>🎨 Design System</h3>
        <ul>
          <li>Palette de couleurs cohérente</li>
          <li>Typography hiérarchisée</li>
          <li>Composants réutilisables</li>
          <li>Animations subtiles</li>
          <li>Micro-interactions</li>
        </ul>
        
        <h3>⚡ Performances</h3>
        <ul>
          <li><strong>95+</strong> score Lighthouse</li>
          <li><strong>< 2s</strong> temps de chargement</li>
          <li><strong>100%</strong> mobile-friendly</li>
          <li><strong>Optimisation SEO</strong> : Structure sémantique</li>
        </ul>
      `,
      image: "./shop.png",
      tags: ["HTML5", "CSS3", "JavaScript", "UX/UI", "Responsive", "SEO"],
      category: "frontend",
      year: "2023",
      github: "#",
      demo: "#",
      client: "Projet Personnel",
      role: "UI/UX Designer & Developer",
      metrics: {
        performance: "95+",
        loadTime: "< 2s",
        mobile: "100%"
      },
      status: "Live",
      teamSize: "Solo",
      duration: "1 mois"
    }
  ];

  const categories = [
    { id: "all", label: "Tous les projets", count: projects.length },
    { id: "fullstack", label: "Full-Stack", count: projects.filter(p => p.category === "fullstack").length },
    { id: "frontend", label: "Frontend", count: projects.filter(p => p.category === "frontend").length },
    { id: "data", label: "Data & AI", count: projects.filter(p => p.category === "data").length },
    { id: "web", label: "Web Classique", count: projects.filter(p => ["PHP", "HTML"].some(t => p.tags.includes(t))).length }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : activeFilter === "web"
    ? projects.filter(p => ["PHP", "HTML"].some(t => p.tags.includes(t)))
    : projects.filter(project => project.category === activeFilter);

  // CORRECTION : Fonction pour ouvrir la modal
  const handleOpenModal = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    if (project) {
      setSelectedProject(project);
      setModalOpen(true);
      document.body.style.overflow = 'hidden';
    }
  };

  // CORRECTION : Fonction pour fermer la modal
  const handleCloseModal = () => {
    setModalOpen(false);
    setTimeout(() => {
      setSelectedProject(null);
      document.body.style.overflow = 'auto';
    }, 300);
  };

  // Gestion de la touche ESC
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape') {
        handleCloseModal();
      }
    };

    if (modalOpen) {
      window.addEventListener('keydown', handleEscKey);
    }

    return () => {
      window.removeEventListener('keydown', handleEscKey);
    };
  }, [modalOpen]);

  // Empêcher le scroll du body quand modal ouverte
  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [modalOpen]);

  // Composant Modal
  const ProjectModal = () => {
    if (!selectedProject || !modalOpen) return null;

    return (
      <div 
        className={`${styles.modalOverlay} ${styles.active}`} 
        onClick={handleCloseModal}
      >
        <div 
          className={`${styles.modalContainer} ${styles.active}`} 
          onClick={(e) => e.stopPropagation()}
        >
          <button className={styles.closeButton} onClick={handleCloseModal}>
            <svg viewBox="0 0 24 24">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
            </svg>
          </button>
          
          <div className={styles.modalHeader}>
            <div className={styles.modalCategory}>
              <span className={styles.categoryBadge}>{selectedProject.category}</span>
              <span className={styles.yearBadge}>{selectedProject.year}</span>
              <span className={`${styles.statusBadge} ${
                selectedProject.status.toLowerCase() === 'terminé' ? styles.terminé :
                selectedProject.status.toLowerCase() === 'en production' ? styles.enproduction :
                selectedProject.status.toLowerCase() === 'en développement' ? styles.endéveloppement :
                selectedProject.status.toLowerCase() === 'live' ? styles.live :
                ''
              }`}>
                {selectedProject.status}
              </span>
            </div>
            <h2 className={styles.modalTitle}>{selectedProject.title}</h2>
            <div className={styles.clientInfo}>
              <span className={styles.clientLabel}>Client:</span>
              <span className={styles.clientName}>{selectedProject.client}</span>
              <span className={styles.roleLabel}>Rôle:</span>
              <span className={styles.roleName}>{selectedProject.role}</span>
            </div>
          </div>
          
          <div className={styles.modalContent}>
            <div className={styles.modalImage}>
              <img src={selectedProject.image} alt={selectedProject.title} />
            </div>
            
            <div className={styles.modalBody}>
              <div className={styles.projectMeta}>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Durée</span>
                  <span className={styles.metaValue}>{selectedProject.duration}</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Équipe</span>
                  <span className={styles.metaValue}>{selectedProject.teamSize}</span>
                </div>
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Technologies</span>
                  <div className={styles.techTags}>
                    {selectedProject.tags.map((tag, index) => (
                      <span key={index} className={styles.techTag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div 
                className={styles.longDescription}
                dangerouslySetInnerHTML={{ __html: selectedProject.longDescription }}
              />
              
              <div className={styles.metricsGrid}>
                {Object.entries(selectedProject.metrics).map(([key, value]) => (
                  <div key={key} className={styles.metricCard}>
                    <span className={styles.metricValue}>{value}</span>
                    <span className={styles.metricLabel}>{key}</span>
                  </div>
                ))}
              </div>
              
              <div className={styles.modalActions}>
                {selectedProject.github && selectedProject.github !== '#' && (
                  <a 
                    href={selectedProject.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={styles.githubButton}
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    Voir le code
                  </a>
                )}
                
                {selectedProject.demo && selectedProject.demo !== '#' && (
                  <a 
                    href={selectedProject.demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={styles.demoButton}
                  >
                    <svg viewBox="0 0 24 24">
                      <path d="M14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3m-2 16H5V5h7V3H5c-1.11 0-2 .89-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7z"/>
                    </svg>
                    Live Demo
                  </a>
                )}
                
                <button className={styles.closeModalButton} onClick={handleCloseModal}>
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className={styles.projectsSection}>
      <div className={styles.container}>
        
        {/* En-tête avec animation */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>02.</span>
          <h1 className={styles.title}>
            <span className={styles.titleHighlight}>Mes</span> Projets
          </h1>
          <div className={styles.titleLine}></div>
        </div>

        <p className={styles.sectionDescription}>
          Découvrez une sélection de mes projets techniques, allant du développement web full-stack 
          aux solutions data et IA. Chaque projet illustre mon expertise technique et ma capacité 
          à livrer des solutions robustes et innovantes.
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
              data-category={project.category}
            >
              {/* Overlay d'image avec effet */}
              <div className={styles.imageContainer}>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className={styles.projectImg} 
                  loading="lazy"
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
                <div className={styles.categoryCorner}>
                  <span className={styles.categoryLabel}>{project.category}</span>
                </div>
              </div>

              {/* Contenu du projet */}
              <div className={styles.projectContent}>
                <div className={styles.projectHeader}>
                  <div className={styles.projectStatus}>
                    <span className={`${styles.statusDot} ${
                      project.status.toLowerCase() === 'terminé' ? styles.terminé :
                      project.status.toLowerCase() === 'en production' ? styles.enproduction :
                      project.status.toLowerCase() === 'en développement' ? styles.endéveloppement :
                      project.status.toLowerCase() === 'live' ? styles.live :
                      ''
                    }`}></span>
                    <span className={styles.statusText}>{project.status}</span>
                  </div>
                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <div className={styles.projectRole}>{project.role}</div>
                </div>
                
                <p className={styles.projectDescription}>{project.shortDescription || project.description}</p>
                
                <div className={styles.projectTags}>
                  {project.tags.slice(0, 4).map((tag, index) => (
                    <span key={index} className={styles.tag}>{tag}</span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className={styles.moreTags}>+{project.tags.length - 4}</span>
                  )}
                </div>

                <div className={styles.projectFooter}>
                  <div className={styles.projectClient}>
                    <span className={styles.clientIcon}>👤</span>
                    <span className={styles.clientName}>{project.client}</span>
                  </div>
                  
                  <div className={styles.projectLinks}>
                    {project.github && project.github !== '#' && (
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={styles.linkIcon}
                        title="Code source"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <svg className={styles.icon} viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                      </a>
                    )}
                    
                    {project.demo && project.demo !== '#' && (
                      <a 
                        href={project.demo} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={styles.linkIcon}
                        title="Live Demo"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <svg className={styles.icon} viewBox="0 0 24 24">
                          <path d="M14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3m-2 16H5V5h7V3H5c-1.11 0-2 .89-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2v7z"/>
                        </svg>
                      </a>
                    )}
                    
                    <button 
                      className={styles.detailsBtn}
                      onClick={() => handleOpenModal(project.id)}
                    >
                      Détails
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
            <span className={styles.statNumber}>{projects.length}+</span>
            <span className={styles.statLabel}>Projets réalisés</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>2+</span>
            <span className={styles.statLabel}>Années d'expérience</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>10+</span>
            <span className={styles.statLabel}>Technologies maîtrisées</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>100%</span>
            <span className={styles.statLabel}>Projets livrés</span>
          </div>
        </div>

        {/* Modal */}
        <ProjectModal />

      </div>
    </section>
  );
}