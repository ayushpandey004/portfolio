import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Info } from 'lucide-react';
import './Projects.css'; // Shared css file for styling projects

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

const ProjectCard = ({ project, onViewDetails }) => {
  const { title, description, image, technologies, githubLink, liveLink } = project;

  // Animation variants for card container
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1.0] }
    }
  };

  // Hover states for interactive motion
  const cardHover = {
    y: -8,
    transition: { duration: 0.3, ease: "easeOut" }
  };

  return (
   <motion.div
  className="project-card glass"
  initial="hidden"
  animate="visible"
  variants={cardVariants}
  whileHover={cardHover}
>
      {/* Project Image and Hover Action Overlay */}
      <div className="project-image-wrapper">
        <img src={image} alt={title} className="project-card-image" loading="lazy" />
        <div className="image-overlay-glow"></div>
        <div className="project-card-overlay">
          <button 
            onClick={() => onViewDetails(project)} 
            className="action-btn view-details-btn glass"
            aria-label={`View details of ${title}`}
          >
            <Info size={18} />
            <span>Quick Details</span>
          </button>
        </div>
      </div>

      {/* Project Information */}
      <div className="project-card-info">
        <h3 className="project-card-title">{title}</h3>
        <p className="project-card-description">{description}</p>
        
        {/* Technology Badges */}
        <div className="project-card-tags">
          {technologies.map((tech, index) => (
            <span key={index} className="tech-badge">
              {tech}
            </span>
          ))}
        </div>

        {/* Project Links / CTAs */}
        <div className="project-card-links">
          <a 
            href={liveLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="card-link-btn primary-btn"
          >
            <ExternalLink size={16} />
            <span>Live Demo</span>
          </a>
          <a 
            href={githubLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="card-link-btn secondary-btn glass"
          >
            <Github size={16} />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
