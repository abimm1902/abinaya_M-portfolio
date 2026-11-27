import { useState } from 'react';
import { useActiveSection } from '../hooks.js';

const links = [
  ['about', 'About'], ['experience', 'Experience'], ['projects', 'Projects'],
  ['skills', 'Skills'], ['education', 'Education'], ['contact', 'Contact'],
];

export default function Navbar({ onTheme, onResume }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(links.map(([id]) => id));
  return (
    <header className="nav">
      <div className="container nav-in">
        <a className="logo" href="#top" aria-label="Back to top"><span>AM</span></a>
        <nav className={open ? 'open' : ''} aria-label="Sections">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="pill" onClick={onTheme} aria-label="Toggle light and dark theme">Theme</button>
          <button className="pill solid" onClick={onResume}>Resume</button>
          <button className="pill burger" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">☰</button>
        </div>
      </div>
    </header>
  );
}
