import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Hi, I’m <span>SHAMA</span></h1>
        <h2>A Developer</h2>
        <p>
            Passionate about building scalable web applications and crafting clean, responsive user interfaces. I blend creativity with logic to bring ideas to life through code.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn">View Projects</a>
          <a href="#resume" className="btn btn-secondary">Download Resume</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;