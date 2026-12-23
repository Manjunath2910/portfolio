import { useEffect, useMemo, useRef, useState } from 'react';
import { NAV, PROFILE, PROJECTS } from '../data';
import Icon from '../icons';

// Ctrl/⌘ + K quick menu: jump to a section, open a project or copy contact details.
export default function Command({ open, setOpen, onProject, toast }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef(null);

  const items = useMemo(() => [
    ...NAV.map((n) => ({ label: `Go to ${n.label}`, icon: 'arrow', run: () => { document.getElementById(n.id)?.scrollIntoView({ behavior: 'smooth' }); } })),
    ...PROJECTS.map((p) => ({ label: `Project: ${p.title}`, icon: p.icon, run: () => onProject(p) })),
    { label: 'Copy email address', icon: 'mail', run: () => navigator.clipboard.writeText(PROFILE.email).then(() => toast('Email copied'), () => toast(PROFILE.email)) },
    { label: 'Open LinkedIn', icon: 'linkedin', run: () => window.open(PROFILE.linkedin, '_blank', 'noopener') },
  ], [onProject, toast]);

  const list = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const key = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((o) => !o); }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [setOpen]);

  useEffect(() => { if (open) { setQ(''); setSel(0); setTimeout(() => input.current?.focus(), 20); } }, [open]);

  if (!open) return null;
  const run = (it) => { setOpen(false); setTimeout(it.run, 60); };

  return (
    <div className="modal-bg top" onClick={() => setOpen(false)} role="presentation">
      <div className="cmd" role="dialog" aria-modal="true" aria-label="Quick menu" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-in">
          <Icon name="search" size={18} />
          <input ref={input} value={q} placeholder="Where do you want to go?" onChange={(e) => { setQ(e.target.value); setSel(0); }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(list.length - 1, s + 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
              if (e.key === 'Enter' && list[sel]) run(list[sel]);
            }} />
          <kbd>Esc</kbd>
        </div>
        <ul>
          {list.map((it, k) => (
            <li key={it.label}><button className={k === sel ? 'on' : ''} onMouseEnter={() => setSel(k)} onClick={() => run(it)}><Icon name={it.icon} size={16} />{it.label}</button></li>
          ))}
          {!list.length ? <li className="none">No matches</li> : null}
        </ul>
      </div>
    </div>
  );
}
