import { practiceName } from './practice';
import { BookCallLink } from './site-chrome';

const services = [
  {
    theme: 'career',
    section: 'career-guidance',
    icon: 'compass',
    title: 'Career guidance',
    description: 'Explore study choices, career paths, or a change in direction through your interests and strengths.',
    summary: 'Explore career guidance',
    details: ['Bring a decision you’re weighing, such as choosing a school stream, comparing college courses, or reconsidering the path you’re on. Explore what fits your interests and strengths and which options are worth looking into next.'],
  },
  {
    theme: 'growth',
    section: 'personal-growth',
    icon: 'sprout',
    title: 'Personal growth',
    description: 'Space for teens and young adults to talk through confidence, everyday stress, and periods of change.',
    summary: 'Explore personal growth',
    details: ['You might be settling into college, feeling unsure about a decision, or finding it difficult to speak up. Bring a situation you’d like to talk through and explore one change you could try.'],
  },
  {
    theme: 'family',
    section: 'parents',
    icon: 'people',
    title: 'Parents & schools',
    description: 'Guidance for parents and workshop ideas for schools supporting teenagers’ wellbeing and development.',
    summary: 'Explore parent and school support',
    details: [
      'Parents can talk through how to support a teenager through a transition or help them weigh a decision.',
      'School staff can discuss workshop ideas for students, such as life skills and student wellbeing.',
    ],
  },
];

function ServiceCard({ service }) {
  return (
    <article className={`path path-${service.theme}`}>
      <span className={`path-icon icon-${service.icon}`} aria-hidden="true"></span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <details>
        <summary>{service.summary}</summary>
        <div className="path-details">
          {service.details.map(detail => <p key={detail}>{detail}</p>)}
          <div className="path-links">
            <BookCallLink className="path-booking" label="Book a Call" />
            <a className="text-link" href={`/services#${service.section}`}>
              {service.theme === 'family' ? 'See parent guidance' : 'See service details'} <span aria-hidden="true">↗</span>
            </a>
            {service.theme === 'family' && (
              <a className="text-link" href="/services#schools">See workshops <span aria-hidden="true">↗</span></a>
            )}
          </div>
        </div>
      </details>
    </article>
  );
}

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="shell hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Career guidance &amp; personal growth</p>
          <h1 id="hero-title">Find clarity for<br /><em>your next step.</em></h1>
          <p className="hero-intro">Choosing a career, finding your footing as a young adult, or supporting a teenager through change? We start by understanding what matters to you.</p>
          <BookCallLink className="button-primary hero-action" label="Book a Call" />
        </div>
        <div className="hero-visual">
          <img className="hero-image" src="/images/hero.webp" alt="Two people talk across a table with an open notebook about possible next steps." width="1448" height="1086" fetchPriority="high" />
        </div>
      </section>

      <section className="support" id="support" aria-labelledby="support-title">
        <div className="shell">
          <div className="section-heading">
            <h2 id="support-title">Where would you like to begin?</h2>
            <p>Choose the starting point that feels closest to what brought you here.</p>
          </div>
          <div className="path-grid">
            {services.map(service => <ServiceCard key={service.theme} service={service} />)}
          </div>
        </div>
      </section>

      <section className="shell first-call" id="first-call" aria-labelledby="first-call-title">
        <h2 id="first-call-title">What to expect on your first call</h2>
        <ol className="call-steps">
          <li><strong>Tell Asha what brought you here.</strong> Start with a decision, a change you’re navigating, or a question about support.</li>
          <li><strong>Ask about working together.</strong> You can ask which service fits, who should join a session, and what it would involve.</li>
          <li><strong>Decide on a next step.</strong> Talk through what might help and whether you’d like to arrange a session.</li>
        </ol>
      </section>

      <section className="shell about" id="about" aria-labelledby="about-title">
        <figure className="about-portrait">
          <img src="/images/portrait-illustration.webp" alt="Painted portrait of a woman in a sage-green blouse." width="960" height="720" loading="lazy" decoding="async" />
          <figcaption>AI-generated illustration</figcaption>
        </figure>
        <div className="about-copy">
          <h2 id="about-title">Meet Asha</h2>
          <p>A psychologist with a master’s degree in applied psychology, she has worked in career guidance, emotional counselling, and life-skills education. She has also led workshops for children and parents.</p>
          <div className="practice-purpose">
            <h3>What guides the practice</h3>
            <p>Asha helps young people understand what matters to them, explore their options, and make their own decisions. Her goal is for them to carry that confidence into future choices, with support from the adults around them.</p>
          </div>
        </div>
      </section>

      <section className="shell questions" id="questions" aria-labelledby="questions-title">
        <div>
          <h2 id="questions-title">Before you begin</h2>
          <p>A few things you might want to know.</p>
        </div>
        <div className="answers">
          <details>
            <summary>Who is this for?</summary>
            <p>{practiceName} is for teenagers and young adults considering a study or career decision or looking for personal growth support. Parents and schools can also discuss ways to support young people.</p>
          </details>
          <details>
            <summary>Can a parent start the conversation?</summary>
            <p>Parents can use the introductory call to ask about support for their teenager and discuss whether the teenager or a parent should join a follow-up session.</p>
          </details>
          <details>
            <summary>Do I need to prepare anything for the call?</summary>
            <p>You can start with a question or an example of a decision you’re facing. It’s fine to reach out while you’re still figuring out what kind of support would help.</p>
          </details>
          <details>
            <summary>Can schools discuss a workshop?</summary>
            <p>School staff can use the introductory call to share the students’ age group, the topic they have in mind, and when they’d like to hold a workshop.</p>
          </details>
          <details>
            <summary>Will sessions be online?</summary>
            <p>Online sessions are the planned starting point. The booking page shows available times for a call.</p>
          </details>
          <details>
            <summary>Will there be career assessments?</summary>
            <p>Career assessments are planned for a later phase. The initial focus is on conversations and guidance.</p>
          </details>
        </div>
      </section>
    </main>
  );
}
