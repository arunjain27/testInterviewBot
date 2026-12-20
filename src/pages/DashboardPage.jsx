import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest, formatMinutes, runCheckout } from '../lib/api';

export function DashboardPage({ user, setUser }) {
  const [payments, setPayments] = useState([]);
  const [busyPlan, setBusyPlan] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
    apiRequest('/api/auth/me')
      .then((d) => {
        setUser(d.user);
        setPayments(d.payments || []);
      })
      .catch(() => {});
  }, [navigate]);

  if (!user) return null;

  const isTrial = user.plan === 'trial';
  const maxSeconds = user.plan === 'pro_quarterly' ? 252000 : user.plan === 'pro_monthly' ? 72000 : 1800;
  const pct = Math.min(100, Math.round(((user.availableSeconds || 0) / maxSeconds) * 100));

  async function handleUpgrade(planId) {
    setErr('');
    setMsg('');
    setBusyPlan(planId);
    try {
      const res = await runCheckout({
        planId,
        user,
        onSuccess: (updated) => setUser(updated),
      });
      if (res?.payment) setPayments((prev) => [res.payment, ...prev]);
      setMsg('Subscription activated! Your new hours are ready to use.');
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusyPlan('');
    }
  }

  async function handleCancel() {
    setErr('');
    setMsg('');
    try {
      const res = await apiRequest('/api/billing/cancel', { method: 'POST' });
      setUser(res.user);
      setMsg('Auto-renewal cancelled. You can keep using your remaining hours until expiry.');
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <main className="container section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 28, margin: 0 }}>Welcome, {user.name}</h1>
          <div style={{ color: 'var(--muted)', fontSize: 14 }}>{user.email}</div>
        </div>
        <Link to="/download" className="btn primary">Download Desktop App</Link>
      </div>

      {err && <div className="alert err">{err}</div>}
      {msg && <div className="alert ok">{msg}</div>}

      <div className="grid2">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3>Current Plan</h3>
            <span className="iconTag" style={{ margin: 0 }}>
              {user.plan.replace('_', ' ').toUpperCase()} · {user.planStatus}
            </span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 10 }}>
            {formatMinutes(user.availableSeconds)} <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--muted)' }}>remaining</span>
          </div>
          <div className="progressTrack">
            <div className="progressFill" style={{ width: `${pct}%` }} />
          </div>
          <p>
            {isTrial
              ? 'Free 30-minute trial. Upgrade anytime to unlock 20–70 hours of live assistance.'
              : `Valid until ${user.planExpiresAt ? new Date(user.planExpiresAt).toLocaleDateString() : 'active period end'}.`}
          </p>
          {!isTrial && user.planStatus === 'active' && (
            <button type="button" className="btn sm" style={{ marginTop: 14 }} onClick={handleCancel}>
              Cancel Renewal
            </button>
          )}
        </div>

        <div className="card">
          <h3>Upgrade or Top-Up Hours</h3>
          <p style={{ marginBottom: 14 }}>
            Instant activation across your account and desktop app.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button
              type="button"
              className="btn primary"
              disabled={busyPlan === 'pro_monthly'}
              onClick={() => handleUpgrade('pro_monthly')}
            >
              {busyPlan === 'pro_monthly' ? 'Processing…' : 'Pro Monthly — ₹499 (20 hrs / 30 days)'}
            </button>
            <button
              type="button"
              className="btn"
              disabled={busyPlan === 'pro_quarterly'}
              onClick={() => handleUpgrade('pro_quarterly')}
            >
              {busyPlan === 'pro_quarterly' ? 'Processing…' : 'Pro Quarterly — ₹1,199 (70 hrs / 90 days)'}
            </button>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <h3 style={{ marginBottom: 10 }}>Billing History</h3>
        {!payments.length ? (
          <p>No payments yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Plan</th>
                <th>Amount</th>
                <th>Provider</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p._id || p.orderId}>
                  <td>{new Date(p.createdAt).toLocaleDateString()}</td>
                  <td>{p.planId}</td>
                  <td>₹{p.amountInr}</td>
                  <td>{p.provider}</td>
                  <td>{p.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </main>
  );
}
