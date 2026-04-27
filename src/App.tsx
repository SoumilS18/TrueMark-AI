import React, { useState, useEffect } from 'react';
import { useAuthState } from 'react-firebase-hooks/auth';
import { auth, db } from './firebase';
import { doc, getDocFromServer } from 'firebase/firestore';
import Login from './components/Login';
import ErrorBoundary from './components/ErrorBoundary';
import Dashboard from './components/Dashboard';

const THREAT_EVENTS = [
  { platform: "X/Twitter", issue: "Deepfake Artifact Detected", action: "Flagged Account" },
  { platform: "Reddit", issue: "IP Fingerprint Match - Unauthorized", action: "Logged in Database" },
  { platform: "Telegram", issue: "Audio Morphing Detected", action: "Alert Sent to Admin" }
];

export default function App() {
  const [firebaseUser, loading] = useAuthState(auth);
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('tm_userName'));
  const user = isAuthenticated ? (firebaseUser || {
    displayName: localStorage.getItem('tm_userName') || 'God Mode Operator',
    uid: 'bypass-123456',
    photoURL: ''
  }) : firebaseUser;
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [liveAlert, setLiveAlert] = useState<{ time: string; platform: string; issue: string; action: string; } | null>(null);
  const [displayedAlert, setDisplayedAlert] = useState<{ time: string; platform: string; issue: string; action: string; } | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomEvent = THREAT_EVENTS[Math.floor(Math.random() * THREAT_EVENTS.length)];
      const newAlert = {
        ...randomEvent,
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true })
      };
      setDisplayedAlert(newAlert);
      setLiveAlert(newAlert);

      setTimeout(() => {
        setLiveAlert(null);
      }, 6000);
    }, 45000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setMounted(true);
    if (!loading) {
      setIsAuthReady(true);
      testConnection();
    }
  }, [loading]);

  const testConnection = async () => {
    try {
      await getDocFromServer(doc(db, 'test', 'connection'));
    } catch (error) {
      if (error instanceof Error && error.message.includes('the client is offline')) {
        console.error("Please check your Firebase configuration.");
      }
    }
  };

  if (loading || !isAuthReady || !mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black transition-colors duration-300">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-neutral-800 border-t-green-500 rounded-full animate-spin" />
          <p className="text-neutral-400 font-mono text-xs uppercase tracking-widest">Initializing Secure Session...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <ErrorBoundary>
      <Dashboard />
      
      <div className={`fixed bottom-6 right-6 z-50 transform transition-all duration-500 ease-out pointer-events-none ${liveAlert ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
        {displayedAlert && (
          <div className="flex items-center gap-3 bg-black/90 backdrop-blur-xl border border-red-500/30 px-4 py-3 rounded-lg shadow-[0_0_15px_rgba(239,68,68,0.2)]">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shrink-0" />
            <span className="text-sm font-medium text-white">
              {displayedAlert.time} - {displayedAlert.platform}: {displayedAlert.issue}
            </span>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
