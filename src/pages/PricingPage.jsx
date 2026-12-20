import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest, runCheckout } from '../lib/api';

const FALLBACK_PLANS = [
  {
    id: 'trial',
    name: '30-Min Free Trial',
    priceInr: 0,
    features: [
      '30 minutes live meeting audio + transcript',
      'AI spoken answers & Chat assistant',
      'Stealth overlay, Snip & full-screen capture',
    ],
  },
  {
    id: 'pro_monthly',
    name: 'Pro Monthly',
    priceInr: 499,
    features: [
      '20 hours/month live transcription & AI answers',
      'Multi-screenshot Snip (up to 5) & Watch Screen',
      'Claude + Groq + Gemini priority routing',
      'Cross-session Chat Memory & Interview Review',
    ],
  },
  {
    id: 'pro_quarterly',
    name: 'Pro Quarterly',
    priceInr: 1199,
    features: [
      '70 hours across 3 months (save 20%)',
      'All Pro features & priority support',
      'Unlimited profile & job-description presets',
      'Early access to desktop updates',
    ],
  },
];

export function PricingPage({ user, setUser }) {
  const [plans, setPlans] = useState(FALLBACK_PLANS);
  const [testMode, setTestMode] = useState(false);
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    apiRequest('/api/billing/plans', { auth: false })
      .then((d) => {
        if (Array.isArray(d.plans) && d.plans.length) setPlans(d.plans);
        setTestMode(Boolean(d.testMode));
      })
      .catch(() => {});
  }, []);

  async function handleSelect(plan) {
    setError('');
    if (plan.id === 'trial') {
      navigate(user ? '/dashboard' : '/auth?mode=register');
      return;
    }
    if (!user) {
      navigate(`/auth?mode=register&next=/pricing`);
      return;
    }
    try {
      setBusyId(plan.id);
      await runCheckout({
        planId: plan.id,
        user,
        onSuccess: (updatedUser) => {
          setUser(updatedUser);
          navigate('/dashboard');
        },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId('');
    }
  }

  return (
    <main className="container section">
      <h1 className="sectionTitle" style={{ fontSize: 36 }}>Simple, Transparent Pricing</h1>
      <p className="sectionSub">Start with 30 minutes completely free. Upgrade anytime when you need more hours.</p>

      {testMode && (
        <div className="alert ok" style={{ maxWidth: 680, margin: '0 auto 20px' }}>
          Local Test Billing Mode Active — Razorpay is paused; clicking Upgrade runs dummy backend checkout and activates the plan in MongoDB.
        </div>
      )}

      {error && <div className="alert err" style={{ maxWidth: 680, margin: '0 auto 20px' }}>{error}</div>}

      <div className="grid3">
        {plans.map((p) => {
          const isFeatured = p.id === 'pro_monthly';
          const period = p.id === 'pro_quarterly' ? '/ 3 months' : p.id === 'pro_monthly' ? '/ month' : 'once';
          return (
            <div key={p.id} className={`card priceCard ${isFeatured ? 'featured' : ''}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0 }}>{p.name}</h3>
                {isFeatured && <span className="iconTag" style={{ margin: 0 }}>Most Popular</span>}
              </div>
              <div className="priceBig">
                ₹{p.priceInr} <span>{period}</span>
              </div>
              <ul className="featList">
                {(p.features || []).map((f) => <li key={f}>{f}</li>)}
              </ul>
              <button
                type="button"
                className={`btn ${isFeatured ? 'primary' : ''}`}
                disabled={busyId === p.id}
                onClick={() => handleSelect(p)}
              >
                {busyId === p.id
                  ? 'Processing…'
                  : p.id === 'trial'
                    ? user ? 'Go to Dashboard' : 'Start 30-Min Free Trial'
                    : `Upgrade to ${p.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </main>
  );
}
