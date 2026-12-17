import { useEffect, useRef, useState } from 'react';
import { Button } from '~/components/button';
import { Footer } from '~/components/footer';
import { baseMeta } from '~/utils/meta';
import { ProjectSummary } from '../home/project-summary';
import styles from '../home/home.module.css';

export const meta = () =>
  baseMeta({
    title: 'More projects',
    description: 'Explore Document chat, AI Research Copilot and Smart Hiring Assistant.',
  });

const projects = [
  [
    'rag-chat-assistant',
    'Document chat',
    'I built a chat assistant that searches uploaded documents by keyword and meaning. Each answer includes citations so readers can check the original passages.',
  ],
  [
    'ai-research-copilot',
    'AI Research Copilot',
    'I built a research assistant that searches the web, compares claims across sources and saves the findings to Notion.',
  ],
  [
    'smart-hiring-assistant',
    'Smart Hiring Assistant',
    'I built a recruitment dashboard that turns emailed résumés into structured records and tracks applications through screening and follow-up.',
  ],
];

function MoreProject({ project: [slug, title, description], index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const screen = '/project-screens/' + slug + '.svg';
  return (
    <ProjectSummary
      id={'project-' + index}
      sectionRef={ref}
      visible={visible}
      index={index}
      alternate={index % 2 === 0}
      title={title}
      description={description}
      buttonText="View case study"
      buttonLink={'/projects/' + slug}
      model={{
        type: 'laptop',
        alt: title + ' workflow',
        textures: [{ srcSet: screen + ' 1280w', placeholder: screen }],
      }}
    />
  );
}

export default function MoreProjects() {
  return (
    <div className={styles.home}>
      {projects.map((project, i) => (
        <MoreProject key={project[0]} project={project} index={i + 4} />
      ))}
      <div className={styles.projectAction}>
        <Button href="/#more-projects">Back to portfolio</Button>
      </div>
      <Footer />
    </div>
  );
}
