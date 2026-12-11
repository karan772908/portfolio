import { useEffect, useMemo, useState } from 'react';
import ParticleField from './components/ParticleField.jsx';
import Terminal from './components/Terminal.jsx';
import { useReveal, useTypewriter, useCountUp, useActiveSection } from './hooks';
import {
  profile, stats, experience, projects, skills, education, certifications, achievements,
} from './data';

const SECTIONS = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];

/* ---------- small icons (inline SVG, no extra packages) ---------- */
const Icon = {
  github: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>,
  linkedin: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/></svg>,
  code: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>,
  mail: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>,
  phone: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>,
  pin: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
  sun: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>,
  moon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>,
  ext: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7M7 7h10v10"/></svg>,
  up: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m18 15-6-6-6 6"/></svg>,
};

/* ---------- pieces ---------- */
function Stat({ s }) {
  const [ref, val] = useCountUp(s.value, s.decimals || 0);
  return (
    <div className="stat glass reveal" ref={ref}>
      <div className="stat-num">{Number(val).toLocaleString('en-IN', { minimumFractionDigits: s.decimals || 0 })}{s.suffix}</div>
      <div className="stat-label">{s.label}</div>
    </div>
  );
}

function TiltCard({ children, className = '', onClick }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
    e.currentTarget.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
    e.currentTarget.style.setProperty('--my', `${(y + 0.5) * 100}%`);
  };
  const onLeave = (e) => { e.currentTarget.style.transform = ''; };
  return (
    <div className={`tilt ${className}`} onMouseMove={onMove} onMouseLeave={onLeave} onClick={onClick}>
      {children}
    </div>
  );
}

function ProjectModal({ p, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal glass" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal-x" onClick={onClose} aria-label="Close">✕</button>
        <span className="pill">{p.category}{p.wip ? ' · in progress' : ''}</span>
        <h3>{p.title}</h3>
        <p className="muted">{p.description}</p>
        {p.metrics && (
          <div className="metric-grid">
            {p.metrics.map((m) => (
              <div key={m.v} className="metric"><b>{m.k}</b><span>{m.v}</span></div>
            ))}
          </div>
        )}
        <ul className="ticks">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        <div className="tags">{p.stack.map((t) => <span key={t} className="tag">{t}</span>)}</div>
        {p.note && <p className="note">{p.note}</p>}
        <div className="row-btns">
          {p.demo && <a className="btn primary" href={p.demo} target="_blank" rel="noreferrer">Live demo {Icon.ext}</a>}
          {p.code && <a className="btn" href={p.code} target="_blank" rel="noreferrer">Source {Icon.github}</a>}
        </div>
      </div>
    </div>
  );
}

