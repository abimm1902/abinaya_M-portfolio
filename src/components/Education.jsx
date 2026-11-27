import { education, certifications } from '../data.js';
import Section from './Section.jsx';

export default function Education() {
  return (
    <Section id="education" eyebrow="05 — Education" title="Learning & certifications">
      <div className="two">
        <div>
          <h3 className="sub">Education</h3>
          {education.map((e) => (
            <div key={e.title} className="row">
              <div><strong>{e.title}</strong><p className="muted">{e.place}</p></div>
              <span className="period">{e.meta}</span>
            </div>
          ))}
        </div>
        <div>
          <h3 className="sub">Certifications</h3>
          {certifications.map((c) => (
            <div key={c.name} className="row">
              <div><strong>{c.name}</strong><p className="muted">{c.by}</p></div>
              {c.year && <span className="period">{c.year}</span>}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
