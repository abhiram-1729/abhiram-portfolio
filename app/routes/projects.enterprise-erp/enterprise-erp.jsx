import { CaseStudy } from '~/layouts/case-study';
import { baseMeta } from '~/utils/meta';
import dashboard from '~/assets/p1.png';
import login from '~/assets/p11.png';
const description =
  'I built a shared platform for vendor, HR and inventory teams. Staff sign in once, and each service checks which records they can access.';

export const meta = () =>
  baseMeta({ title: 'Enterprise ERP', description, prefix: 'Projects' });

export const EnterpriseErp = () => (
  <CaseStudy
    slug="enterprise-erp"
    category="Enterprise software"
    summary={description}
    stack={['Node.js', 'Express', 'React', 'PostgreSQL', 'Prisma', 'JWT', 'Argon2']}
    images={[
      [dashboard, 'ERP dashboard with sales and order activity'],
      [login, 'Staff sign-in portal'],
    ]}
    sections={[
      [
        'One platform, separate services',
        'I split customer services, partner operations, workforce management and inventory into separate services connected through REST APIs. This lets each team follow its own workflow while sharing a common identity system.',
      ],
      [
        'Access by role',
        'The identity service hashes passwords with Argon2 and issues signed JWTs at sign-in. Each service checks the roles in the token before returning data or accepting changes.',
      ],
      [
        'Daily operations',
        'Vendors can onboard partners, settle tickets and apply commission rules. HR staff manage attendance, leave and payroll. Inventory teams see stock changes in real time, receive low-stock alerts and can trace transactions through an audit log.',
      ],
      [
        'Faster reporting',
        'I normalized the PostgreSQL tables and tuned indexes for joins between inventory and settlement records. Those queries ran in under 50 milliseconds.',
      ],
    ]}
  />
);
