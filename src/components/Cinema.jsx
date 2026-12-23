import { useEffect, useMemo, useRef, useState } from 'react';
import { EDUCATION, JOBS, NAV, PROFILE, PROJECTS, SKILLS, STATS } from '../data';
import { useActiveSection, useCountUp, useScrollProgress, useTyping } from '../hooks';
import Icon from '../icons';
import photo from '../assets/manjunath.jpg';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad = (n) => String(n).padStart(2, '0');

/* ---------- opening title sequence ---------- */
export function Intro() {
  const [stage, setStage] = useState(() => (reduced() || sessionStorageSafe() ? 'done' : 'play'));
  useEffect(() => {
    let t;
    if (stage === 'play') t = setTimeout(() => setStage('out'), 2600);
    if (stage === 'out') t = setTimeout(() => setStage('done'), 800);
    return () => clearTimeout(t);
  }, [stage]);
  useEffect(() => { if (stage === 'done') try { sessionStorage.setItem('mkb-intro', '1'); } catch { /* private mode */ } }, [stage]);
  if (stage === 'done') return null;
  return (
    <div className={`intro ${stage}`} onClick={() => setStage('done')} role="presentation">
      <div className="intro-count">{[3, 2, 1].map((n) => <span key={n}>{n}</span>)}</div>
      <div className="intro-title">
        <small>A frontend developer story</small>
        <h1>{PROFILE.name}</h1>
      </div>
      <button className="intro-skip" onClick={() => setStage('done')}>Skip intro</button>
    </div>
  );
}
function sessionStorageSafe() { try { return sessionStorage.getItem('mkb-intro') === '1'; } catch { return false; } }

/* ---------- running timecode ---------- */
function useTimecode() {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (reduced()) return undefined;
    const start = performance.now();
    const iv = setInterval(() => setT(Math.floor((performance.now() - start) / (1000 / 24))), 1000 / 24);
    return () => clearInterval(iv);
  }, []);
  const f = t % 24, s = Math.floor(t / 24) % 60, m = Math.floor(t / 1440) % 60;
  return `00:${pad(m)}:${pad(s)}:${pad(f)}`;
}

/* ---------- navigation ---------- */
export function Nav({ onOpenCommand }) {
  const ids = useMemo(() => NAV.map((n) => n.id), []);
  const active = useActiveSection(ids);
  const progress = useScrollProgress();
  const [open, setOpen] = useState(false);
  return (
    <header className="cnav">
      <div className="cnav-in">
        <a href="#home" className="logo">MKB<span>.</span></a>
        <nav className={open ? 'open' : ''} aria-label="Main">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'on' : ''} onClick={() => setOpen(false)}>{n.label}</a>)}
        </nav>
        <button className="cmd-btn" onClick={onOpenCommand} aria-label="Quick menu"><Icon name="search" size={16} /><kbd>Ctrl K</kbd></button>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}><Icon name={open ? 'close' : 'menu'} size={22} /></button>
      </div>
      <div className="reel-progress"><i style={{ transform: `scaleX(${progress})` }} /></div>
    </header>
  );
}

/* ---------- hero: camera viewfinder ---------- */
export function Hero() {
  const tc = useTimecode();
  const typed = useTyping(PROFILE.roles);
  const ref = useRef(null);
  const [m, setM] = useState({ x: 0.5, y: 0.4 });
  return (
    <section id="home" className="hero" ref={ref}
      onMouseMove={(e) => { const r = ref.current.getBoundingClientRect(); setM({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }); }}
      style={{ '--mx': m.x, '--my': m.y }}>
      <div className="leak l1" /><div className="leak l2" />
      <figure className="hero-photo">
        <img src={photo} alt={`Portrait of ${PROFILE.name}`} />
        <figcaption><span>Lead role</span>{PROFILE.name}</figcaption>
      </figure>
      <div className="beam" aria-hidden="true" />
      <div className="viewfinder" aria-hidden="true">
        <i className="c tl" /><i className="c tr" /><i className="c bl" /><i className="c br" />
        <div className="vf-top"><span className="rec"><b />REC</span><span>{tc}</span><span>4K · 24 FPS</span></div>
        <div className="vf-bot"><span>ISO 800</span><span>f/1.8</span><span>{PROFILE.location.toUpperCase()}</span><span className="batt"><i /></span></div>
        <div className="focus" />
      </div>
      <div className="hero-copy">
        <p className="kicker"><span /> Now showing · Open to work</p>
        <h1 className="title">
          <span className="line"><span>Manjunath</span></span>
          <span className="line"><span className="outline">KB</span></span>
        </h1>
        <p className="role">{PROFILE.role} — <em>{typed}</em><i className="cursor" /></p>
        <p className="logline">{PROFILE.intro}</p>
        <div className="actions">
          <a href="#projects" className="cbtn solid"><Icon name="arrow" size={18} /> Watch the reel</a>
          <a href={PROFILE.resume} target="_blank" rel="noopener noreferrer" className="cbtn" data-resume><Icon name="down" size={18} /> Resume</a>
        </div>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll down"><span>Scroll</span><i /></a>
    </section>
  );
}

