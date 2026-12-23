import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function AuthForm({ mode, onSuccess, onSwitch }) {
  const { login, register } = useAuth();
  const isRegister = mode === 'register';
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (isRegister && !form.name.trim()) return setError('Please enter your name');
    if (!form.email.trim() || !form.password) return setError('Email and password are required');
    if (isRegister && form.password.length < 6)
      return setError('Password must be at least 6 characters');

    setBusy(true);
    try {
      if (isRegister) await register(form.name, form.email, form.password);
      else await login(form.email, form.password);
      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="panel auth-form" onSubmit={handleSubmit}>
      <h2>{isRegister ? 'Create an account' : 'Log in'}</h2>
      {isRegister && (
        <label>Name
          <input value={form.name} onChange={update('name')} autoComplete="name" />
        </label>
      )}
      <label>Email
        <input type="email" value={form.email} onChange={update('email')} autoComplete="email" />
      </label>
      <label>Password
        <input
          type="password"
          value={form.password}
          onChange={update('password')}
          autoComplete={isRegister ? 'new-password' : 'current-password'}
        />
      </label>
      {error && <p className="status error">{error}</p>}
      <button className="btn primary" type="submit" disabled={busy}>
        {busy ? 'Please wait...' : isRegister ? 'Register' : 'Log in'}
      </button>
      <p>
        {isRegister ? 'Already have an account? ' : 'New here? '}
        <button type="button" className="link-btn" onClick={onSwitch}>
          {isRegister ? 'Log in' : 'Register'}
        </button>
      </p>
    </form>
  );
}