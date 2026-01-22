import React, { useState, useEffect } from "react";
import styles from "../styles/Header.module.css";

export default function Header() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Observer pour détecter la section visible
  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll vers section au clic
  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      // Calculer la position en tenant compte du header
      const headerHeight = document.querySelector(`.${styles.header}`)?.offsetHeight || 0;
      const elementPosition = section.offsetTop;
      const offsetPosition = elementPosition - headerHeight - 20; // Marge supplémentaire
      
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setMobileMenuOpen(false);
  };

  // Toggle menu mobile
  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      {/* --- Informations contact en haut --- */}
      <div className={styles.topInfo}>
        <span> Télephone: 038 98 938 67</span>
         <span>Adresse: Lot 17A Ikianja Ambomangakely, Antananarivo</span>
      </div>

      {/* --- Logo et navigation --- */}
      <div className={styles.headerMain}>
        <div className={styles.logo}>
          <span>PORTFOLIO</span>
        </div>

        {/* Menu mobile */}
        <button 
          className={`${styles.mobileMenuBtn} ${mobileMenuOpen ? styles.active : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav>
          <ul className={`${styles.navLinks} ${mobileMenuOpen ? styles.active : ''}`}>
            <li>
              <button
                className={activeSection === "home" ? styles.active : ""}
                onClick={() => handleScroll("home")}
              >
                Accueil
              </button>
            </li>
            <li>
              <button
                className={activeSection === "projects" ? styles.active : ""}
                onClick={() => handleScroll("projects")}
              >
                Projets
              </button>
            </li>
            <li>
              <button
                className={activeSection === "about" ? styles.active : ""}
                onClick={() => handleScroll("about")}
              >
                À propos
              </button>
            </li>
            <li>
              <button
                className={activeSection === "contact" ? styles.active : ""}
                onClick={() => handleScroll("contact")}
              >
                Contact
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}