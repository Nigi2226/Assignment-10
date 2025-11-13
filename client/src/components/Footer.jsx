import { Link } from 'react-router-dom';
import { FiMail, FiGithub, FiLinkedin, FiX } from 'react-icons/fi';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-wrapper">
      <div className="container footer">
        <div className="footer-brand">
          <div className="brand-logo">FM</div>
          <div>
            <h3>Freelance MarketPlace</h3>
            <p>
              A trusted platform connecting ambitious clients with top-tier
              freelance talent around the globe.
            </p>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <h4>Platform</h4>
            <ul>
              <li>
                <Link to="/all-jobs">Browse Jobs</Link>
              </li>
              <li>
                <Link to="/add-job">Post a Job</Link>
              </li>
              <li>
                <Link to="/my-added-jobs">Manage Jobs</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Stay Connected</h4>
            <ul className="footer-social">
              <li>
                <a href="mailto:support@freelancemarketplace.com">
                  <FiMail />
                  support@freelancemarketplace.com
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FiGithub />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FiLinkedin />
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://x.com" target="_blank" rel="noreferrer">
                  <FiX />
                  Follow on X
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {currentYear} Freelance MarketPlace. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;

