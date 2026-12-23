import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import PuzzleList from './components/PuzzleList';
import PuzzlePage from './components/PuzzlePage';
import AuthForm from './components/AuthForm';
import Dashboard from './components/Dashboard';

function AppContent() {
  const { user, loading, logout } = useAuth();
  // view = which screen is showing, e.g. { name: 'puzzle', id: '...' }
  const [view, setView] = useState({ name: 'puzzles' });

  if (loading) return <p className="status">Loading...</p>;

  // The dashboard needs a login, so send visitors to the login form instead
  const page = view.name === 'dashboard' && !user ? 'login' : view.name;
  const afterAuth = () => setView(view.returnTo || { name: 'puzzles' });

  return (
    <div className="app">
      <Navbar
        user={user}
        onNavigate={(name) => setView({ name })}
        onLogout={() => { logout(); setView({ name: 'puzzles' }); }}
      />
      <main>
        {page === 'puzzles' && (
          <>
            <p className="intro">Read the clues, drag each person into a seat, then submit.</p>
            <PuzzleList onSelect={(id) => setView({ name: 'puzzle', id })} />
          </>
        )}
        {page === 'puzzle' && (
          <PuzzlePage
            id={view.id}
            onBack={() => setView({ name: 'puzzles' })}
            onLogin={() => setView({ name: 'login', returnTo: view })}
          />
        )}
        {(page === 'login' || page === 'register') && (
          <AuthForm
            key={page}
            mode={page}
            onSuccess={afterAuth}
            onSwitch={() =>
              setView({ name: page === 'login' ? 'register' : 'login', returnTo: view.returnTo })
            }
          />
        )}
        {page === 'dashboard' && <Dashboard onPlay={(id) => setView({ name: 'puzzle', id })} />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}