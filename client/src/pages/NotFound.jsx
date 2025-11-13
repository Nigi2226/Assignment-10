import { Link } from 'react-router-dom';
import { FiArrowLeftCircle } from 'react-icons/fi';

function NotFound() {
  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <div
        className="card"
        style={{
          alignItems: 'center',
          textAlign: 'center',
          gap: '1.5rem',
          padding: '3rem',
        }}
      >
        <span className="hero-badge">404 — Page not found</span>
        <h1 className="section-heading">This route drifted off-grid</h1>
        <p className="section-subheading" style={{ maxWidth: '520px' }}>
          The page you&apos;re looking for doesn&apos;t exist or may have been moved. Let&apos;s get
          you back to the dashboard where the action happens.
        </p>
        <Link to="/" className="btn">
          <FiArrowLeftCircle /> Return home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;


