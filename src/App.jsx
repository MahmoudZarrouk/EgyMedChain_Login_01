import { useEffect, useState } from 'react';
import ForgotPasswordPage from './pages/ForgotPasswordPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import VerifyCodePage from './pages/VerifyCodePage.jsx';

export default function App() {
  const [route, setRoute] = useState(() => window.location.hash || '#login');

  useEffect(() => {
    const handleHashChange = () => setRoute(window.location.hash || '#login');
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (route === '#forgot-password') {
    return <ForgotPasswordPage />;
  }

  if (route === '#verify-code') {
    return <VerifyCodePage />;
  }

  return <LoginPage />;
}
