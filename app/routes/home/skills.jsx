import codingPortrait from '~/assets/skills-coding.webp';
import { Heading } from '~/components/heading';
import { Link } from '~/components/link';
import { Section } from '~/components/section';
import styles from './skills.module.css';

const examples = [
  {
    area: 'Search & retrieval',
    tools: 'Python · LangChain · ChromaDB',
    work: 'I combined keyword and vector search so a question can match both exact terms and related passages. Each answer links back to its sources.',
    project: 'Document chat',
    slug: 'rag-chat-assistant',
  },
  {
    area: 'Backend services',
    tools: 'Node.js · Express · PostgreSQL',
    work: 'I built a shared sign-in service for HR, inventory and vendor teams. Each service checks the user’s role before allowing an action.',
    project: 'Enterprise ERP',
    slug: 'enterprise-erp',
  },
  {
    area: 'Data & performance',
    tools: 'PostgreSQL · React · Express',
    work: 'I tuned database indexes and API queries to handle sales coming in from multiple field agents at once.',
    project: 'VillageKart',
    slug: 'vsms',
  },
  {
    area: 'Mobile development',
    tools: 'Flutter · Dart · NestJS',
    work: 'I connected the driver’s location in the Flutter app to a garage search API. The database handles the distance calculation before the phone receives the results.',
    project: 'goovahaan',
    slug: 'goovahaan',
  },
];

const toolkit = [
  [
    'Web & APIs',
    'JavaScript (ES6+), TypeScript, HTML, CSS, React, Node.js, Express, FastAPI, NestJS, REST APIs',
  ],
  [
    'AI & machine learning',
    'Python, PyTorch, Transformers, scikit-learn, LangChain, LCEL, RAG, embeddings, LoRA, QLoRA, prompt engineering, AI agents, résumé parsing',
  ],
  ['Model serving', 'Ollama, Llama, Gemini, Claude, OpenAI APIs'],
  ['Data', 'PostgreSQL, Prisma, ChromaDB, MySQL, Supabase, Pandas, NumPy'],
  ['Infrastructure', 'Docker, AWS, Render, Vercel, Cloudflare Pages, CI/CD, Git'],
  ['Access control', 'Role-based permissions, JWT, Argon2'],
  ['Developer tools', 'Cursor, Antigravity, GitHub Copilot, Claude, ChatGPT'],
];

export function Skills({ id, sectionRef, visible }) {
  return (
    <Section
      as="section"
      id={id}
      ref={sectionRef}
      tabIndex={-1}
      className={styles.skills}
      aria-labelledby="skills-heading"
    >
      <div className={styles.layout}>
        <header>
          <Heading level={2} id="skills-heading">
            Skills
          </Heading>
          <p>
            I work mainly in Python and JavaScript, from document search to the APIs
            behind sales dashboards.
          </p>
          <img
            className={styles.portrait}
            src={codingPortrait}
            width="1024"
            height="1280"
            loading="lazy"
            decoding="async"
            alt="Abhiram giving a thumbs-up at his laptop"
          />
        </header>
        <div>
          {examples.map(({ area, tools, work, project, slug }) => (
            <article key={slug} className={styles.entry} data-visible={visible}>
              <div className={styles.line}>
                <h3>{area}</h3>
                <Link href={`/projects/${slug}`}>
                  {project} <span aria-hidden="true">→</span>
                </Link>
              </div>
              <p>{work}</p>
              <div className={styles.tools}>{tools}</div>
            </article>
          ))}
          <details className={styles.inventory}>
            <summary>Languages, frameworks & tools</summary>
            <dl>
              {toolkit.map(([group, items]) => (
                <div key={group}>
                  <dt>{group}</dt>
                  <dd>{items}</dd>
                </div>
              ))}
            </dl>
          </details>
        </div>
      </div>
    </Section>
  );
}
