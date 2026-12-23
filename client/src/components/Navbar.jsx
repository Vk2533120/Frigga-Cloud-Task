export default function Navbar({ user, onNavigate, onLogout }) {
  return (
    <nav className="navbar">
      <button className="brand" onClick={() => onNavigate('puzzles')}>Seating Puzzles</button>
      <div className="nav-links">
        <button className="btn" onClick={() => onNavigate('puzzles')}>Puzzles</button>
        {user ? (
          <>
            <button className="btn" onClick={() => onNavigate('dashboard')}>Dashboard</button>
            <span className="nav-user">Hi, {user.name}</span>
            <button className="btn" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <button className="btn" onClick={() => onNavigate('login')}>Login</button>
            <button className="btn primary" onClick={() => onNavigate('register')}>Register</button>
          </>
        )}
      </div>
    </nav>
  );
}