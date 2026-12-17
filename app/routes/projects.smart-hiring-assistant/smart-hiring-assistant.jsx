import { CaseStudy } from '~/layouts/case-study';
import { baseMeta } from '~/utils/meta';

const description =
  'I built a recruitment dashboard that turns emailed résumés into structured records and tracks applications through screening and follow-up.';

export const meta = () =>
  baseMeta({ title: 'Smart Hiring Assistant', description, prefix: 'Projects' });

export const SmartHiringAssistant = () => (
  <CaseStudy
    slug="smart-hiring-assistant"
    category="AI · Recruitment"
    summary={description}
    stack={['Python', 'Ollama', 'Pydantic', 'Streamlit', 'Gmail']}
    steps={[
      'Read attachments',
      'Extract details',
      'Score applications',
      'Send responses',
    ]}
    sections={[
      [
        'Reading applications',
        'The Gmail integration monitors incoming applications for PDF and DOCX attachments. Llama 3.2 runs locally through Ollama and extracts applicant details into JSON records validated with Pydantic.',
      ],
      [
        'Screening criteria',
        'The system scores applications using semantic similarity. Configurable thresholds determine which applications proceed and which receive a rejection.',
      ],
      [
        'Tracking responses',
        'A threaded Streamlit dashboard shows rankings and processing status as applications arrive. The email workflow generates personalized responses based on the screening outcome.',
      ],
    ]}
  />
);
