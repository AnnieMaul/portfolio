export default function Contact() {
  return (
    <>
      <div className="contact-section" id="contact">
        <div className="contact-inner">
          <div className="contact-left">
            <p className="contact-label">Let&apos;s Connect</p>
            <h2 className="contact-headline">
              Open to select<br />conversations.
            </h2>
            <p className="contact-sub">
              Whether you&apos;re exploring advisory roles, design leadership
              opportunities, or want to talk about the craft — reach out. All
              initial conversations are held in confidence.
            </p>
          </div>

          <div className="contact-right">
            <a className="contact-item" href="mailto:hello@example.com">
              <div>
                <p className="contact-item-label">Email</p>
                <p>hello@example.com</p>
              </div>
              <span className="contact-arrow">↗</span>
            </a>
            <a
              className="contact-item"
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div>
                <p className="contact-item-label">LinkedIn</p>
                <p>linkedin.com/in/yourname</p>
              </div>
              <span className="contact-arrow">↗</span>
            </a>
            <a className="contact-item" href="/resume.pdf" target="_blank">
              <div>
                <p className="contact-item-label">Resume</p>
                <p>Download CV (PDF)</p>
              </div>
              <span className="contact-arrow">↓</span>
            </a>
          </div>
        </div>
      </div>

      <footer className="footer">
        <p className="footer-copy">
          © {new Date().getFullYear()} — All rights reserved. Project details subject to NDA.
        </p>
        <p className="footer-nda">
          Confidential · Do not reproduce or distribute
        </p>
      </footer>
    </>
  );
}
