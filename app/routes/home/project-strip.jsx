import invitation from '~/assets/project-invitation.webp';
import { Children, useEffect, useRef, useState } from 'react';
import { Button } from '~/components/button';
import { Heading } from '~/components/heading';
import styles from './home.module.css';

export function ProjectStrip({ children }) {
  const track = useRef(null);
  const [current, setCurrent] = useState(0);
  const count = Children.count(children) + 1;

  useEffect(() => {
    const row = track.current;
    function followHash() {
      const hash = window.location.hash;
      const index = Array.from(row.children).findIndex(panel => '#' + panel.id === hash);
      if (hash === '#project-1') row.scrollLeft = 0;
      else if (index >= 0) row.scrollLeft = index * row.clientWidth;
    }
    followHash();
    window.addEventListener('hashchange', followHash);
    return () => window.removeEventListener('hashchange', followHash);
  }, []);

  function move(direction) {
    const row = track.current;
    row.scrollTo({
      left: (current + direction) * row.clientWidth,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  }

  return (
    <div id="project-1" role="region" aria-label="Featured projects">
      <div
        ref={track}
        className={styles.track}
        tabIndex={0}
        role="group"
        aria-label="Projects, scroll horizontally or use the left and right arrow keys"
        onScroll={({ currentTarget: row }) =>
          setCurrent(Math.max(0, Math.min(count - 1, Math.round(row.scrollLeft / row.clientWidth))))
        }
        onKeyDown={event => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }}
      >
        {children}
        <section id="more-projects" className={styles.more} aria-labelledby="more-title">
          <img
            className={styles.invitation}
            src={invitation}
            width="1024"
            height="1280"
            loading="lazy"
            decoding="async"
            alt="Abhiram at his desk with a sign saying “Let’s build something awesome!”"
          />
          <div className={styles.moreCopy}>
            <Heading as="h2" level={2} id="more-title">
              More projects
            </Heading>
            <p>Document chat, AI Research Copilot and Smart Hiring Assistant</p>
            <Button href="/more-projects" iconEnd="arrow-right" iconHoverShift>
              Show all
            </Button>
          </div>
        </section>
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          aria-label="Previous project"
          className={styles.direction}
          disabled={current === 0}
          onClick={() => move(-1)}
        >
          <span aria-hidden="true">←</span>
        </button>
        <span className={styles.count} aria-live="polite" aria-atomic="true">
          {current + 1} / {count}
        </span>
        <button
          type="button"
          className={styles.direction}
          onClick={() => move(1)}
          disabled={current === count - 1}
        >
          {current >= count - 2 ? 'More projects' : 'Next project'}{' '}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
