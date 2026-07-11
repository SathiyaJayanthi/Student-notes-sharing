import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { currentUser, profile, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/browse"><strong>Student Notes</strong></Link>
      <div className="nav-links">
        <NavLink to="/browse">Browse</NavLink>
        {currentUser ? (
          <>
            <NavLink to="/upload">Upload</NavLink>
            <NavLink to="/library">My Library</NavLink>
            {profile?.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
            <span>Hi, {profile?.name || currentUser.email}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/signup">Signup</NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
