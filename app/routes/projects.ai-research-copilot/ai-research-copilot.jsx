import { CaseStudy } from '~/layouts/case-study';
import { baseMeta } from '~/utils/meta';

const description =
  'I built a research assistant that searches the web, compares claims across sources and saves the findings to Notion.';

export const meta = () =>
  baseMeta({ title: 'AI Research Copilot', description, prefix: 'Projects' });

export const AiResearchCopilot = () => (
  <CaseStudy
    slug="ai-research-copilot"
    category="AI · Research tools"
    summary={description}
    stack={['LangChain', 'SerpAPI', 'Gemini', 'Streamlit', 'Notion']}
    steps={['Search the web', 'Summarize sources', 'Compare claims', 'Sync to Notion']}
    sections={[
      [
        'Gathering sources',
        'A search agent expands the research question into related queries and retrieves current web articles through SerpAPI.',
      ],
      [
        'Comparing claims',
        'A Gemini agent extracts arguments and cross-checks figures. A second agent identifies where sources agree, where they differ and where bias may affect the conclusions.',
      ],
      [
        'Review and export',
        'I used Streamlit session state so researchers can pause, check citations and refine a query. A separate agent exports the structured findings to a Notion page.',
      ],
    ]}
  />
);
