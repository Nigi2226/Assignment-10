import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiUserPlus } from 'react-icons/fi';
import useAuthContext from '../../hooks/useAuth';
import './Auth.css';

const initialState = {
  name: '',
  email: '',
  password: '',
  photoURL: '',
};

function Register() {
  const { register, loginWithGoogle } = useAuthContext();
  const [formData, setFormData] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validatePassword = (password) => {
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasLength = password.length >= 6;
    if (!hasUppercase || !hasLowercase || !hasLength) {
      throw new Error(
        'Password must be at least 6 characters and include uppercase and lowercase letters.',
      );
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      validatePassword(formData.password);
    } catch (error) {
      toast.error(error.message);
      return;
    }

    setLoading(true);
    try {
      await register(formData);
      toast.success('Welcome aboard! Your account has been created.');
      navigate('/', { replace: true });
    } catch (error) {
      const message =
        error?.message ?? 'We could not complete your registration. Please try again.';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      toast.success('Signed up with Google.');
      navigate('/', { replace: true });
    } catch (error) {
      const message = error?.message ?? 'Google sign-in failed.';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container auth-page">
      <div className="auth-intro">
        <span className="hero-badge">
          <FiUserPlus /> New talent onboarding
        </span>
        <h1>Create an account and join premium projects</h1>
        <p>
          Set up your profile so clients can understand your craft, review your expertise, and
          collaborate without friction.
        </p>
      </div>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div>
          <h2>Register</h2>
          <p style={{ color: 'var(--color-muted)', margin: 0 }}>
            Share a few details to access premium project briefs.
          </p>
        </div>
        <label htmlFor="name">
          Name
          <input
            id="name"
            name="name"
            type="text"
            className="input"
            placeholder="Avery Johnson"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>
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
        <label htmlFor="photoURL">
          Photo URL
          <input
            id="photoURL"
            name="photoURL"
            type="url"
            className="input"
            placeholder="https://images.unsplash.com/..."
            value={formData.photoURL}
            onChange={handleChange}
          />
        </label>
        <label htmlFor="password">
          Password
          <input
            id="password"
            name="password"
            type="password"
            className="input"
            placeholder="At least 6 characters"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </label>
        <p className="auth-footnote" style={{ textAlign: 'left' }}>
          Password must include at least one uppercase letter, one lowercase letter, and be six or
          more characters.
        </p>
        <button type="submit" className="btn" disabled={loading}>
          {loading ? 'Creating account…' : 'Create account'}
        </button>
        <div className="auth-divider">or continue with</div>
        <button
          type="button"
          className="auth-google"
          onClick={handleGoogle}
          disabled={loading}
        >
          Continue with Google
        </button>
        <p className="auth-footnote">
          Already a member? <Link to="/login">Sign in</Link>
        </p>
      </form>
    </div>
  );
}

export default Register;


