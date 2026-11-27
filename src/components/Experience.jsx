import { experience } from '../data.js';
import Section from './Section.jsx';

export default function Experience() {
  return (
    <Section id="experience" eyebrow="02 — Experience" title="Where I’ve worked" alt>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.role} className="tl-item">
            <span className="tl-dot" aria-hidden="true" />
            <div className="card">
              <div className="tl-head">
                <div><h3>{job.role}</h3><p className="muted">{job.org}</p></div>
                <span className="period">{job.period}</span>
              </div>
              <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
