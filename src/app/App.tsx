import React, { useState } from 'react';
import { AuthProvider, useAuth } from '@/app/contexts/AuthContext';
import { ProgressProvider } from '@/app/contexts/ProgressContext';
import { Login } from '@/app/components/Login';
import { Header } from '@/app/components/Header';
import { Dashboard } from '@/app/components/Dashboard';
import { Learning } from '@/app/components/Learning';
import { Practice } from '@/app/components/Practice';
import { Tests } from '@/app/components/Tests';
import { Achievements } from '@/app/components/Achievements';

function MainApp() {
  const { isAuthenticated } = useAuth();
  const [currentView, setCurrentView] = useState('dashboard');

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header currentView={currentView} onNavigate={setCurrentView} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'dashboard' && <Dashboard onNavigate={setCurrentView} />}
        {currentView === 'learn' && <Learning />}
        {currentView === 'practice' && <Practice />}
        {currentView === 'tests' && <Tests />}
        {currentView === 'achievements' && <Achievements />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ProgressProvider>
        <MainApp />
      </ProgressProvider>
    </AuthProvider>
  );
}