import React from 'react';
import './About.css';

const About = () => {
  const skills = [
    'React', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'TailwindCSS', 
    'Node.js', 'Git', 'Figma', 'Redux', 'Vite'
  ];

  return (
    <section id="about" className="about-section container">
      <div className="about-container glass animate-fade-in">
        <div className="about-content">
          <h2 className="section-title">About Me</h2>
          <div className="divider"></div>
          <p className="about-text">
            Hello! I'm Ayush, a Freelance Web Developer with a strong passion for helping clients bring their ideas to life on the web. 
            My journey in web development started with a curiosity for how things work, and it quickly evolved into successfully delivering customized, scalable solutions for various clients.
          </p>
          <p className="about-text">
            My core technology stack revolves around HTML, CSS, JS, and React. Whether it's crafting pixel-perfect landing pages or building complex interactive web applications, I ensure every project is highly optimized, responsive, and tailored to provide the best user experience possible.
          </p>
          
          <h3 className="skills-title">My Tech Stack</h3>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-badge glass">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
