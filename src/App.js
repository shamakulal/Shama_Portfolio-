
import './App.css';
import About from './Components/About';
import Contact from './Components/Contact';
import Header from './Components/Header';
import Hero from './Components/Hero';
import Projects from './Components/Projects';
import Resume from './Components/Resume';
import Skills from './Components/Skills';
function App() {
 return (
    <div className="App">
      <Header />
      <Hero />
      <About/>
      <Skills/>
      <Projects/>
      <Resume/>
      <Contact/>
    </div>
  );
    
}

export default App;
