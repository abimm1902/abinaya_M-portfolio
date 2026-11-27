import { useState } from 'react';
import { useTheme } from './hooks.js';
import { profile } from './data.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import ResumeModal from './components/ResumeModal.jsx';

export default function App() {
  const toggleTheme = useTheme();
  const [resume, setResume] = useState(false);
  return (
    <>
      <Navbar onTheme={toggleTheme} onResume={() => setResume(true)} />
      <main>
        <Hero onResume={() => setResume(true)} />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="footer">© {new Date().getFullYear()} {profile.fullName}. Built with React.</footer>
      {resume && <ResumeModal onClose={() => setResume(false)} />}
    </>
  );
}
