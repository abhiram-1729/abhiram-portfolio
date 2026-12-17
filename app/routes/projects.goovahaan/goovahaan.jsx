import { CaseStudy } from '~/layouts/case-study';
import { baseMeta } from '~/utils/meta';

const description =
  'I built a mobile app that helps drivers find a nearby garage, book a service and track repairs through to the final bill.';

export const meta = () =>
  baseMeta({ title: 'goovahaan', description, prefix: 'Projects' });

export const Goovahaan = () => (
  <CaseStudy
    slug="goovahaan"
    category="Automotive · Mobile"
    summary={description}
    stack={['Flutter', 'Dart', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma']}
    steps={['Choose a vehicle', 'Find a garage', 'Book a service', 'Track repairs']}
    sections={[
      [
        'Finding a garage',
        'The Flutter app sends the driver’s GPS coordinates to a NestJS service. I indexed garage locations in PostgreSQL so the service can filter verified garages by distance.',
      ],
      [
        'From booking to billing',
        'Drivers manage vehicle profiles and book appointments in the app. A service ticket connects the appointment to live progress updates and the final bill.',
      ],
      [
        'Partner operations',
        'I built separate web dashboards for agents and administrators. Teams can verify garage partners, onboard customers, manage open tickets and review settlement reports.',
      ],
    ]}
  />
);
