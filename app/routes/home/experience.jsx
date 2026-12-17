import { useEffect } from 'react';
import { Section } from '~/components/section';
import styles from './experience.module.css';

function SystemLayers() {
  return (
    <svg className={styles.layers} viewBox="0 0 440 386" aria-hidden="true">
      <defs>
        <pattern
          id="experience-grid"
          width="32"
          height="32"
          patternUnits="userSpaceOnUse"
          patternTransform="matrix(1 .5 -1 .5 220 12)"
        >
          <path d="M32 0H0V32" fill="none" stroke="currentColor" strokeOpacity=".22" />
        </pattern>
        <linearGradient id="experience-glass" x2="1" y2=".45">
          <stop stopColor="currentColor" stopOpacity=".34" />
          <stop offset=".53" stopColor="currentColor" stopOpacity=".04" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".2" />
        </linearGradient>
        <path
          id="experience-plane"
          d="M64 101 210 28Q220 23 230 28L376 101Q386 106 376 111L230 184Q220 189 210 184L64 111Q54 106 64 101Z"
        />
      </defs>
      <path d="M16 256 220 154 424 256 220 358Z" fill="url(#experience-grid)" />
      {[148, 74, 0].map(offset => (
        <g key={offset} transform={`translate(0 ${offset})`}>
          <use
            href="#experience-plane"
            y="9"
            fill="var(--background)"
            stroke="currentColor"
            strokeOpacity=".5"
          />
          <use href="#experience-plane" fill="var(--background)" />
          <use
            href="#experience-plane"
            fill="url(#experience-glass)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <use href="#experience-plane" fill="url(#experience-grid)" />
        </g>
      ))}
      <g fill="currentColor">
        <path
          d="M60 106V254M380 106V254M220 187V335"
          stroke="currentColor"
          strokeDasharray="3 5"
          opacity=".65"
        />
        {[0, 74, 148].map(y => (
          <g key={y} transform={`translate(0 ${y})`}>
            <circle cx="60" cy="106" r="4" />
            <circle cx="380" cy="106" r="4" />
            <circle cx="220" cy="187" r="4" />
          </g>
        ))}
        <path d="M220 67 275 94 220 122 165 94Z M165 101 216 127V145L165 119Z M224 127 275 101V119L224 145Z" />
      </g>
    </svg>
  );
}

export function Experience() {
  // Re-align direct links after the fonts above this section finish loading.
  useEffect(() => {
    if (window.location.hash !== '#experience') return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled && window.location.hash === '#experience') {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'instant' });
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Section
      as="section"
      id="experience"
      aria-labelledby="experience-title"
      tabIndex={-1}
      className={styles.experience}
    >
      <div className={styles.inner}>
        <h2 id="experience-title">
          Experience<span aria-hidden="true">.</span>
        </h2>
        <div className={styles.role}>
          <div>
            <div className={styles.period}>Mar 2026 – Present</div>
            <h3>Junior Software Engineer</h3>
            <div className={styles.company}>Villagkart</div>
            <p>
              I help build the enterprise resource planning (ERP) software that Villagkart
              uses to run its operations.
            </p>
          </div>
          <SystemLayers />
        </div>
        <a href="#skills" className={styles.next}>
          Explore skills <span aria-hidden="true">↓</span>
        </a>
      </div>
    </Section>
  );
}
