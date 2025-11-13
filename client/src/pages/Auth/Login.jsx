import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiLogIn, FiMail } from 'react-icons/fi';
import useAuthContext from '../../hooks/useAuth';
import './Auth.css';

function Login() {
  const { login, loginWithGoogle } = useAuthContext();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const from = location.state?.from?.pathname ?? '/';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login(formData.email, formData.password);
      toast.success('Welcome back! You are now logged in.');
      navigate(from, { replace: true });
    } catch (error) {
      const message =
        error?.message ?? 'We could not sign you in. Please check your credentials.';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      toast.success('Logged in with Google.');
      navigate(from, { replace: true });
    } catch (error) {
      const message = error?.message ?? 'Google sign-in failed. Please try again.';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container auth-page">
      <div className="auth-intro">
        <span className="hero-badge">
          <FiLogIn /> Freelancer access
        </span>
        <h1>Sign in to keep shipping brilliant work</h1>
        <p>
          Access private briefs, manage your accepted tasks, and stay synced with clients through
          real-time updates. Your workbench is just one sign-in away.
        </p>
      </div>
      <form className="auth-form" onSubmit={handleLogin}>
        <div>
          <h2>Login</h2>
          <p style={{ color: 'var(--color-muted)', margin: 0 }}>
            Welcome back! Please enter your credentials.
          </p>
        </div>
        <label htmlFor="email">
          Email address
          <input
            id="email"
            name="email"
            type="email"
            className="input"
            placeholder="you@company.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>
        <label htmlFor="password">
          Password
          <input
            id="password"
            name="password"
            type="password"
            className="input"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </label>
        <div className="auth-meta">
          <span>Forgot password?</span>
          <Link to="/register">Need an account?</Link>
        </div>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
        <div className="auth-divider">or continue with</div>
        <button
          type="button"
          className="auth-google"
          onClick={handleGoogle}
          disabled={loading}
        >
          <FiMail /> Google
        </button>
        <p className="auth-footnote">
          By signing in you agree to our transparent working agreements and community guidelines.
        </p>
      </form>
    </div>
  );
}

export default Login;


