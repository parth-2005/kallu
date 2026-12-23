import { BookCallLink } from '../site-chrome';

export const metadata = {
  title: 'Services | Aatmann',
  description: 'Explore career guidance, personal growth sessions, parent consultations, and school workshops with Asha.',
};

const services = [
  {
    id: 'career-guidance',
    category: 'For students and young adults',
    title: 'Career guidance',
    fit: 'You’re choosing a school stream, comparing college courses, or rethinking a path you’ve already started.',
    session: 'Bring one decision you’re weighing. Asha helps you examine your interests and strengths, compare options, and identify what to look into next.',
    detail: 'Sessions currently focus on conversation and guidance. Career assessments are planned for a later phase.',
  },
  {
    id: 'personal-growth',
    category: 'For teens and young adults',
    title: 'Personal growth',
    fit: 'You’re settling into a new environment, finding it hard to speak up, or working through everyday stress and change.',
    session: 'Bring a situation you’d like to look at more closely. Together you can explore what feels difficult and choose one change to try.',
    detail: 'The focus is confidence, everyday stress, and life transitions. If you’re looking for therapy or a clinical assessment, ask Asha about suitable support before arranging a session.',
  },
  {
    id: 'parents',
    category: 'For parents and caregivers',
    title: 'Parent guidance',
    fit: 'You want to support a teenager through a transition or help them weigh a decision while giving them room to make it.',
    session: 'Parents can start with an introductory call. Use it to ask about the right kind of support, who should join a follow-up, and how Asha handles consent and sharing information with parents.',
  },
  {
    id: 'schools',
    category: 'For educators and school staff',
    title: 'School workshops',
    fit: 'You’re exploring a workshop on life skills or student wellbeing for your school.',
    session: 'Bring your students’ age group, approximate group size, the topic you have in mind, and your preferred dates to the introductory call. Discuss the format and what you want students to take away.',
  },
];

export default function ServicesPage() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="shell guide-hero" aria-labelledby="services-title">
        <div>
          <p className="eyebrow">Aatmann services</p>
          <h1 id="services-title">Ways to work <em>together.</em></h1>
        </div>
        <div className="guide-intro">
          <p>Explore what each service offers before booking an introductory call with Asha.</p>
          <nav className="service-index" aria-label="Jump to a service">
            {services.map(({ id, title }) => <a href={`#${id}`} key={id}>{title} <span aria-hidden="true">↓</span></a>)}
          </nav>
        </div>
      </section>

      <div className="shell guide-list">
        {services.map(({ id, category, title, fit, session, detail }) => (
          <section className="guide-row" id={id} key={id} aria-labelledby={`${id}-title`}>
            <div>
              <p className="eyebrow">{category}</p>
              <h2 id={`${id}-title`}>{title}</h2>
            </div>
            <div className="guide-copy">
              <p>{fit}</p>
              <h3>What to expect</h3>
              <p>{session}</p>
              {detail && <p>{detail}</p>}
            </div>
          </section>
        ))}
        <section className="guide-row" id="session-details" aria-labelledby="session-details-title">
          <h2 id="session-details-title">Sessions &amp; fees</h2>
          <div className="guide-copy">
            <p>Use the introductory call to ask about the format, duration, and fees for working together before deciding on a follow-up session. The booking calendar shows available times for the introductory call.</p>
            <BookCallLink className="button-primary" />
          </div>
        </section>
      </div>
    </main>
  );
}
