import { Link, NavLink, useNavigate } from 'react-router-dom';
import { setToken } from '../lib/api';

export function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  function handleLogout() {
    setToken('');
    setUser(null);
    navigate('/');
  }

  return (
    <header className="navWrap">
      <div className="container nav">
        <Link to="/" className="brand">
          <span className="brandLogo">C</span>
          <span>CloakCue</span>
        </Link>

        <nav className="navLinks">
          <NavLink to="/" end>Overview</NavLink>
          <NavLink to="/pricing">Pricing</NavLink>
          <NavLink to="/download">Download</NavLink>
          {user && <NavLink to="/dashboard">Dashboard</NavLink>}
        </nav>

        <div className="navActions">
          {user ? (
            <>
              <Link to="/dashboard" className="btn sm">{user.name.split(' ')[0]}</Link>
              <button type="button" className="btn sm" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/auth" className="btn sm">Sign in</Link>
              <Link to="/download" className="btn primary sm">Download</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