function Label({ tc, children }) {
  return <p className="label"><span className="tc">{tc}</span><span className="bar" />{children}</p>;
}

/* ---------- about ---------- */
function Stat({ s }) {
  const [ref, v] = useCountUp(s.value, s.decimals || 0);
  return <div className="cstat reveal" ref={ref}><b>{v}{s.suffix}</b><span>{s.label}</span></div>;
}
export function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap">
        <Label tc="00:01:24">The story</Label>
        <div className="about">
          <h2 className="reveal">A developer who frames every screen like a <em>shot</em>.</h2>
          <div className="about-text reveal">
            <p>I studied Artificial Intelligence &amp; Machine Learning at Visvesvaraya Technological University. At <b>ZoltMoney</b> I build responsive front-end interfaces and use AI tools to prototype faster. At <b>IBM</b> I worked on CI/CD with Jenkins, Git, GitLab, Docker and Kubernetes. At <b>Pragyan AI</b> I trained a car price model to 90% accuracy.</p>
            <p>Good interfaces are like good films: clear story, strong framing, no wasted frames. I'm looking for an entry-level <b>Frontend / Full Stack Developer</b> role.</p>
          </div>
        </div>
        <div className="cstats">{STATS.map((s) => <Stat key={s.label} s={s} />)}</div>
      </div>
    </section>
  );
}

