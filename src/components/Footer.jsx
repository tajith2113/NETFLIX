
import React from "react";

function Footer() {
  return (
    <footer className="netflix-footer">
      <div className="footer-container">

        {/* Social Media Links */}
        <div className="footer-social">
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            f
          </a>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            ◎
          </a>

          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
          >
            ▶
          </a>
          <a href="https://www.netflix.com" target="_blank" rel="noreferrer" aria-label="Netflix">
            N
          </a>
        </div>

        {/* Footer Links */}
        <div className="footer-links">
          <a href="#audio">Audio Description</a>
          <a href="#help">Help Centre</a>
          <a href="#account">Account</a>
          <a href="#media">Media Centre</a>

          <a href="#investor">Investor Relations</a>
          <a href="#jobs">Jobs</a>
          <a href="#terms">Terms of Use</a>
          <a href="#privacy">Privacy</a>

          <a href="#legal">Legal Notices</a>
          <a href="#cookies">Cookie Preferences</a>
          <a href="#corporate">Corporate Information</a>
          <a href="#contact">Contact Us</a>
        </div>

        <button className="service-code">
          Service Code
        </button>

        <p className="footer-copyright">
          © 2026 Netflix Clone. Created for learning purposes.
        </p>

        <p className="footer-disclaimer">
          This is a demo project and is not affiliated with Netflix.
        </p>

      </div>
    </footer>
  );
}

export default Footer;
