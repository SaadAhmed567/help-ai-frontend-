import { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();

  const getLinkClass = (path) => {
    return location.pathname === path
      ? "nav-link active"
      : "nav-link";
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="logo">HelpHub <span>AI</span></Link>
        <div className="nav-links">
          {user ? (
            <>
              <Link to="/dashboard" className={getLinkClass('/dashboard')}>Dashboard</Link>
              <Link to="/explore" className={getLinkClass('/explore')}>Explore</Link>
              <Link to="/leaderboard" className={getLinkClass('/leaderboard')}>Leaderboard</Link>
              <Link to="/ai-center" className={getLinkClass('/ai-center')}>AI Center</Link>
              <Link to="/notifications" className={getLinkClass('/notifications')}>Notifications</Link>
              <button onClick={logout} className="btn-secondary nav-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/" className={getLinkClass('/')}>Home</Link>
              <Link to="/explore" className={getLinkClass('/explore')}>Explore</Link>
              <Link to="/leaderboard" className={getLinkClass('/leaderboard')}>Leaderboard</Link>
              <Link to="/ai-center" className={getLinkClass('/ai-center')}>AI Center</Link>
              <Link to="/register" className="btn-primary nav-btn">Join the platform</Link>
            </>
          )}
        </div>
      </div>
      <style>{`
        .navbar {
          background-color: var(--bg-base);
          border-bottom: 1px solid var(--border);
          padding: 1rem 0;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
        }
        .logo span {
          color: var(--accent);
        }
        .nav-links {
          display: flex;
          gap: 1.5rem;
          align-items: center;
        }
        .nav-link {
          font-weight: 500;
          color: var(--text-secondary);
          padding: 0.5rem 1rem;
          border-radius: 20px;
          transition: all 0.2s;
        }
        .nav-link:hover {
          color: var(--text-primary);
        }
        .nav-link.active {
          background-color: var(--accent);
          color: white;
        }
        .nav-btn {
          padding: 0.5rem 1.25rem;
          font-size: 0.875rem;
        }
        @media (max-width: 768px) {
          .navbar-container {
            flex-direction: column;
            gap: 1rem;
          }
          .nav-links {
            flex-wrap: wrap;
            justify-content: center;
            gap: 0.75rem;
          }
          .nav-link {
            padding: 0.4rem 0.8rem;
            font-size: 0.875rem;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
