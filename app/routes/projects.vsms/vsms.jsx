import { CaseStudy } from '~/layouts/case-study';
import { baseMeta } from '~/utils/meta';
import dashboard from '~/assets/p2.png';
import login from '~/assets/p22.png';
const description =
  'I built a sales dashboard where managers can track field visits, compare territories and see how daily revenue measures up against targets.';

export const meta = () =>
  baseMeta({ title: 'VillageKart VSMS', description, prefix: 'Projects' });

export const Vsms = () => (
  <CaseStudy
    slug="vsms"
    category="Field sales · Analytics"
    summary={description}
    stack={['React', 'Node.js', 'Express', 'PostgreSQL', 'Render']}
    images={[
      [dashboard, 'Business intelligence dashboard and territory map'],
      [login, 'VillageKart sales team sign-in'],
    ]}
    sections={[
      [
        'Field activity',
        'Sales teams needed a consistent record of agent visits and completed sales. I digitized the logs so managers can follow activity in real time and trace changes through a transaction history.',
      ],
      [
        'Sales and incentives',
        'Managers sign in to compare regional sales trends and agent rankings. The system calculates commissions from each agent’s performance against targets.',
      ],
      [
        'Concurrent updates',
        'I separated the React interface from the Express API and optimized PostgreSQL indexes and queries for concurrent sales entries. I used Render for deployment and monitoring.',
      ],
    ]}
  />
);