/* ---------- experience: filmography ---------- */
export function Filmography() {
  const [open, setOpen] = useState(0);
  return (
    <section id="experience" className="sec dark2">
      <div className="wrap">
        <Label tc="00:04:10">Filmography</Label>
        <h2 className="reveal big">Where I've worked</h2>
        <div className="films">
          {JOBS.map((j, i) => (
            <article key={j.company} className={`film reveal ${open === i ? 'open' : ''}`}>
              <button className="film-head" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span className="film-year">{j.when}</span>
                <span className="film-title">{j.company}</span>
                <span className="film-role">{j.role}</span>
                <span className="film-plus"><Icon name={open === i ? 'close' : 'arrow'} size={20} /></span>
              </button>
              <div className="film-body">
                <div>
                  <p className="film-sum">{j.summary}</p>
                  <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <div className="tags">{j.stack.map((t) => <span key={t}>{t}</span>)}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- projects: film strip of posters ---------- */
const POSTER_BG = {
  sign: 'linear-gradient(160deg,#0b3d3a,#071514 60%,#000)',
  car: 'linear-gradient(160deg,#5a1e10,#1a0905 60%,#000)',
  rental: 'linear-gradient(160deg,#152a46,#070d17 60%,#000)',
  portfolio: 'linear-gradient(160deg,#2a2a2a,#0b0b0b 60%,#000)',
};
export function Reel({ onOpen }) {
  const strip = useRef(null);
  const go = (d) => strip.current?.scrollBy({ left: d * strip.current.clientWidth * 0.8, behavior: 'smooth' });
  return (
    <section id="projects" className="sec">
      <div className="wrap">
        <Label tc="00:07:52">The reel</Label>
        <div className="reel-head">
          <h2 className="reveal big">Featured projects</h2>
          <div className="arrows">
            <button onClick={() => go(-1)} aria-label="Previous"><Icon name="arrow" size={20} style={{ transform: 'rotate(180deg)' }} /></button>
            <button onClick={() => go(1)} aria-label="Next"><Icon name="arrow" size={20} /></button>
          </div>
        </div>
      </div>
      <div className="strip-wrap">
        <div className="sprockets" aria-hidden="true" />
        <div className="strip" ref={strip} tabIndex={0} aria-label="Projects"
          onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}>
          {PROJECTS.map((p, i) => (
            <article key={p.id} className="poster" style={{ background: POSTER_BG[p.id] }}>
              <div className="poster-glow" />
              <div className="poster-icon"><Icon name={p.icon} size={64} stroke={1.3} /></div>
              <div className="poster-top"><span>Reel {i + 1}</span><span>{p.category}</span></div>
              <div className="poster-body">
                <p className="poster-tag">{p.metric}</p>
                <h3>{p.title}</h3>
                <p>{p.blurb}</p>
                <div className="tags small">{p.stack.slice(0, 4).map((t) => <span key={t}>{t}</span>)}</div>
                <button className="play" onClick={() => onOpen(p)}><span><Icon name="arrow" size={16} /></span> Watch case study</button>
              </div>
            </article>
          ))}
        </div>
        <div className="sprockets" aria-hidden="true" />
      </div>
    </section>
  );
}

export function Trailer({ p, onClose }) {
  if (!p) return null;
  return (
    <div className="trailer-bg" onClick={onClose} role="presentation">
      <div className="trailer" role="dialog" aria-modal="true" aria-label={p.title} onClick={(e) => e.stopPropagation()}>
        <button className="x" onClick={onClose} aria-label="Close"><Icon name="close" /></button>
        <div className="trailer-screen" style={{ background: POSTER_BG[p.id] }}>
          <Icon name={p.icon} size={70} stroke={1.2} />
          <span className="t-meta">{p.category} · {p.metric}</span>
        </div>
        <div className="trailer-body">
          <h3>{p.title}</h3>
          <div className="acts">
            <div><h4>Act I — The problem</h4><p>{p.problem}</p></div>
            <div><h4>Act II — What I did</h4><ul>{p.approach.map((a) => <li key={a}>{a}</li>)}</ul></div>
            <div><h4>Act III — The result</h4><p className="res">{p.result}</p></div>
          </div>
          <div className="tags">{p.stack.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- skills: the kit ---------- */
export function Kit() {
  return (
    <section id="skills" className="sec dark2">
      <div className="wrap">
        <Label tc="00:11:30">The kit</Label>
        <h2 className="reveal big">Tools I shoot with</h2>
        <div className="kit">
          {SKILLS.map((s) => (
            <div key={s.group} className="kit-row reveal">
              <div className="kit-name"><Icon name={s.icon} size={22} /><h3>{s.group}</h3></div>
              <div className="kit-items">{s.items.map((t) => <span key={t}>{t}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- education ---------- */
export function Education() {
  const [ref, v] = useCountUp(EDUCATION.cgpa, 1);
  return (
    <section id="education" className="sec">
      <div className="wrap">
        <Label tc="00:13:05">Training</Label>
        <div className="edu reveal">
          <div>
            <h2 className="big">{EDUCATION.degree}</h2>
            <p className="muted">{EDUCATION.school} · {EDUCATION.when}</p>
          </div>
          <div className="score" ref={ref}><b>{v}</b><span>CGPA / 10</span></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- contact: end card ---------- */
export function Contact({ toast }) {
  const [f, setF] = useState({ name: '', email: '', message: '' });
  const [err, setErr] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const copy = async (text, label) => { try { await navigator.clipboard.writeText(text); toast(`${label} copied`); } catch { toast(`${label}: ${text}`); } };
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (f.name.trim().length < 2) x.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = 'Please enter a valid email.';
    if (f.message.trim().length < 10) x.message = 'Please write a short message (10+ characters).';
    setErr(x);
    if (Object.keys(x).length) return;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + f.name.trim())}&body=${encodeURIComponent(`${f.message.trim()}\n\n— ${f.name.trim()} (${f.email.trim()})`)}`;
    toast('Opening your email app…');
    setF({ name: '', email: '', message: '' });
  };
  return (
    <section id="contact" className="sec endcard">
      <div className="wrap">
        <Label tc="00:15:48">The end card</Label>
        <h2 className="reveal huge">Let's make the <em>next scene</em> together.</h2>
        <div className="contact">
          <ul className="clist reveal">
            {[
              ['mail', 'Email', PROFILE.email, `mailto:${PROFILE.email}`, PROFILE.email],
              ['phone', 'Phone', PROFILE.phone, `tel:${PROFILE.phoneRaw}`, PROFILE.phoneRaw],
              ['linkedin', 'LinkedIn', PROFILE.linkedinLabel, PROFILE.linkedin],
              ['pin', 'Based in', PROFILE.location],
            ].map(([ic, l, v, href, cp]) => (
              <li key={l}>
                <Icon name={ic} size={20} />
                <div><small>{l}</small>{href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{v}</a> : <span>{v}</span>}</div>
                {cp ? <button onClick={() => copy(cp, l)} aria-label={`Copy ${l}`}><Icon name="copy" size={16} /></button> : null}
              </li>
            ))}
          </ul>
          <form className="cform reveal" onSubmit={submit} noValidate>
            {[['name', 'Your name', 'text', 'name'], ['email', 'Your email', 'email', 'email']].map(([k, l, t, ac]) => (
              <label key={k} className={err[k] ? 'bad' : ''}><span>{l}</span><input id={`c-${k}`} type={t} value={f[k]} onChange={set(k)} autoComplete={ac} />{err[k] ? <em>{err[k]}</em> : null}</label>
            ))}
            <label className={err.message ? 'bad' : ''}><span>Message</span><textarea id="c-message" rows={4} value={f.message} onChange={set('message')} />{err.message ? <em>{err.message}</em> : null}</label>
            <button className="cbtn solid wide" type="submit"><Icon name="arrow" size={18} /> Send message</button>
            <p className="fine">Opens your email app with the message ready to send.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ---------- footer: end credits ---------- */
export function Credits() {
  const rows = [['Directed & developed by', PROFILE.name], ['Built with', 'React · Vite · CSS'], ['Filmed in', PROFILE.location], ['Starring', 'HTML · CSS · JavaScript']];
  return (
    <footer className="credits">
      <div className="wrap">
        <div className="credit-roll">{rows.map(([a, b]) => <p key={a}><span>{a}</span><b>{b}</b></p>)}</div>
        <div className="fin"><span className="logo">MKB<span>.</span></span><p>© {new Date().getFullYear()} · No pixels were harmed in the making of this site.</p><a href="#home">Back to top ↑</a></div>
      </div>
    </footer>
  );
}
