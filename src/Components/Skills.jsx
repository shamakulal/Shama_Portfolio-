import React from 'react';
import './Skills.css';
// Ensure these paths are correct relative to where Skills.jsx is located
import htmlIcon from '../assets/skills/html.png';
import cssIcon from '../assets/skills/css.png';
import reactIcon from '../assets/skills/react.png';
import jsIcon from '../assets/skills/javascript.png';
import nodeIcon from '../assets/skills/node.png';
import javaIcon from '../assets/skills/java.png';
import pythonIcon from '../assets/skills/python.png';

const Skills = () => {
  const allSkills = [
    { name: 'HTML', icon: htmlIcon },
    { name: 'CSS', icon: cssIcon },
    { name: 'React', icon: reactIcon },
    { name: 'JavaScript', icon: jsIcon },
    { name: 'Node.js', icon: nodeIcon },
    { name: 'Java', icon: javaIcon },
    { name: 'Python', icon: pythonIcon },
  ];

  // Group skills for the half-pyramid effect
  // Adjust these numbers based on how many skills you have and how many rows you want
  const row1Skills = allSkills.slice(0, 4); // First 4 skills for the top row
  const row2Skills = allSkills.slice(4, 7); // Next 3 skills for the second row

  return (
    <section className="skills" id="skills">
      <h2 className="section-title">My Skills</h2>
      <div className="skills-container">
        <div className="skill-row">
          {row1Skills.map((skill, index) => (
            <div className="skill-item" key={`row1-${index}`}>
              <img src={skill.icon} alt={skill.name} className="skill-icon" />
              <p className="skill-name">{skill.name}</p>
            </div>
          ))}
        </div>
        <div className="skill-row skill-row-bottom"> {/* Added specific class for bottom row styling */}
          {row2Skills.map((skill, index) => (
            <div className="skill-item" key={`row2-${index}`}>
              <img src={skill.icon} alt={skill.name} className="skill-icon" />
              <p className="skill-name">{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;