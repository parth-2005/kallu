import { pageMetadata } from '../page-metadata';

export const metadata = pageMetadata(
  'Privacy & appointments | Aatmann',
  'Information about booking data, privacy, and changing an Aatmann appointment.',
);

export default function PoliciesPage() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="shell guide-hero policy-hero" aria-labelledby="policies-title">
        <div>
          <p className="eyebrow">Practice information</p>
          <h1 id="policies-title">Privacy &amp; <em>appointments.</em></h1>
        </div>
        <nav className="guide-nav" aria-label="Jump to practice information">
          <a href="#privacy">Privacy &amp; booking data <span aria-hidden="true">↓</span></a>
          <a href="#appointments">Appointment changes <span aria-hidden="true">↓</span></a>
          <a href="#scope">Scope of support <span aria-hidden="true">↓</span></a>
        </nav>
      </section>

      <div className="shell guide-list">
        <section className="guide-row" id="privacy" aria-labelledby="privacy-title">
          <h2 id="privacy-title">Privacy &amp; booking data</h2>
          <div className="guide-copy">
            <h3>Booking an introductory call</h3>
            <p>Booking opens Google Calendar, where you enter the contact information needed to schedule and receive updates about your call. Share scheduling details in the form and save personal concerns for the conversation.</p>
            <h3 id="under-18">Privacy and consent for under-18s</h3>
            <p>A parent can arrange the introductory call. Before a follow-up involving someone under 18, discuss consent, who will attend, and what information may be shared with a parent or caregiver.</p>
          </div>
        </section>
        <section className="guide-row" id="appointments" aria-labelledby="appointments-title">
          <h2 id="appointments-title">Appointment changes</h2>
          <div className="guide-copy">
            <h3>Changing an introductory call</h3>
            <p>Use the cancellation link in your booking confirmation. To choose a different time, check the booking calendar for another available slot.</p>
            <h3>Follow-up sessions</h3>
            <p>Confirm the payment, cancellation, rescheduling, and refund terms before booking a follow-up session.</p>
          </div>
        </section>
        <section className="guide-row" id="scope" aria-labelledby="scope-title">
          <h2 id="scope-title">Scope of support</h2>
          <div className="guide-copy">
            <p>Aatmann provides scheduled career guidance and personal growth support. If you’re seeking therapy or a clinical assessment, speak with a qualified mental health professional about the support you need.</p>
            <p>For immediate danger, contact your local emergency services.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
