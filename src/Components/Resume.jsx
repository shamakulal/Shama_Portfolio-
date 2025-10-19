// Resume.jsx
import React from 'react';
import './Resume.css';
import resumePDF from '../assets/shama_Resume01.pdf';

const Resume = () => {
  return (
    <section className="resume" id="resume">
      <h2 className="resume-title">📄Resume</h2>
      <div className="resume-container">
        <a href={resumePDF} target="_blank" rel="noopener noreferrer" className="resume-button">
          View / Download Resume
        </a>
        <iframe
          src={resumePDF + "#toolbar=0&navpanes=0&scrollbar=0"}
          title="Resume PDF"
          className="resume-embed"
        ></iframe>
      </div>
    </section>
  );
};

export default Resume;