import heroAvatar from '~/assets/hero-abhiram.png';
import { DecoderText } from '~/components/decoder-text';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { useTheme } from '~/components/theme-provider';
import { tokens } from '~/components/theme-provider/theme';
import { Transition } from '~/components/transition';
import { VisuallyHidden } from '~/components/visually-hidden';
import { Link as RouterLink } from '@remix-run/react';
import { useInterval, usePrevious, useScrollToHash } from '~/hooks';
import { Suspense, lazy, useEffect, useState } from 'react';
import { cssProps } from '~/utils/style';
import config from '~/config.json';
import { useHydrated } from '~/hooks/useHydrated';
import styles from './intro.module.css';

const DisplacementSphere = lazy(() =>
  import('./displacement-sphere').then(module => ({ default: module.DisplacementSphere }))
);

export function Intro({ id, sectionRef, scrollIndicatorHidden, ...rest }) {
  const { theme } = useTheme();
  const { disciplines } = config;
  const [disciplineIndex, setDisciplineIndex] = useState(0);
  const prevTheme = usePrevious(theme);
  const introLabel = [disciplines.slice(0, -1).join(', '), disciplines.slice(-1)[0]].join(
    ', and '
  );
  const currentDiscipline = disciplines.find((item, index) => index === disciplineIndex);
  const titleId = `${id}-title`;
  const scrollToHash = useScrollToHash();
  const isHydrated = useHydrated();

  useInterval(
    () => {
      const index = (disciplineIndex + 1) % disciplines.length;
      setDisciplineIndex(index);
    },
    5000,
    theme
  );

  useEffect(() => {
    if (prevTheme && prevTheme !== theme) {
      setDisciplineIndex(0);
    }
  }, [theme, prevTheme]);

  const handleScrollClick = event => {
    event.preventDefault();
    scrollToHash(event.currentTarget.href);
  };

  return (
    <Section
      className={styles.intro}
      as="section"
      ref={sectionRef}
      id={id}
      aria-labelledby={titleId}
      tabIndex={-1}
      {...rest}
    >
      <Transition in key={theme} timeout={3000}>
        {({ visible, status }) => (
          <>
            {isHydrated && (
              <Suspense>
                <DisplacementSphere />
              </Suspense>
            )}
            <div className={styles.composition}>
              <header className={styles.text}>
                <h1 className={styles.name} data-visible={visible} id={titleId}>
                  {config.name.split(' ').map(word => (
                    <DecoderText key={word} text={word} delay={500} />
                  ))}
                </h1>
                <Heading level={0} as="h2" className={styles.title}>
                  <VisuallyHidden className={styles.label}>
                    {`${config.role} + ${introLabel}`}
                  </VisuallyHidden>
                  <span aria-hidden className={styles.row}>
                    <span
                      className={styles.word}
                      data-status={status}
                      style={cssProps({ delay: tokens.base.durationXS })}
                    >
                      {config.role}
                    </span>
                    <span className={styles.line} data-status={status} />
                  </span>
                  <div className={styles.row}>
                    {disciplines.map(item => (
                      <Transition
                        unmount
                        in={item === currentDiscipline}
                        timeout={{ enter: 3000, exit: 2000 }}
                        key={item}
                      >
                        {({ status, nodeRef }) => (
                          <span
                            aria-hidden
                            ref={nodeRef}
                            className={styles.word}
                            data-plus={true}
                            data-status={status}
                            style={cssProps({ delay: tokens.base.durationL })}
                          >
                            {item}
                          </span>
                        )}
                      </Transition>
                    ))}
                  </div>
                </Heading>
              </header>
              <div className={styles.character} aria-hidden="true">
                <img src={heroAvatar} alt="" fetchpriority="high" draggable={false} />
                <svg className={styles.details} viewBox="0 0 1254 1254">
                  <defs>
                    <linearGradient id="lid-skin" x2="0" y2="1">
                      <stop stopColor="#e98339" />
                      <stop offset="1" stopColor="#ffad63" />
                    </linearGradient>
                  </defs>
                  <g className={styles.blink}>
                    <path
                      fill="url(#lid-skin)"
                      d="M487 412Q490 374 533 378Q570 384 567 424Q537 462 493 431Z"
                    />
                    <path fill="#29120e" d="M489 414Q525 438 563 411Q537 447 489 414Z" />
                  </g>
                  <g
                    className={styles.drops}
                    fill="#a14410"
                    stroke="#60290d"
                    strokeWidth="2"
                  >
                    <ellipse cx="342" cy="638" rx="5" ry="8" />
                    <ellipse cx="426" cy="687" rx="4" ry="6" />
                  </g>
                </svg>
                <svg className={styles.steam} viewBox="0 0 60 100">
                  <path d="M16 98 C42 66 -5 57 20 13" />
                  <path d="M35 98 C62 68 13 48 45 2" />
                </svg>
              </div>
              <div aria-hidden="true" className={styles.outline}>
                <svg width="0" height="0" style={{ position: 'absolute' }}>
                  <defs>
                    {[1, 2].map(radius => (
                      <filter key={radius} id={`name-inset-${radius}`} colorInterpolationFilters="sRGB">
                        <feMorphology in="SourceAlpha" operator="erode" radius={radius} result="inside" />
                        <feFlood floodColor="var(--textTitle)" floodOpacity="0.94" />
                        <feComposite in2="inside" operator="in" />
                        <feComposite in2="SourceGraphic" operator="over" />
                      </filter>
                    ))}
                  </defs>
                </svg>
                <div className={styles.lettering}>
                  {config.name.split(' ').map(word => (
                    <span key={word} data-word={word}>
                      {word}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <RouterLink
              to="/#project-1"
              className={styles.scrollIndicator}
              data-status={status}
              data-hidden={scrollIndicatorHidden}
              onClick={handleScrollClick}
            >
              <VisuallyHidden>Scroll to projects</VisuallyHidden>
            </RouterLink>
            <RouterLink
              to="/#project-1"
              className={styles.mobileScrollIndicator}
              data-status={status}
              data-hidden={scrollIndicatorHidden}
              onClick={handleScrollClick}
            >
              <VisuallyHidden>Scroll to projects</VisuallyHidden>
              <svg
                aria-hidden
                stroke="currentColor"
                width="43"
                height="15"
                viewBox="0 0 43 15"
              >
                <path d="M1 1l20.5 12L42 1" strokeWidth="2" fill="none" />
              </svg>
            </RouterLink>
          </>
        )}
      </Transition>
    </Section>
  );
}
