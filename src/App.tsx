import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Examples from './pages/Examples';
import Pricing from './pages/Pricing';
import Auth from './pages/Auth';
import CreateRequest from './pages/CreateRequest';
import Dashboard from './pages/Dashboard';
import PaymentGateway from './pages/PaymentGateway';
import Admin from './pages/Admin';
import Legal from './pages/Legal';
import FinalPayment from './pages/FinalPayment';
import { User } from './types';
import { authService } from './services/firebase';

const PUBLIC_CANONICAL_URLS: Record<string, string> = {
  '/': 'https://tucancion.app/',
  '/examples': 'https://tucancion.app/examples',
  '/precios': 'https://tucancion.app/precios',
  '/legal': 'https://tucancion.app/legal',
};

const CanonicalUpdater: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const canonicalUrl = PUBLIC_CANONICAL_URLS[normalizedPath];
    if (!canonicalUrl) return;

    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    if (link.getAttribute('href') !== canonicalUrl) {
      link.setAttribute('href', canonicalUrl);
    }
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = authService.onAuthStateChanged((u) => {
        setUser(u);
        setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = (newUser: User | null) => {
    setUser(newUser);
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
  };

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-orange-500">Cargando...</div>;

  return (
    <Router>
      <CanonicalUpdater />
      <Layout user={user} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/examples" element={<Examples />} />
          <Route path="/precios" element={<Pricing />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/auth" element={user ? <Navigate to="/dashboard" /> : <Auth onLogin={handleLogin} />} />
          <Route path="/create" element={user ? <CreateRequest user={user} /> : <Navigate to="/auth" />} />
          <Route path="/checkout" element={<PaymentGateway user={user} />} />
          <Route path="/pay/:orderId" element={<PaymentGateway user={user} />} />
          <Route path="/dashboard" element={<Dashboard user={user} />} />
          <Route path="/admin" element={<Admin user={user} />} />
          <Route path="/final/:orderId" element={<FinalPayment user={user} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;