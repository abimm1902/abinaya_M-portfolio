import { useState } from 'react';
import { projects, projectFilters } from '../data.js';
import Section from './Section.jsx';

function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);
  const [first, ...rest] = project.points;
  return (
    <article className="card project">
      <div className="p-top">
        <span className="num">{String(index + 1).padStart(2, '0')}</span>
        {project.year && <span className="period">{project.year}</span>}
      </div>
      <h3>{project.title}</h3>
      <ul>
        <li>{first}</li>
        {open && rest.map((p) => <li key={p}>{p}</li>)}
      </ul>
      {rest.length > 0 && (
        <button className="link" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? 'Show less' : `Read more (${rest.length})`}
        </button>
      )}
      <ul className="tags">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const shown = projects.filter((p) => filter === 'All' || p.stack.includes(filter));
  return (
    <Section id="projects" eyebrow="03 — Projects" title="Things I’ve built">
      <div className="chips" role="group" aria-label="Filter projects by technology">
        {projectFilters.map((f) => (
          <button key={f} className="chip" aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="grid">
        {shown.map((p) => <ProjectCard key={p.title} project={p} index={projects.indexOf(p)} />)}
      </div>
    </Section>
  );
}
