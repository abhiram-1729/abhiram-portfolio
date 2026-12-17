import { Portrait } from './portrait';
import { useEffect, useRef, useState } from 'react';
import { navLinks, socialLinks } from '~/layouts/navbar/nav-data';
import { Link, useLocation } from '@remix-run/react';
import { Footer } from '~/components/footer';
import s from './study.module.css';

const projects = [
  ['enterprise-erp', 'Enterprise ERP'],
  ['goovahaan', 'goovahaan'],
  ['vsms', 'VillageKart VSMS'],
  ['rag-chat-assistant', 'Document chat'],
  ['ai-research-copilot', 'AI Research Copilot'],
  ['smart-hiring-assistant', 'Smart Hiring Assistant'],
];

export function PortfolioGuide() {
  const { pathname } = useLocation();
  const current = pathname.split('/projects/')[1];
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  const close = () => dialog.current.close();
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    if (pathname !== '/') return;
    const hero = document.getElementById('intro');
    if (!hero) return;

    // Keep the guide clear of the hero during fast scrolls and anchor jumps.
    const syncGuide = () => {
      const hide = hero.getBoundingClientRect().bottom > -48;
      setHeroVisible(hide);
      if (hide) setActive(false);
    };
    syncGuide();
    window.addEventListener('scroll', syncGuide, { passive: true });
    window.addEventListener('resize', syncGuide);
    window.addEventListener('pageshow', syncGuide);
    return () => {
      window.removeEventListener('scroll', syncGuide);
      window.removeEventListener('resize', syncGuide);
      window.removeEventListener('pageshow', syncGuide);
      setHeroVisible(true);
    };
  }, [pathname]);

  if (pathname === '/' && heroVisible) return null;

  return (
    <>
      <button
        type="button"
        className={s.launch}
        aria-haspopup="dialog"
        aria-label="Open portfolio guide"
        onPointerEnter={() => setActive(true)}
        onPointerLeave={() => setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        onClick={() => {
          setOpen(true);
          dialog.current.showModal();
        }}
      >
        <Portrait active={active} paused={open} />
      </button>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        className={s.picker}
        aria-labelledby="picker-title"
        onClick={event => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div>
          <header>
            {open && <Portrait panel />}
            <h2 id="picker-title">Portfolio guide</h2>
            <button type="button" aria-label="Close portfolio guide" onClick={close}>
              ×
            </button>
          </header>
          <nav className={s.shortcuts} aria-label="Portfolio shortcuts">
            <Link to="/#intro" onClick={close}>
              Home
            </Link>
            {navLinks.map(({ label, pathname }) => (
              <Link key={pathname} to={pathname} onClick={close}>
                {label === 'Details' ? 'About me' : label}
              </Link>
            ))}
            {socialLinks.map(({ label, url }) => (
              <a href={url} key={url} target="_blank" rel="noreferrer" onClick={close}>
                {label} ↗
              </a>
            ))}
            <Link to="/more-projects" onClick={close}>
              More work
            </Link>
          </nav>
          <h3 className={s.subheading}>Case studies</h3>
          {projects.map(([id, name], i) => (
            <Link
              key={id}
              to={'/projects/' + id}
              aria-current={id === current ? 'page' : undefined}
              onClick={event => {
                if (id === current) event.preventDefault();
                close();
              }}
            >
              <small>0{i + 1}</small>
              {name}
              <span aria-hidden="true">{id === current ? '✓' : '→'}</span>
            </Link>
          ))}
        </div>
      </dialog>
    </>
  );
}

function Layers() {
  return (
    <svg className={s.art} viewBox="0 0 360 290" aria-hidden="true">
      <defs>
        <linearGradient id="surface" x2="1" y2="1">
          <stop stopColor="currentColor" stopOpacity=".68" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".04" />
        </linearGradient>
      </defs>
      <g stroke="currentColor" fill="none">
        <path
          d="M0 110 320 270M40 270 360 110M0 180 320 20M40 20 360 180"
          opacity=".26"
          strokeDasharray="4 6"
        />
        {[2, 1, 0].map(i => (
          <g key={i} transform={`translate(0 ${i * 51})`}>
            <path
              d="M36 91v9q0 5 8 9l124 62q12 6 24 0l124-62q8-4 8-9v-9"
              fill="var(--background)"
            />
            <path
              d="M44 83 168 21q12-6 24 0l124 62q16 8 0 16l-124 62q-12 6-24 0L44 99q-16-8 0-16Z"
              fill="var(--background)"
            />
            <path
              d="M44 83 168 21q12-6 24 0l124 62q16 8 0 16l-124 62q-12 6-24 0L44 99q-16-8 0-16Z"
              fill="url(#surface)"
            />
            <path d="m263 137 32-16" strokeWidth="3" />
          </g>
        ))}
        <path d="m119 91 61-31 61 31-61 31Z M180 60v62M119 91h122" strokeWidth="2" />
      </g>
    </svg>
  );
}

function Screen({ image }) {
  const [src, caption] = image;
  return (
    <figure className={s.screen}>
      <a
        href={src}
        target="_blank"
        rel="noreferrer"
        aria-label={caption + ' — open full size in a new tab'}
      >
        <img src={src} alt={caption} />
        <figcaption>
          {caption}
          <span>Full size ↗</span>
        </figcaption>
      </a>
    </figure>
  );
}

export function CaseStudy({ slug, category, summary, stack, sections, images, steps }) {
  const index = projects.findIndex(([id]) => id === slug);
  const [next, label] = projects[(index + 1) % projects.length];
  return (
    <>
      <article className={s.study}>
        <Link
          className={s.back}
          to={index < 3 ? '/#project-1' : '/more-projects#project-' + (index + 1)}
        >
          ← Back to projects
        </Link>
        <header className={s.hero}>
          <div>
            <p className={s.label}>
              0{index + 1} &nbsp; / &nbsp; {category}
            </p>
            <h1>{projects[index][1]}</h1>
            <p className={s.summary}>{summary}</p>
            <ul className={s.stack}>
              {stack.map(tool => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
          <Layers />
        </header>
        {images ? (
          <Screen image={images[0]} />
        ) : (
          <ol className={s.flow}>
            {steps.map((step, i) => (
              <li key={step}>
                <small>0{i + 1}</small>
                {step}
              </li>
            ))}
          </ol>
        )}
        {sections.map(([title, body], i) => (
          <section key={title} className={s.section}>
            <h2>
              <small>0{i + 1}</small>
              {title}
            </h2>
            <div>
              <p>{body}</p>
              {i === 1 && images && <Screen image={images[1]} />}
            </div>
          </section>
        ))}
        <Link className={s.next} to={'/projects/' + next}>
          <span className={s.label}>Next project</span>
          {label} →
        </Link>
      </article>
      <Footer />
    </>
  );
}
