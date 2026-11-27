import { useState } from 'react';
import { profile } from '../data.js';
import Section from './Section.jsx';

export default function Contact() {
  const [form, setForm] = useState({ name: '', message: '' });
  const [copied, setCopied] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || 'a visitor'}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
  };

  return (
    <Section id="contact" eyebrow="06 — Contact" title="Let’s work together" alt>
      <div className="two">
        <div>
          <p className="lead">I’m looking for a backend or full stack role. Send me a message and I’ll get back to you.</p>
          <p><a className="big" href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <button className="btn" onClick={copy}>{copied ? 'Copied ✓' : 'Copy email'}</button>
          <ul className="meta stack">
            <li><a href={`tel:${profile.phoneHref}`}>{profile.phone}</a></li>
            <li>{profile.location}</li>
          </ul>
        </div>
        <form className="card form" onSubmit={submit}>
          <label>Your name<input value={form.name} onChange={set('name')} required autoComplete="name" /></label>
          <label>Message<textarea rows="5" value={form.message} onChange={set('message')} required /></label>
          <button className="btn primary" type="submit">Send message</button>
        </form>
      </div>
    </Section>
  );
}
