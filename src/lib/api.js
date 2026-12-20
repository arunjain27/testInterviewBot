const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/$/, '');

export function getToken() {
  return localStorage.getItem('cc_token') || '';
}

export function setToken(token) {
  if (token) localStorage.setItem('cc_token', token);
  else localStorage.removeItem('cc_token');
}

export function getDeviceId() {
  let id = localStorage.getItem('cc_device_id');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('cc_device_id', id);
  }
  return id;
}

export function detectOS() {
  const ua = (navigator.userAgent || '').toLowerCase();
  return ua.includes('mac') ? 'mac' : 'win';
}

export async function apiRequest(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'content-type': 'application/json' };
  const token = getToken();
  if (auth && token) headers.authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const s = document.createElement('script');
    s.src = 'https://checkout.razorpay.com/v1/checkout.js';
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

export async function runCheckout({ planId, user, onSuccess }) {
  const order = await apiRequest('/api/billing/create-order', {
    method: 'POST',
    body: { planId },
  });

  if (order.provider === 'test') {
    const verified = await apiRequest('/api/billing/verify', {
      method: 'POST',
      body: { orderId: order.orderId },
    });
    onSuccess?.(verified.user);
    return verified;
  }

  const loaded = await loadRazorpayScript();
  if (!loaded) throw new Error('Could not load Razorpay checkout.');

  return new Promise((resolve, reject) => {
    const rzp = new window.Razorpay({
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      name: 'CloakCue Assistant',
      description: order.plan?.name || 'Pro Subscription',
      order_id: order.orderId,
      prefill: { name: user?.name || '', email: user?.email || '' },
      handler: async (resp) => {
        try {
          const verified = await apiRequest('/api/billing/verify', {
            method: 'POST',
            body: {
              orderId: resp.razorpay_order_id,
              paymentId: resp.razorpay_payment_id,
              signature: resp.razorpay_signature,
            },
          });
          onSuccess?.(verified.user);
          resolve(verified);
        } catch (err) {
          reject(err);
        }
      },
      modal: {
        ondismiss: () => reject(new Error('Payment cancelled.')),
      },
    });
    rzp.open();
  });
}

export function formatMinutes(seconds) {
  const s = Math.max(0, Math.floor(Number(seconds) || 0));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}
