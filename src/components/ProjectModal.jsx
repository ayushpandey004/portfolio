import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Award, Settings, ShieldAlert } from 'lucide-react';
import './Projects.css';

// Custom SVG GitHub Icon since Lucide v1.0+ has removed brand icons
const Github = ({ size = 24, className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const ProjectModal = ({ isOpen, project, onClose }) => {
  // Prevent background scrolling when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Accessibility: close on escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const { title, image, githubLink, liveLink, details } = project;
  const { overview, features, challenges, extendedTech } = details;

  // Animation variants
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { type: 'spring', damping: 25, stiffness: 300 }
    },
    exit: { 
      opacity: 0, 
      scale: 0.95, 
      y: 10,
      transition: { duration: 0.25 }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="modal-backdrop"
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={backdropVariants}
          onClick={onClose}
        >
          {/* Modal Container */}
          <motion.div 
            className="modal-container glass"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()} // Prevent close when clicking inside
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Close Button */}
            <button 
              className="modal-close-btn glass" 
              onClick={onClose}
              aria-label="Close details"
            >
              <X size={20} />
            </button>

            {/* Modal Header Image */}
            <div className="modal-header-image">
              <img src={image} alt={title} />
              <div className="modal-header-overlay">
                <h2 id="modal-title" className="modal-project-title">{title}</h2>
              </div>
            </div>

            {/* Modal Scrollable Content Grid */}
            <div className="modal-content-grid">
              
              {/* Left Column: Overview and Features */}
              <div className="modal-col-left">
                <section className="modal-section">
                  <div className="modal-section-title">
                    <Award size={18} className="modal-icon-accent" />
                    <h3>Project Overview</h3>
                  </div>
                  <p className="modal-paragraph">{overview}</p>
                </section>

                <section className="modal-section">
                  <div className="modal-section-title">
                    <Settings size={18} className="modal-icon-accent" />
                    <h3>Key Features</h3>
                  </div>
                  <ul className="modal-features-list">
                    {features.map((feature, index) => (
                      <li key={index} className="modal-feature-item">
                        <span className="bullet-point"></span>
                        <p>{feature}</p>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Right Column: Challenges and Full Stack badges */}
              <div className="modal-col-right">
                <section className="modal-section">
                  <div className="modal-section-title">
                    <ShieldAlert size={18} className="modal-icon-accent" />
                    <h3>Challenges & Solutions</h3>
                  </div>
                  <p className="modal-paragraph">{challenges}</p>
                </section>

                <section className="modal-section">
                  <div className="modal-section-title">
                    <Settings size={18} className="modal-icon-accent" />
                    <h3>Full Technologies Used</h3>
                  </div>
                  <div className="modal-extended-tech">
                    {extendedTech.map((tech, index) => (
                      <span key={index} className="extended-tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>

                {/* Modal CTA Buttons */}
                <div className="modal-actions-wrapper">
                  <a 
                    href={liveLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="modal-cta-btn primary-btn"
                  >
                    <ExternalLink size={18} />
                    <span>Launch Live Demo</span>
                  </a>
                  <a 
                    href={githubLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="modal-cta-btn secondary-btn glass"
                  >
                    <Github size={18} />
                    <span>View Repository</span>
                  </a>
                </div>
              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
