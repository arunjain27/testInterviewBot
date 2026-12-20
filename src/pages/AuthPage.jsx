import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { apiRequest, getDeviceId, setToken } from '../lib/api';

export function AuthPage({ setUser }) {
  const [params] = useSearchParams();
  const [mode, setMode] = useState(params.get('mode') === 'register' ? 'register' : 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const path = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const body =
        mode === 'register'
          ? { name, email, password, deviceId: getDeviceId() }
          : { email, password, deviceId: getDeviceId() };

      const data = await apiRequest(path, { method: 'POST', body, auth: false });
      setToken(data.token);
      setUser(data.user);
      navigate(params.get('next') || '/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="container">
      <div className="card authBox">
        <div className="tabs">
          <button
            type="button"
            className={`btn ${mode === 'login' ? 'primary' : ''}`}
            onClick={() => { setMode('login'); setError(''); }}
          >
            Sign in
          </button>
          <button
            type="button"
            className={`btn ${mode === 'register' ? 'primary' : ''}`}
            onClick={() => { setMode('register'); setError(''); }}
          >
            Create Account
          </button>
        </div>

        {mode === 'register' && (
          <div className="alert ok">Includes a <strong>30-minute free trial</strong> (1 trial per device).</div>
        )}
        {error && <div className="alert err">{error}</div>}

        <form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <label className="field">
              Full Name
              <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Arun Jain" />
            </label>
          )}
          <label className="field">
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" />
          </label>
          <label className="field">
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} placeholder="At least 6 characters" />
          </label>
          <button type="submit" className="btn primary" style={{ width: '100%' }} disabled={busy}>
            {busy ? 'Please wait…' : mode === 'register' ? 'Create Account & Start Trial' : 'Sign In'}
          </button>
        </form>
      </div>
    </main>
  );
}
