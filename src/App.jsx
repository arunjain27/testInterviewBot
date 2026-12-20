import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DownloadPage } from './pages/DownloadPage';
import { PricingPage } from './pages/PricingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { LegalPage } from './pages/LegalPage';
import { apiRequest, getToken, setToken } from './lib/api';

export function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!getToken()) return;
    apiRequest('/api/auth/me')
      .then((d) => setUser(d.user))
      .catch(() => setToken(''));
  }, []);

  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/download" element={<DownloadPage />} />
        <Route path="/pricing" element={<PricingPage user={user} setUser={setUser} />} />
        <Route path="/auth" element={<AuthPage setUser={setUser} />} />
        <Route path="/dashboard" element={<DashboardPage user={user} setUser={setUser} />} />
        <Route path="/privacy" element={<LegalPage type="privacy" />} />
        <Route path="/terms" element={<LegalPage type="terms" />} />
        <Route path="/refund" element={<LegalPage type="refund" />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