/* ---------- main ---------- */
export default function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') || 'dark'; } catch { return 'dark'; }
  });
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(null);
  const [progress, setProgress] = useState(0);
  const [toast, setToast] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const typed = useTypewriter(profile.roles);
  const active = useActiveSection(SECTIONS);
  useReveal();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* ignore */ }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setProgress((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 || 0);
    };
    const onMove = (e) => {
      document.documentElement.style.setProperty('--cx', `${e.clientX}px`);
      document.documentElement.style.setProperty('--cy', `${e.clientY}px`);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMove);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('mousemove', onMove); };
  }, []);

  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], []);
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  const flash = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2200); };
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); flash('Email copied to clipboard ✓'); }
    catch { flash(profile.email); }
  };
 const sendMail = (e) => {
  e.preventDefault();
  const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
  const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  if (isMobile) {
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    flash('Opening your email app…');
  } else {
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subject}&body=${body}`,
      '_blank'
    );
    flash('Opening Gmail…');
  }
};

  return (
    <>
      <div className="progress" style={{ width: `${progress}%` }} />
      <div className="cursor-glow" aria-hidden="true" />

      {/* NAV */}
      <header className="nav">
        <a href="#home" className="logo"><span>{'<'}</span>{profile.initials}<span>{' />'}</span></a>
        <nav className={menu ? 'open' : ''}>
          {SECTIONS.slice(1).map((s) => (
            <a key={s} href={`#${s}`} className={active === s ? 'active' : ''} onClick={() => setMenu(false)}>
              {s}
            </a>
          ))}
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn small primary">Resume</a>
        </nav>
        <div className="nav-right">
          <button className="icon-btn" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label="Toggle theme">
            {theme === 'dark' ? Icon.sun : Icon.moon}
          </button>
          <button className={`burger ${menu ? 'x' : ''}`} onClick={() => setMenu(!menu)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="hero">
          <ParticleField />
          <div className="hero-inner">
            <div className="hero-text">
              <span className="status"><i />Open to full-time roles · {profile.location}</span>
              <h1>
                Hi, I'm <span className="grad">{profile.name}</span>
              </h1>
              <h2 className="typed">
                {typed}<span className="caret">|</span>
              </h2>
              <p className="lead">{profile.summary}</p>
              <div className="row-btns">
                <a href="#projects" className="btn primary">View my work</a>
                <a href="#contact" className="btn">Get in touch</a>
              </div>
              <div className="socials">
                <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">{Icon.github}</a>
                <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">{Icon.linkedin}</a>
                <a href={profile.socials.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode">{Icon.code}</a>
                <button onClick={copyEmail} aria-label="Copy email">{Icon.mail}</button>
              </div>
            </div>
            <Terminal />
          </div>
          <a href="#about" className="scroll-hint" aria-label="Scroll down"><span /></a>
        </section>

        {/* ABOUT + STATS */}
        <section id="about" className="section">
          <div className="sec-head reveal"><span className="num">01</span><h2>About me</h2></div>
          <div className="about-grid">
            <div className="about-text reveal">
              <p>
                I'm a <b>full stack developer</b> and currently an <b>AI Automation Engineer Intern</b> at Novus Learning
                (Deeksha Vedantu), where I build EdTech products and automate academic and operational workflows with AI.
              </p>
              <p>
                Before that I shipped client projects end-to-end at <b>Xylofy AI</b>. I like the whole stack: snappy React
                frontends, well-designed Node/Express APIs, and MongoDB schemas indexed so queries stay fast under load.
              </p>
              <p>
                Off the keyboard I've solved 200+ DSA problems, managed a ₹50k+ theatre club budget and helped a production
                take 2nd place at an inter-college competition.
              </p>
              <div className="edu glass">
                <div className="edu-top"><b>{education.degree}</b><span className="pill">{education.score}</span></div>
                <div className="muted">{education.school} · {education.period}</div>
              </div>
            </div>
            <div className="stats">
              {stats.map((s) => <Stat key={s.label} s={s} />)}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section">
          <div className="sec-head reveal"><span className="num">02</span><h2>Experience</h2></div>
          <div className="timeline">
            {experience.map((e) => (
              <div key={e.company} className="tl-item reveal">
                <div className={`tl-dot ${e.current ? 'live' : ''}`} />
                <div className="tl-card glass">
                  <div className="tl-top">
                    <div>
                      <h3>{e.role}</h3>
                      <div className="company">{e.company}</div>
                    </div>
                    <span className="pill">{e.period}</span>
                  </div>
                  <ul className="ticks">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  <div className="tags">{e.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <div className="sec-head reveal"><span className="num">03</span><h2>Projects</h2></div>
          <div className="filters reveal">
            {categories.map((c) => (
              <button key={c} className={filter === c ? 'on' : ''} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>
          <div className="proj-grid">
            {shown.map((p) => (
              <TiltCard key={p.title} className={`proj glass ${p.featured ? 'featured' : ''}`} onClick={() => setOpen(p)}>
                <div className="proj-top">
                  <span className="pill">{p.featured ? '★ Featured' : p.category}</span>
                  {p.wip && <span className="pill warn">In progress</span>}
                </div>
                <h3>{p.title}</h3>
                <p className="muted">{p.description}</p>
                {p.metrics && (
                  <div className="metric-row">
                    {p.metrics.slice(0, 3).map((m) => (
                      <div key={m.v}><b>{m.k}</b><span>{m.v}</span></div>
                    ))}
                  </div>
                )}
                <div className="tags">{p.stack.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                <span className="more">View details →</span>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <div className="sec-head reveal"><span className="num">04</span><h2>Skills & toolkit</h2></div>
          <div className="skill-grid">
            {skills.map((g) => (
              <div key={g.group} className="skill-card glass reveal">
                <h4>{g.group}</h4>
                <div className="tags">{g.items.map((i) => <span key={i} className="tag big">{i}</span>)}</div>
              </div>
            ))}
          </div>
          <div className="marquee" aria-hidden="true">
            <div className="track">
              {[...skills.flatMap((s) => s.items), ...skills.flatMap((s) => s.items)].map((s, i) => (
                <span key={i}>{s}</span>
              ))}
            </div>
          </div>
          <div className="two-col">
            <div className="glass card reveal">
              <h4>Certifications</h4>
              {certifications.map((c) => (
                <div key={c.name} className="cert"><span>{c.name}</span><span className="muted">{c.by} · {c.year}</span></div>
              ))}
            </div>
            <div className="glass card reveal">
              <h4>Achievements</h4>
              <ul className="ticks">{achievements.map((a) => <li key={a}>{a}</li>)}</ul>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <div className="sec-head reveal"><span className="num">05</span><h2>Let's build something</h2></div>
          <div className="contact-grid">
            <div className="reveal">
              <p className="lead">
                I'm looking for full-time Full Stack / AI engineering roles. If you have an opportunity, a project or just want to
                talk tech, my inbox is open.
              </p>
              <div className="contact-list">
                <button onClick={copyEmail} className="contact-item glass">{Icon.mail}<span>{profile.email}</span><em>copy</em></button>
                <a href={`tel:${profile.phone.replace(/-/g, '')}`} className="contact-item glass">{Icon.phone}<span>{profile.phone}</span></a>
                <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="contact-item glass">{Icon.linkedin}<span>linkedin.com/in/karan0077</span></a>
                <div className="contact-item glass">{Icon.pin}<span>{profile.location}</span></div>
              </div>
            </div>
            <form className="glass form reveal" onSubmit={sendMail}>
              <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>
              <label>Email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" /></label>
              <label>Message<textarea required rows="5" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about the role or project…" /></label>
              <button className="btn primary full" type="submit">Send message {Icon.ext}</button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} {profile.name}. Built with React + Vite.</span>
        <span className="muted">Psst — try typing <code>sudo hire karan</code> in the terminal.</span>
      </footer>

      <button className={`to-top ${progress > 15 ? 'show' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
        {Icon.up}
      </button>
      {toast && <div className="toast">{toast}</div>}
      {open && <ProjectModal p={open} onClose={() => setOpen(null)} />}
    </>
  );
}
