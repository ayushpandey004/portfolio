import React from 'react';
import './Hero.css';

const Hero = ({ onOpenFeedback, reviewCount }) => {
  return (
    <section id="hero" className="hero-section container">
      <div className="hero-content animate-fade-in">
        <h2 className="greeting">Hi, I am</h2>
        <h1 className="name text-gradient">Ayush Pandey</h1>
        <h3 className="role">Freelance Web Developer</h3>
        <p className="description">
          I build high-quality, responsive web experiences as a freelancer. 
          My expertise lies in crafting dynamic interfaces using HTML, CSS, JS, and React.
        </p>
        <div className="cta-group">
          <a href="#projects" className="btn btn-primary glass">View My Work</a>
          <a href="#contact" className="btn btn-secondary glass">Contact Me</a>
          <button onClick={onOpenFeedback} className="btn btn-secondary glass" style={{ border: '1px solid var(--accent-color)' }}>
            ⭐ Feedback {reviewCount > 0 ? `(${reviewCount})` : ''}
          </button>
        </div>
      </div>
      <div className="hero-visual animate-fade-in">
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
      </div>
    </section>
  );
};

export default Hero;
