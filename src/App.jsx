import { useCallback, useEffect, useRef, useState } from 'react';
import Command from './components/Command';
import { About, Contact, Credits, Education, Filmography, Hero, Intro, Kit, Nav, Reel, Trailer } from './components/Cinema';
import { PROFILE } from './data';
import { useReveal } from './hooks';

export default function App() {
  const [project, setProject] = useState(null);
  const [cmd, setCmd] = useState(false);
  const [msg, setMsg] = useState('');
  const timer = useRef(0);
  useReveal();

  const toast = useCallback((m) => {
    setMsg(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(''), 2600);
  }, []);

  useEffect(() => {
    document.body.style.overflow = project || cmd ? 'hidden' : '';
    const esc = (e) => { if (e.key === 'Escape') setProject(null); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [project, cmd]);

  // Hide the resume button when the PDF isn't deployed next to the site.
  useEffect(() => {
    fetch(PROFILE.resume, { method: 'HEAD' })
      .then((r) => { if (!r.ok || !(r.headers.get('content-type') || '').includes('pdf')) throw new Error(); })
      .catch(() => document.querySelectorAll('[data-resume]').forEach((a) => { a.hidden = true; }));
  }, []);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
      <Intro />
      <a className="skip" href="#about">Skip to content</a>
      <Nav onOpenCommand={() => setCmd(true)} />
      <main>
        <Hero />
        <About />
        <Filmography />
        <Reel onOpen={setProject} />
        <Kit />
        <Education />
        <Contact toast={toast} />
      </main>
      <Credits />
      <Trailer p={project} onClose={() => setProject(null)} />
      <Command open={cmd} setOpen={setCmd} onProject={setProject} toast={toast} />
      <div className={`toast ${msg ? 'show' : ''}`} role="status" aria-live="polite">{msg}</div>
    </>
  );
}
