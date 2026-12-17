import { CaseStudy } from '~/layouts/case-study';
import { baseMeta } from '~/utils/meta';

const description =
  'I built a chat assistant that searches uploaded documents and cites the passages behind each answer.';

export const meta = () =>
  baseMeta({ title: 'Document chat', description, prefix: 'Projects' });

export const RagChatAssistant = () => (
  <CaseStudy
    slug="rag-chat-assistant"
    category="AI · Document search"
    summary={description}
    stack={['Streamlit', 'LangChain', 'ChromaDB', 'BM25', 'Gemini', 'HuggingFace']}
    steps={['Read documents', 'Index passages', 'Rank matches', 'Answer with citations']}
    sections={[
      [
        'Preparing documents',
        'The pipeline extracts text from PDF, DOCX, Markdown and plain text files. It splits the text into smaller passages, creates embeddings with Hugging Face models and stores them locally in ChromaDB.',
      ],
      [
        'Two ways to search',
        'A product code needs an exact match. A paraphrased question needs a match in meaning. I combined BM25 keyword search with vector retrieval, then expanded queries, ranked results and trimmed irrelevant context.',
      ],
      [
        'Checking the answer',
        'The assistant includes source citations so readers can verify claims. I used LangChain Expression Language to make prompts, embeddings and models interchangeable across Gemini, Hugging Face and local providers.',
      ],
    ]}
  />
);
