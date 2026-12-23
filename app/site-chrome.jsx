import { practiceName } from './practice';

const contactEmail = process.env.SITE_CONTACT_EMAIL?.trim();

export function BookCallLink({ className = '', label = 'Book an introductory call' }) {
  return (
    <a className={`button ${className}`} href="https://calendar.app.google/7EnRtmsMPWEAi7SV9" target="_blank" rel="noopener">
      {label}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

function NavigationLinks({ includeBooking = true }) {
  return (
    <>
      <a href="/services">Services</a>
      <a href="/#first-call">First call</a>
      <a href="/#about">About</a>
      <a href="/#questions">FAQs</a>
      {includeBooking && <BookCallLink className="button-header" label="Book" />}
    </>
  );
}

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="/" aria-label={`${practiceName} home`}>
            <span className="monogram" aria-hidden="true"></span>{practiceName}<span className="wordmark-period" aria-hidden="true">.</span>
          </a>
          <nav className="site-nav" aria-label="Main"><NavigationLinks /></nav>
          <div className="mobile-actions">
            <BookCallLink className="button-header" label="Book" />
            <details className="mobile-menu">
              <summary className="menu-toggle"><span className="menu-icon" aria-hidden="true"></span>Menu</summary>
              <nav className="site-nav" aria-label="Main"><NavigationLinks includeBooking={false} /></nav>
            </details>
          </div>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="enquiry">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-contact">
            <a className="wordmark footer-wordmark" href="/" aria-label={`${practiceName} home`}>
              {practiceName}<span className="wordmark-period" aria-hidden="true">.</span>
            </a>
            <p>Talk with Asha about career guidance, personal growth, or support for a teenager or school.</p>
            <BookCallLink className="button-primary" />
            {contactEmail && <a className="footer-email" href={`mailto:${contactEmail}`}>Email Asha</a>}
          </div>
          <nav className="footer-nav" aria-labelledby="footer-explore">
            <h2 id="footer-explore">Explore</h2>
            <a href="/services">Services</a>
            <a href="/#about">Meet Asha</a>
            <a href="/#questions">FAQs</a>
          </nav>
          <nav className="footer-nav" aria-labelledby="footer-practice">
            <h2 id="footer-practice">Practice information</h2>
            <a href="/services#parents">Parent guidance</a>
            <a href="/services#schools">School workshops</a>
            <a href="/policies#privacy">Privacy &amp; booking data</a>
            <a href="/policies#appointments">Appointment changes</a>
            <a href="/policies#scope">Scope of support</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}
