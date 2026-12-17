import { Experience } from './experience';
import { EngineeringNotes } from './work';
import p1 from '~/assets/p1.png';
import p2 from '~/assets/p2.png';
import gamestackTexture2Large from '~/assets/gamestack-list-large.jpg';
import gamestackTexture2Placeholder from '~/assets/gamestack-list-placeholder.jpg';
import gamestackTexture2 from '~/assets/gamestack-list.jpg';
import gamestackTextureLarge from '~/assets/gamestack-login-large.jpg';
import gamestackTexturePlaceholder from '~/assets/gamestack-login-placeholder.jpg';
import gamestackTexture from '~/assets/gamestack-login.jpg';
import sliceTexturePlaceholder from '~/assets/slice-app-placeholder.jpg';
import sprTexturePlaceholder from '~/assets/spr-lesson-builder-dark-placeholder.jpg';
import { Button } from '~/components/button';
import { baseMeta } from '~/utils/meta';
import { Intro } from './intro';
import { Profile } from './profile';
import { ProjectSummary } from './project-summary';
import { Skills } from './skills';
import { Contact } from '../contact/contact';
import { useEffect, useRef, useState } from 'react';
import config from '~/config.json';
import styles from './home.module.css';

// Prefetch draco decoder wasm
export const links = () => {
  return [
    {
      rel: 'prefetch',
      href: '/draco/draco_wasm_wrapper.js',
      as: 'script',
      type: 'text/javascript',
      importance: 'low',
    },
    {
      rel: 'prefetch',
      href: '/draco/draco_decoder.wasm',
      as: 'fetch',
      type: 'application/wasm',
      importance: 'low',
    },
  ];
};

export const meta = () => {
  return baseMeta({
    title: 'Software Engineer | AI/ML & ERP Systems',
    description: `Portfolio of ${config.name} — Software Engineer specializing in AI/ML, Microservices, and Enterprise Systems.`,
  });
};

export const Home = () => {
  const [visibleSections, setVisibleSections] = useState([]);
  const [scrollIndicatorHidden, setScrollIndicatorHidden] = useState(false);
  const intro = useRef();
  const projectOne = useRef();
  const projectTwo = useRef();
  const projectThree = useRef();
  const details = useRef();
  const skills = useRef();

  useEffect(() => {
    const sections = [intro, projectOne, projectTwo, projectThree, details, skills];

    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const section = entry.target;
            observer.unobserve(section);
            setVisibleSections(previous =>
              previous.includes(section) ? previous : [...previous, section]
            );
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );

    const indicatorObserver = new IntersectionObserver(
      ([entry]) => {
        setScrollIndicatorHidden(!entry.isIntersecting);
      },
      { rootMargin: '-100% 0px 0px 0px' }
    );

    sections.forEach(section => {
      if (section.current) {
        sectionObserver.observe(section.current);
      }
    });

    if (intro.current) {
      indicatorObserver.observe(intro.current);
    }

    return () => {
      sectionObserver.disconnect();
      indicatorObserver.disconnect();
    };
  }, []);

  return (
    <div className={styles.home}>
      <Intro
        id="intro"
        sectionRef={intro}
        scrollIndicatorHidden={scrollIndicatorHidden}
      />
      <ProjectSummary
        id="project-1"
        sectionRef={projectOne}
        visible={visibleSections.includes(projectOne.current)}
        index={1}
        title="Enterprise ERP"
        description="I built a shared access system for vendor, HR and inventory teams. Each team can manage its own workflows while the platform tracks stock changes in real time."
        buttonText="View case study"
        buttonLink="/projects/enterprise-erp"
        model={{
          type: 'laptop',
          alt: 'Enterprise ERP Platform Dashboard',
          textures: [
            {
              srcSet: `${p1} 1280w`,
              placeholder: sprTexturePlaceholder,
            },
          ],
        }}
      />
      <ProjectSummary
        id="project-2"
        alternate
        sectionRef={projectTwo}
        visible={visibleSections.includes(projectTwo.current)}
        index={2}
        title="goovahaan"
        description="Drivers can find nearby garages using their live location. I built the Flutter app and the NestJS services that connect drivers with service providers."
        buttonText="View case study"
        buttonLink="/projects/goovahaan"
        model={{
          type: 'phone',
          alt: 'goovahaan Mobile App interface',
          textures: [
            {
              srcSet: `${gamestackTexture} 375w, ${gamestackTextureLarge} 750w`,
              placeholder: gamestackTexturePlaceholder,
            },
            {
              srcSet: `${gamestackTexture2} 375w, ${gamestackTexture2Large} 750w`,
              placeholder: gamestackTexture2Placeholder,
            },
          ],
        }}
      />
      <ProjectSummary
        id="project-3"
        sectionRef={projectThree}
        visible={visibleSections.includes(projectThree.current)}
        index={3}
        title="VillageKart"
        description="I built a sales dashboard that lets managers track field agents, compare territories and see how daily revenue measures up against targets."
        buttonText="View case study"
        buttonLink="/projects/vsms"
        model={{
          type: 'laptop',
          alt: 'VillageKart VSMS Operations Platform',
          textures: [
            {
              srcSet: `${p2} 1280w`,
              placeholder: sliceTexturePlaceholder,
            },
          ],
        }}
      />
      <div className={styles.projectAction} id="more-projects">
        <Button href="/more-projects" iconEnd="arrow-right" iconHoverShift>
          Show more
        </Button>
      </div>
      <EngineeringNotes />
      <Profile
        sectionRef={details}
        visible={visibleSections.includes(details.current)}
        id="details"
      />
      <Experience />
      <Skills
        sectionRef={skills}
        visible={visibleSections.includes(skills.current)}
        id="skills"
      />
      <Contact />
    </div>
  );
};
