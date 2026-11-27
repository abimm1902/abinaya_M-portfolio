import { profile } from '../data.js';
import { useTyped } from '../hooks.js';
import PhotoFrame from './PhotoFrame.jsx';

export default function Hero({ onResume }) {
  const typed = useTyped(profile.roles);
  return (
    <section id="top" className="hero">
      <div className="container hero-in">
        <div className="hero-copy">
          <p className="eyebrow">Hello, I’m</p>
          <h1>{profile.name}</h1>
          <p className="title">{profile.title}</p>
          <p className="typed" aria-hidden="true">{typed}<span className="cur" /></p>
          <p className="intro">{profile.intro}</p>
          <div className="btns">
            <button className="btn primary" onClick={onResume}>View resume</button>
            <a className="btn" href="#projects">See my work</a>
            <a className="btn ghost" href="#contact">Contact me →</a>
          </div>
          <ul className="meta">
            <li>{profile.location}</li>
            <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          </ul>
        </div>
        <PhotoFrame />
      </div>
    </section>
  );
}
