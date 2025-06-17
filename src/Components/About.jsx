import React from 'react';
import './About.css';
import profilePic from '../assets/profile.png';

const About = () => {
  return (
    <section className="about" id="about">
      <h2 className="section-titl">About Me</h2>
      <div className="about-container">
        <div className="about-image">
          <img src={profilePic} alt="Profile" />
          {/* <div className="floating-icon"><FaLaptopCode size={30} /></div> */}
        </div>
        <div className="about-content">
          <h3>Hello! I'm <span>Shama</span></h3>
          <p>
           I'm a Computer Science Engineering graduate with a passion for full-stack development. I specialize in building responsive front-end applications using React JS and bring strong backend support using Java and Node.js.
          </p>
          <p>
            From concept to deployment, I enjoy building user-friendly web interfaces using React, JavaScript, and modern UI frameworks.
          </p>
          <p>
            🌟 Let’s build something <em>amazing</em> together!
          </p>
          <a href="#contact" className="cta-button">Let’s Connect</a>
        </div>
      </div>
    </section>
  );
};

export default About;