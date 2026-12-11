import { useEffect, useRef, useState } from 'react';
import { profile, skills, projects, experience } from '../data';

const banner = [
  { type: 'out', text: `Welcome to ${profile.name.toLowerCase().replace(' ', '')}.dev — interactive shell v1.0` },
  { type: 'out', text: "Type 'help' to see available commands." },
];

function run(cmd) {
  const c = cmd.trim().toLowerCase();
  switch (c) {
    case 'help':
      return ['about  skills  projects  experience  contact  resume  whoami  clear'];
    case 'about':
    case 'whoami':
      return [`${profile.name} — ${profile.roles[0]} · ${profile.location}`, profile.summary];
    case 'skills':
      return skills.map((s) => `${s.group.padEnd(16, ' ')}${s.items.join(', ')}`);
    case 'projects':
      return projects.map((p, i) => `[${i + 1}] ${p.title} — ${p.stack.join(' · ')}`);
    case 'experience':
      return experience.map((e) => `${e.period.padEnd(22, ' ')}${e.role} @ ${e.company}`);
    case 'contact':
      return [`email     ${profile.email}`, `phone     ${profile.phone}`, `linkedin  ${profile.socials.linkedin}`];
    case 'resume':
      window.open(profile.resume, '_blank');
      return ['Opening resume in a new tab…'];
    case 'sudo hire karan':
    case 'hire':
      return ['✔ Excellent decision. Sending offer letter to ' + profile.email + ' 🚀'];
    case '':
      return [];
    default:
      return [`command not found: ${c}. Try 'help'.`];
  }
}

export default function Terminal() {
  const [lines, setLines] = useState(banner);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [hIdx, setHIdx] = useState(-1);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [lines]);

  const submit = (e) => {
    e.preventDefault();
    if (input.trim().toLowerCase() === 'clear') {
      setLines([]);
    } else {
      const out = run(input).map((text) => ({ type: 'out', text }));
      setLines((l) => [...l, { type: 'in', text: input }, ...out]);
    }
    if (input.trim()) setHistory((h) => [input, ...h]);
    setHIdx(-1);
    setInput('');
  };

  const onKey = (e) => {
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      const n = Math.min(hIdx + 1, history.length - 1);
      setHIdx(n);
      setInput(history[n]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const n = hIdx - 1;
      setHIdx(n);
      setInput(n < 0 ? '' : history[n]);
    }
  };

  const quick = ['help', 'about', 'skills', 'projects', 'contact'];

  return (
    <div className="terminal glass" onClick={() => inputRef.current?.focus()}>
      <div className="term-bar">
        <span className="dot r" /><span className="dot y" /><span className="dot g" />
        <span className="term-title">karan@portfolio: ~</span>
      </div>
      <div className="term-body" ref={bodyRef}>
        {lines.map((l, i) => (
          <div key={i} className={`term-line ${l.type}`}>
            {l.type === 'in' && <span className="prompt">➜ ~ </span>}
            {l.text}
          </div>
        ))}
        <form onSubmit={submit} className="term-line in">
          <span className="prompt">➜ ~ </span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            aria-label="Terminal input"
            spellCheck="false"
            autoComplete="off"
          />
        </form>
      </div>
      <div className="term-chips">
        {quick.map((q) => (
          <button
            key={q}
            onClick={(e) => {
              e.stopPropagation();
              const out = run(q).map((text) => ({ type: 'out', text }));
              setLines((l) => [...l, { type: 'in', text: q }, ...out]);
            }}
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
