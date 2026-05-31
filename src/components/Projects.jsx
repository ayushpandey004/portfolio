import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { Sparkles } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Open modal handler
  const handleOpenDetails = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  // Close modal handler
  const handleCloseDetails = () => {
    setIsModalOpen(false);
  };

  // Framer Motion container variants for grid animations
  // Matches the 'visible' state of children for clean stagger animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header animate-fade-in">
          <span className="section-subtitle">
            <Sparkles size={16} className="inline-icon" />
            My Creations
          </span>
          <h2 className="section-title text-gradient">Selected Projects</h2>
          <div className="divider"></div>
          <p className="section-description">
            Explore a collection of production-grade web applications, dashboard platforms, and interactive experiences crafted with performance and user experience in mind.
          </p>
        </div>

        {/* Projects Grid */}
        <motion.div 
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onViewDetails={handleOpenDetails} 
            />
          ))}
        </motion.div>

      </div>

      {/* Details Modal */}
      <ProjectModal 
        isOpen={isModalOpen} 
        project={selectedProject} 
        onClose={handleCloseDetails} 
      />
    </section>
  );
};

export default Projects;
