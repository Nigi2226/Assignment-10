import { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiLogOut } from 'react-icons/fi';
import useAuthContext from '../hooks/useAuth';
import ThemeToggle from './ThemeToggle';
import { useTheme } from '../providers/ThemeProvider';
import './Navbar.css';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'All Jobs', path: '/all-jobs' },
  { label: 'Add a Job', path: '/add-job', private: true },
  { label: 'My Added Jobs', path: '/my-added-jobs', private: true },
  { label: 'My Accepted Tasks', path: '/my-accepted-tasks', private: true },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuthContext();
  const { theme } = useTheme();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Failed to logout', error);
    }
  };

  const renderLinks = (isMobile = false) =>
    navLinks
      .filter((link) => !link.private || user)
      .map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            [
              'nav-link',
              isActive ? 'nav-link-active' : '',
              isMobile ? 'nav-link-mobile' : '',
            ]
              .filter(Boolean)
              .join(' ')
          }
        >
          {link.label}
        </NavLink>
      ));

  return (
    <header className="navbar-wrapper">
      <div className="container navbar">
        <Link to="/" className="navbar-brand">
          <div className="brand-logo">FM</div>
          <div>
            <span className="brand-title">Freelance MarketPlace</span>
            <span className="brand-subtitle">Work smarter, deliver better</span>
          </div>
        </Link>
        <nav className="nav-links desktop-only">{renderLinks()}</nav>
        <div className="navbar-actions">
          <ThemeToggle />
          {user ? (
            <div className="navbar-user">
              <button
                type="button"
                className="user-avatar"
                title={user.displayName ?? user.email}
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName ?? user.email} />
                ) : (
                  (user.displayName ?? user.email ?? 'U')[0].toUpperCase()
                )}
              </button>
              <button
                type="button"
                className="btn btn-secondary logout-btn"
                onClick={handleLogout}
              >
                <FiLogOut />
                <span className="logout-text">Log out</span>
              </button>
            </div>
          ) : (
            <div className="auth-links desktop-only">
              <Link
                to="/login"
                className={`btn btn-secondary ${
                  location.pathname === '/login' ? 'btn-active' : ''
                }`}
              >
                Login
              </Link>
              <Link to="/register" className="btn">
                Register
              </Link>
            </div>
          )}
          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            {open ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={`mobile-menu ${theme}`}
          >
            <nav className="nav-links mobile-only">
              {renderLinks(true)}
              {!user && (
                <div className="auth-links">
                  <Link
                    to="/login"
                    className={`btn btn-secondary ${
                      location.pathname === '/login' ? 'btn-active' : ''
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="btn"
                    onClick={() => setOpen(false)}
                  >
                    Register
                  </Link>
                </div>
              )}
              {user && (
                <div className="mobile-user-meta">
                  <p className="mobile-user-name">{user.displayName}</p>
                  <p className="mobile-user-email">{user.email}</p>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;

