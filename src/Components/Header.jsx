
// import React, { useState, useEffect } from 'react';
// import './Header.css';
// import { Link } from 'react-scroll';

// const Header = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [sticky, setSticky] = useState(false);

//   const toggleMenu = () => {
//     setMenuOpen(!menuOpen);
//   };

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 100) {
//         setSticky(true);
//       } else {
//         setSticky(false);
//       }
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <nav className={`header ${sticky ? 'dark-nav' : ''}`}>
//       <div className="logo"> Shama</div>

//       <div className={`menu-icon ${menuOpen ? 'open' : ''}`} onClick={toggleMenu}>
//         <span></span>
//         <span></span>
//         <span></span>
//       </div>

//       <ul className={menuOpen ? 'show-menu' : ''}>
//         <li><Link to="home" smooth={true} duration={500} onClick={() => setMenuOpen(false)}>Home</Link></li>
//         <li><Link to="about" smooth={true} duration={500} onClick={() => setMenuOpen(false)}>About</Link></li>
//         <li><Link to="skills" smooth={true} duration={500} onClick={() => setMenuOpen(false)}>Skills</Link></li>
//         <li><Link to="projects" smooth={true} duration={500} onClick={() => setMenuOpen(false)}>Projects</Link></li>
//         <li><Link to="resume" smooth={true} duration={500} onClick={() => setMenuOpen(false)}>Resume</Link></li>
//         <li><Link to="contact" smooth={true} duration={500} onClick={() => setMenuOpen(false)}>Contact</Link></li>
//       </ul>
//     </nav>
//   );
// };

// export default Header;


import React, { useState, useEffect } from 'react';
import './Header.css';
import { Link } from 'react-scroll';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`header ${sticky ? 'dark-nav' : ''}`}>
      <div className="logo">Shama</div>

      <div className={`menu-icon ${menuOpen ? 'open' : ''}`} onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={menuOpen ? 'show-menu' : ''}>
        <li><Link to="home" smooth={true} offset={-70} duration={500} onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="about" smooth={true} offset={20} duration={500} onClick={() => setMenuOpen(false)}>About</Link></li>
        <li><Link to="skills" smooth={true} offset={-10} duration={500} onClick={() => setMenuOpen(false)}>Skills</Link></li>
        <li><Link to="projects" smooth={true} offset={-0} duration={500} onClick={() => setMenuOpen(false)}>Projects</Link></li>
        <li><Link to="resume" smooth={true} offset={-20} duration={500} onClick={() => setMenuOpen(false)}>Resume</Link></li>
        <li><Link to="contact" smooth={true} offset={-70} duration={500} onClick={() => setMenuOpen(false)}>Contact</Link></li>
      </ul>
    </nav>
  );
};

export default Header;
