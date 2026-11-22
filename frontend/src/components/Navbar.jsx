import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';

export default function Navbar() {
  const { currentUser, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <span className="brand">Sherap's Portfolio</span>
      <div className="links">
        <NavLink to="/" end>Home</NavLink>
        {currentUser && <NavLink to="/education">Education</NavLink>}
        {currentUser && <NavLink to="/projects">Projects</NavLink>}
        <NavLink to="/contact">Contact</NavLink>
        {isAdmin && <NavLink to="/messages">Messages</NavLink>}
      </div>
      <div className="links">
        {currentUser ? (
          <>
            <span className="who">{currentUser.name} ({currentUser.role})</span>
            <button className="btn small" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/signin">Login</NavLink>
            <NavLink to="/signup">Register</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
