import { useInView } from '../hooks.js';

export default function Section({ id, eyebrow, title, alt = false, children }) {
  const [ref, seen] = useInView();
  return (
    <section id={id} className={`section${alt ? ' alt' : ''}`}>
      <div ref={ref} className={`container reveal${seen ? ' in' : ''}`}>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}
