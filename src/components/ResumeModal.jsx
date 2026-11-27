import { useEffect } from 'react';
import { profile, experience, projects, skills, education } from '../data.js';
import resumePdf from '../assets/Abinaya_M_Resume.pdf';

// Normal browsers use the link’s own download. Inside claude.ai the page asks the viewer to save instead.
async function saveInClaude(e) {
  if (!window.claude) return;
  e.preventDefault();
  try {
    const d = await window.claude.use('downloads');
    if (!d) return;
    let blob;
    if (resumePdf.startsWith('data:')) {
      const bin = atob(resumePdf.split(',')[1]);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      blob = new Blob([bytes], { type: 'application/pdf' });
    } else {
      blob = await (await fetch(resumePdf)).blob();
    }
    await d.save({ filename: 'Abinaya_M_Resume.pdf', data: blob });
  } catch { /* declined or unavailable */ }
}

export default function ResumeModal({ onClose }) {
  useEffect(() => {
    const prev = document.activeElement;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; prev?.focus(); };
  }, []);

  return (
    <div className="modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" role="dialog" aria-modal="true" aria-labelledby="rt">
        <div className="sheet-head">
          <h2 id="rt">Resume</h2>
          <a className="btn primary" href={resumePdf} download="Abinaya_M_Resume.pdf" onClick={saveInClaude}>Download PDF</a>
          <button className="btn" onClick={onClose} autoFocus>Close</button>
        </div>
        <div className="sheet-body">
          <h3 className="r-name">{profile.name}</h3>
          <p className="muted">{profile.location} · {profile.email} · {profile.phone}</p>
          <h4>Summary</h4><p>{profile.about[0]} {profile.about[1]}</p>
          <h4>Experience</h4>
          {experience.map((j) => (
            <div key={j.role}><p className="r-row"><strong>{j.role}, {j.org}</strong><span>{j.period}</span></p><ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul></div>
          ))}
          <h4>Projects</h4>
          {projects.map((p) => <p key={p.title}><strong>{p.title}{p.year && ` (${p.year})`}.</strong> {p.points[0]} <span className="muted">{p.stack.join(', ')}</span></p>)}
          <h4>Skills</h4>
          {skills.map((s) => <p key={s.group}><strong>{s.group}:</strong> {s.items.join(', ')}</p>)}
          <h4>Education</h4>
          {education.map((e) => <p key={e.title}><strong>{e.title}</strong>, {e.place} <span className="muted">({e.meta})</span></p>)}
        </div>
      </div>
    </div>
  );
}
