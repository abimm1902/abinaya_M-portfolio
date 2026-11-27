import { skills } from '../data.js';
import Section from './Section.jsx';

export default function Skills() {
  return (
    <Section id="skills" eyebrow="04 — Skills" title="Tools I work with" alt>
      <div className="skills">
        {skills.map((g) => (
          <div key={g.group} className="card">
            <h3>{g.group}</h3>
            <ul className="tags big">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
