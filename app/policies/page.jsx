export const metadata = {
  title: 'Privacy & appointments | Aatmann',
  description: 'Information about booking data, privacy, and changing an Aatmann appointment.',
};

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
        </nav>
      </section>

      <div className="shell guide-list">
        <section className="guide-row" id="privacy" aria-labelledby="privacy-title">
          <h2 id="privacy-title">Privacy &amp; booking data</h2>
          <div className="guide-copy">
            <h3>Booking an introductory call</h3>
            <p>Booking opens Google Calendar. The contact details you enter there are used to arrange the appointment and send booking updates. Keep the booking fields to scheduling details and bring personal concerns to the call.</p>
            <h3>Questions about your information</h3>
            <p>Before arranging a follow-up session, ask Asha how information shared in sessions is handled, including what may be shared with a parent or caregiver.</p>
          </div>
        </section>
        <section className="guide-row" id="appointments" aria-labelledby="appointments-title">
          <h2 id="appointments-title">Appointment changes</h2>
          <div className="guide-copy">
            <h3>Changing an introductory call</h3>
            <p>Open your booking confirmation to find the options for changing or cancelling your call.</p>
            <h3>Follow-up sessions</h3>
            <p>Confirm any payment, cancellation, rescheduling, and refund terms with Asha before booking a follow-up session.</p>
          </div>
        </section>
      </div>
    </main>
  );
}
