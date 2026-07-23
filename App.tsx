import React, { useState, useEffect } from 'react';
import { User } from './types';
import { getCurrentUser, setCurrentUser } from './utils/storage';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { AuthModal } from './components/AuthModal';
import { Dashboard } from './pages/Dashboard';
import { Medications } from './pages/Medications';
import { Exercises } from './pages/Exercises';
import { Progress } from './pages/Progress';
import { AIAssistant } from './pages/AIAssistant';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [authMode, setAuthMode] = useState<'login' | 'register' | null>(null);

  useEffect(() => {
    const existing = getCurrentUser();
    if (existing) {
      setUser(existing);
    }
  }, []);

  const handleLogout = () => {
    setCurrentUser(null);
    setUser(null);
    setActiveTab('dashboard');
  };

  if (!user) {
    return (
      <div>
        <Home onOpenAuth={(mode) => setAuthMode(mode)} />
        {authMode && (
          <AuthModal
            initialMode={authMode}
            onClose={() => setAuthMode(null)}
            onSuccess={(loggedInUser) => {
              setUser(loggedInUser);
              setAuthMode(null);
              setActiveTab('dashboard');
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50/40 via-white to-sky-50/20 text-slate-800 flex flex-col font-sans">
      <Navbar
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
      />

      <main className="flex-1 pb-16">
        {activeTab === 'dashboard' && <Dashboard user={user} setActiveTab={setActiveTab} />}
        {activeTab === 'medications' && <Medications user={user} />}
        {activeTab === 'exercises' && <Exercises user={user} />}
        {activeTab === 'progress' && <Progress user={user} />}
        {activeTab === 'ai-assistant' && <AIAssistant user={user} />}
      </main>
    </div>
  );
}
