// Projects.jsx
import React from 'react';
import './Projects.css';
import Timetable from '../assets/time-table.jpg';
import Todoimg from '../assets/todo-img.jpg';
import expense from '../assets/Expense.jpg';
import web from '../assets/web.jpg';
const projects = [
  {
    name: "Women's Wealth Hub",
    tech: 'React, HTML, CSS',
    description: 'Empowers women to take control of their financial future, fostering independence and confidence.',
    github: 'https://github.com/shamakulal/Women-s-Wealth-Hub/tree/main',
    live: 'https://exquisite-faun-000e7a.netlify.app/',
    thumbnail: expense
  },
  {
    name: 'Time Table management',
    tech: 'PHP, HTML,CSS ',
    description: 'Computer based software application that helps individuals efficiently manage their schedules, times.',
    github: 'https://github.com/shamakulal/time-table',
    live: '',
    thumbnail: Timetable
    
  },
  {
    name: 'Company Website',
    tech: 'HTML, CSS, JavaScript, React',
    description: 'Developed a dynamic company website integrating photography, hotel booking, and tourism services.',
    github: 'https://github.com/shamakulal/company_website/tree/main',
    live: 'https://66ed293ee165410aab2fa3be--sparkling-tapioca-697f21.netlify.app/',
    thumbnail: web
  },
  {
    name: 'Todo App',
    tech: 'React, Redux',
    description: 'Developed a responsive Todo app with features for adding, toggling, and filtering tasks.',
    github: 'https://github.com/shamakulal/Todo-app',
    live: 'https://66adbe073cf2b426ceb520fa--playful-kangaroo-b74ede.netlify.app/',
    thumbnail: Todoimg
  }
];

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <h2 className="projects-title">Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <img src={project.thumbnail} alt={project.name} className="project-img" />
            <div className="project-content">
              <h3>{project.name}</h3>
              <p className="tech-used">{project.tech}</p>
              <p className="description">{project.description}</p>
              <div className="buttons">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn">GitHub</a>
                {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn live">Live Demo</a>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;