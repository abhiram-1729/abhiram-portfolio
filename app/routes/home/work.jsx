import { Link } from '~/components/link';
import styles from './work.module.css';

const notes = [
  [
    'Enterprise ERP',
    '/projects/enterprise-erp',
    'How do separate services share access rules?',
    'I centralized sign-in and issued signed tokens with role information. Each service checks those roles before granting access, so the inventory and HR teams can use one login while keeping their permissions separate.',
  ],
  [
    'goovahaan',
    '/projects/goovahaan',
    'How does a driver find a nearby garage?',
    'I indexed garage locations in PostgreSQL. The app sends the driver’s GPS coordinates to the search service, which can narrow the results by distance before sending them back to the phone.',
  ],
  [
    'Document chat',
    '/projects/rag-chat-assistant',
    'Why combine two kinds of search?',
    'A product code calls for an exact match. A question phrased differently from the source needs a match in meaning. I combined BM25 keyword search with vector search and included citations so readers can check the answer.',
  ],
];

export function EngineeringNotes() {
  return (
    <section aria-labelledby="notes-title" className={styles.section}>
      <span className={styles.label}>Behind the work</span>
      <h2 id="notes-title">Engineering decisions</h2>
      {notes.map(([project, href, question, answer], i) => (
        <details className={styles.note} key={project} open={i === 0}>
          <summary>
            <small>{project}</small>
            {question}
          </summary>
          <p>
            {answer} <Link href={href}>Read the {project} case study</Link>
          </p>
        </details>
      ))}
    </section>
  );
}
