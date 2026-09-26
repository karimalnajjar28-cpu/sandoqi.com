import React, { useState, useEffect } from 'react';
import { UserSession } from './types';
import { storage } from './services/storageService';
import { LandingPage } from './components/landing/LandingPage';
import { LoginPage } from './components/auth/LoginPage';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { ResidentDashboard } from './components/residentPortal/ResidentDashboard';

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'login' | 'app'>('landing');
  const [session, setSession] = useState<UserSession | null>(() => {
    try {
      const saved = localStorage.getItem('sandoqi_session_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return null;
  });

  // Ensure storage is initialized
  useEffect(() => {
    storage.init();
    if (session) {
      setCurrentView('app');
    }
  }, []);

  const handleLoginSuccess = (newSession: UserSession) => {
    setSession(newSession);
    try {
      localStorage.setItem('sandoqi_session_v1', JSON.stringify(newSession));
    } catch (e) {
      console.error(e);
    }
    setCurrentView('app');
  };

  const handleLogout = () => {
    setSession(null);
    try {
      localStorage.removeItem('sandoqi_session_v1');
    } catch (e) {
      console.error(e);
    }
    setCurrentView('landing');
  };

  const handleStartAdminDemo = () => {
    handleLoginSuccess({
      role: 'admin',
      username: 'admin',
      name: 'مدير الصندوق والنظام',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-amber-100 selection:text-amber-900" dir="rtl">
      {currentView === 'landing' && (
        <LandingPage
          onStartDemo={handleStartAdminDemo}
          onOpenLogin={() => setCurrentView('login')}
        />
      )}

      {currentView === 'login' && (
        <LoginPage
          onLoginSuccess={handleLoginSuccess}
          onBackToLanding={() => setCurrentView('landing')}
        />
      )}

      {currentView === 'app' && session && (
        session.role === 'admin' ? (
          <AdminDashboard
            session={session}
            onLogout={handleLogout}
            onBackToLanding={() => setCurrentView('landing')}
          />
        ) : (
          <ResidentDashboard
            session={session}
            onLogout={handleLogout}
          />
        )
      )}
    </div>
  );
}
