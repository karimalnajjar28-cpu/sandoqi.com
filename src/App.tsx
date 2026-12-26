import React, { useState, useEffect } from 'react';
import { UserSession } from './types';
import { storage } from './services/storageService';
import { LandingPage } from './components/landing/LandingPage';
import { LoginPage } from './components/auth/LoginPage';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { ResidentDashboard } from './components/residentPortal/ResidentDashboard';
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { BillingCycle } from './data/plans';

const SESSION_MAX_AGE_MS = 12 * 60 * 60 * 1000; // 12 ساعة

/** يتحقق أن الجلسة ما زالت صالحة: لم تنتهِ مدتها، والحساب ما زال موجوداً بنفس الدور. */
function isSessionValid(session: UserSession): boolean {
  if (!session || !session.issuedAt || Date.now() - session.issuedAt > SESSION_MAX_AGE_MS) {
    return false;
  }
  if (session.role === 'admin') {
    return session.username === 'admin';
  }
  const account = storage.getAccounts().find(
    a => a.id === session.accountId && a.username === session.username && a.type === session.role
  );
  return !!account;
}

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'login' | 'app' | 'checkout'>('landing');
  const [checkoutPlan, setCheckoutPlan] = useState<{ planId: string; cycle: BillingCycle }>({ planId: 'pro', cycle: 'yearly' });
  const [session, setSession] = useState<UserSession | null>(() => {
    try {
      storage.init();
      const saved = localStorage.getItem('sandoqi_session_v1');
      if (!saved) return null;
      const parsed = JSON.parse(saved) as UserSession;
      if (isSessionValid(parsed)) return parsed;
      localStorage.removeItem('sandoqi_session_v1');
    } catch (e) {
      console.error(e);
    }
    return null;
  });

  // لا يوجد دخول تلقائي: أي جلسة غير صالحة أو منتهية تُمسح ويُطلب تسجيل الدخول.
  useEffect(() => {
    if (session) {
      setCurrentView('app');
    }
  }, []);

  const handleLoginSuccess = (newSession: UserSession) => {
    const stamped: UserSession = { ...newSession, issuedAt: Date.now() };
    setSession(stamped);
    try {
      localStorage.setItem('sandoqi_session_v1', JSON.stringify(stamped));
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


  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-amber-100 selection:text-amber-900" dir="rtl">
      {currentView === 'landing' && (
        <LandingPage
          onStartDemo={() => setCurrentView('login')}
          onSelectPlan={(planId, cycle) => {
            setCheckoutPlan({ planId, cycle });
            setCurrentView('checkout');
            window.scrollTo({ top: 0 });
          }}
          onOpenLogin={() => setCurrentView('login')}
        />
      )}

      {currentView === 'checkout' && (
        <CheckoutPage
          planId={checkoutPlan.planId}
          cycle={checkoutPlan.cycle}
          onBack={() => setCurrentView('landing')}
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
