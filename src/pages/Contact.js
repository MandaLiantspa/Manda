import React, { useState } from "react";
import { 
  FaEnvelope, 
  FaFacebook, 
  FaGithub,
  FaWhatsapp,
  FaBuilding,
  FaCalendarAlt,
  FaHandshake,
  FaLightbulb
} from "react-icons/fa";
import styles from "../styles/Contact.module.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
    timeline: "1-3 mois",
    collaboration: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Le nom est requis";
    } else if (formData.name.length < 2) {
      newErrors.name = "Le nom doit contenir au moins 2 caractères";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Format d'email invalide";
    }
    
    if (!formData.message.trim()) {
      newErrors.message = "Le message est requis";
    } else if (formData.message.length < 10) {
      newErrors.message = "Le message doit contenir au moins 10 caractères";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    // Créer le message WhatsApp formaté
    const whatsappMessage = `
📋 *NOUVELLE DEMANDE DE CONTACT*

👤 *Nom:* ${formData.name}
📧 *Email:* ${formData.email}
🏢 *Société:* ${formData.company || "Non spécifié"}
🎯 *Nature du projet:* ${formData.subject || "Non spécifié"}
⏰ *Délai souhaité:* ${formData.timeline}
🤝 *Type de collaboration:* ${formData.collaboration || "Non spécifié"}

📝 *Message:*
${formData.message}

---
_Envoyé via Portfolio - ${new Date().toLocaleDateString('fr-FR')}_
    `.trim();
    
    // Encoder le message pour URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    
    // Numéro WhatsApp formaté
    const phoneNumber = "261389893867";
    
    // URL WhatsApp avec pré-remplissage
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Ouvrir WhatsApp dans un nouvel onglet
    window.open(whatsappUrl, '_blank');
    
    // Réinitialiser le formulaire après un délai
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        company: "",
        subject: "",
        message: "",
        timeline: "1-3 mois",
        collaboration: ""
      });
      setIsSubmitting(false);
      
      // Afficher un message de succès
      alert("✅ Formulaire validé ! Redirection vers WhatsApp...");
    }, 500);
  };

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: "mandaliantsoa6@gmail.com",
      link: "mailto:mandaliantsoa6@gmail.com",
      action: "Écrivez-moi"
    },
    {
      icon: <FaFacebook />,
      title: "Facebook",
      value: "facebook.com/MandaNilaina",
      link: "https://web.facebook.com/manda.nilaina.2025?locale=fr_FR",
      action: "Suivez-moi"
    },
    {
      icon: <FaGithub />,
      title: "GitHub",
      value: "github.com/MandaNilaina",
      link: "https://github.com/MandaLiantspa",
      action: "Voir mon code"
    }
  ];

  const expertiseTags = [
    "Développement Web",
    "Applications Mobile",
    "Solutions E-commerce",
    "API & Microservices",
    "Bases de Données",
    "Déploiement & DevOps"
  ];

  return (
    <section id="contact" className={styles.contactSection}>
      <div className={styles.container}>
        
        {/* En-tête */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionNumber}>04.</span>
          <h1 className={styles.title}>
            <span className={styles.titleHighlight}>Collaboration</span> & Contact
          </h1>
          <div className={styles.titleLine}></div>
        </div>
        
        <p className={styles.tagline}>
          Discutons de votre projet technique, besoin d'expertise ou opportunité de collaboration
        </p>

        <div className={styles.contentWrapper}>
          
          {/* Colonne gauche : Informations */}
          <div className={styles.infoColumn}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoTitle}>
                <FaEnvelope style={{ marginRight: '10px' }} />
                Contact Direct
              </h3>
              <p className={styles.infoDescription}>
                Pour une réponse rapide, contactez-moi directement via WhatsApp.
                Je réponds généralement dans l'heure.
              </p>
              
              {/* Méthodes de contact - ICÔNES SEULEMENT */}
              <div className={styles.contactMethods}>
                {contactInfo.map((item, index) => (
                  <a 
                    key={index}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactMethod}
                    title={`${item.title}: ${item.value}`} // Tooltip au survol
                  >
                    <div className={styles.contactIcon}>
                      {item.icon}
                    </div>
                  </a>
                ))}
              </div>
              
              <div className={styles.whatsappNote}>
                <div className={styles.whatsappBadge}>
                  <FaWhatsapp className={styles.badgeIcon} />
                  <div>
                    <strong>WhatsApp recommandé</strong>
                    <small>Réponse rapide garantie</small>
                  </div>
                </div>
                <p className={styles.whatsappText}>
                  Envoyez un message directement sur WhatsApp pour une discussion instantanée
                </p>
              </div>
            </div>

            {/* Types de projets */}
            <div className={styles.projectTypes}>
              <h4 className={styles.projectTypesTitle}>
                <FaLightbulb style={{ marginRight: '10px' }} />
                Expertises
              </h4>
              <div className={styles.projectTags}>
                {expertiseTags.map((tag, index) => (
                  <span key={index} className={styles.projectTag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Colonne droite : Formulaire */}
          <div className={styles.formColumn}>
            <div className={styles.formCard}>
              <h3 className={styles.formTitle}>
                <FaEnvelope style={{ marginRight: '10px' }} />
                Formulaire de Contact
                <small>Remplissez et envoyez directement sur WhatsApp</small>
              </h3>
              
              <form 
                className={styles.contactForm} 
                onSubmit={handleSubmit}
                noValidate
              >
                <div className={styles.formGrid}>
                  {/* Nom */}
                  <div className={styles.formGroup}>
                    <label htmlFor="name" className={styles.formLabel}>
                      Nom Complet *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className={`${styles.formInput} ${errors.name ? styles.error : ''}`}
                      placeholder="Manda Nilaina"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                    />
                    {errors.name && (
                      <span className={styles.errorMessage}>{errors.name}</span>
                    )}
                  </div>

                  {/* Email */}
                  <div className={styles.formGroup}>
                    <label htmlFor="email" className={styles.formLabel}>
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className={`${styles.formInput} ${errors.email ? styles.error : ''}`}
                      placeholder="votre@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                    />
                    {errors.email && (
                      <span className={styles.errorMessage}>{errors.email}</span>
                    )}
                  </div>

                  {/* Société */}
                  <div className={styles.formGroup}>
                    <label htmlFor="company" className={styles.formLabel}>
                      <FaBuilding style={{ marginRight: '5px', fontSize: '0.9em' }} />
                      Société / Organisation
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className={styles.formInput}
                      placeholder="Votre entreprise (optionnel)"
                      value={formData.company}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                  </div>

                  {/* Sujet */}
                  <div className={styles.formGroup}>
                    <label htmlFor="subject" className={styles.formLabel}>
                      Nature du Projet
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      className={styles.formSelect}
                      value={formData.subject}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    >
                      <option value="">Sélectionnez une option</option>
                      <option value="site-web">Site Web</option>
                      <option value="application">Application Web/Mobile</option>
                      <option value="ecommerce">Boutique en ligne</option>
                      <option value="api">API & Services</option>
                      <option value="maintenance">Maintenance & Support</option>
                      <option value="consultation">Consultation Technique</option>
                    </select>
                  </div>

                  {/* Timeline */}
                  <div className={styles.formGroup}>
                    <label htmlFor="timeline" className={styles.formLabel}>
                      <FaCalendarAlt style={{ marginRight: '5px', fontSize: '0.9em' }} />
                      Délai Souhaité
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      className={styles.formSelect}
                      value={formData.timeline}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    >
                      <option value="urgent">Urgent (moins de 1 mois)</option>
                      <option value="1-3 mois">1-3 mois</option>
                      <option value="3-6 mois">3-6 mois</option>
                      <option value="6+ mois">6+ mois</option>
                      <option value="flexible">Flexible</option>
                    </select>
                  </div>

                  {/* Type de collaboration */}
                  <div className={styles.formGroup}>
                    <label htmlFor="collaboration" className={styles.formLabel}>
                      <FaHandshake style={{ marginRight: '5px', fontSize: '0.9em' }} />
                      Type de Collaboration
                    </label>
                    <select
                      id="collaboration"
                      name="collaboration"
                      className={styles.formSelect}
                      value={formData.collaboration}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    >
                      <option value="">Sélectionnez une option</option>
                      <option value="projet-unique">Projet unique</option>
                      <option value="contrat-long">Contrat à long terme</option>
                      <option value="freelance">Mission freelance</option>
                      <option value="partenariat">Partenariat</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className={styles.formGroup}>
                  <label htmlFor="message" className={styles.formLabel}>
                    Détails du Projet *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className={`${styles.formTextarea} ${errors.message ? styles.error : ''}`}
                    placeholder="Décrivez votre projet en détail, vos besoins spécifiques, vos objectifs..."
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                  />
                  <div className={styles.textareaFooter}>
                    {errors.message ? (
                      <span className={styles.errorMessage}>{errors.message}</span>
                    ) : (
                      <span className={styles.charHint}>
                        Décrivez bien votre projet pour une meilleure compréhension
                      </span>
                    )}
                  </div>
                </div>

                {/* Bouton d'envoi WhatsApp */}
                <button
                  type="submit"
                  className={styles.whatsappButton}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className={styles.spinner}></span>
                      Préparation du message...
                    </>
                  ) : (
                    <>
                      <FaWhatsapp className={styles.whatsappIcon} />
                      Envoyer sur WhatsApp
                      <span className={styles.buttonArrow}>→</span>
                    </>
                  )}
                </button>

                <div className={styles.formNote}>
                  <FaWhatsapp className={styles.noteIcon} />
                  <p className={styles.noteText}>
                    Après validation, vous serez redirigé vers WhatsApp avec votre message pré-rempli.
                    Il vous suffira d'appuyer sur "Envoyer" pour me contacter directement.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className={styles.contactFooter}>
          <p className={styles.footerText}>
            © {new Date().getFullYear()} Dimbinilaina Manda. Tous droits réservés.
            <span className={styles.footerSeparator}>|</span>
            Développeur Full-Stack & Solution Architect
          </p>
          <div className={styles.footerBadges}>
            <span className={styles.footerBadge}>
              <FaWhatsapp style={{ marginRight: '5px' }} />
              Disponible pour de nouveaux projets
            </span>
            <span className={styles.footerBadge}>
              <FaEnvelope style={{ marginRight: '5px' }} />
              Réponse rapide garantie
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}