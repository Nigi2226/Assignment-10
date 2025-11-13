import './LoadingSpinner.css';

function LoadingSpinner({ label = 'Loading' }) {
  return (
    <div className="spinner-wrapper" role="status" aria-live="polite">
      <div className="spinner" />
      <span className="spinner-label">{label}</span>
    </div>
  );
}

export default LoadingSpinner;

