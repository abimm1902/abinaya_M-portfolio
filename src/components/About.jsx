import { useEffect, useState } from 'react';
import { profile } from '../data.js';
import { useInView } from '../hooks.js';
import Section from './Section.jsx';

// Counts up to `target` once the stat scrolls into view.
function useCountUp(run, target) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(target); return; }
    let i = 0;
    const id = setInterval(() => { i += 1; setN((target * i) / 30); if (i >= 30) clearInterval(id); }, 30);
    return () => clearInterval(id);
  }, [run]);
  return n;
}

function Stat({ value, label, decimals = 0 }) {
  const [ref, seen] = useInView();
  const n = useCountUp(seen, value);
  return (
    <div ref={ref} className="stat">
      <strong>{n.toFixed(decimals)}</strong>
      <span>{label}</span>
    </div>
  );
}

export default function About() {
  return (
    <Section id="about" eyebrow="01 — About" title="Building dependable systems, one API at a time.">
      <div className="about">
        <div>{profile.about.map((p) => <p key={p}>{p}</p>)}</div>
        <div className="stats">{profile.stats.map((s) => <Stat key={s.label} {...s} />)}</div>
      </div>
    </Section>
  );
}
