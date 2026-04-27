import React, { useState, useEffect } from 'react';
import { Home, Scan, Globe, Settings, LogOut, Sun, Moon, Bell, Clock, X } from 'lucide-react';
import Logo from './Logo';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { useTheme } from 'next-themes';

const Sidebar: React.FC<{activeView: string, setActiveView: (v: string) => void}> = ({ activeView, setActiveView }) => {
  const { theme, setTheme } = useTheme();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [historyItems, setHistoryItems] = useState<any[]>([]);

  useEffect(() => {
    const loadHistory = () => {
      const hist = JSON.parse(localStorage.getItem('tm_scanHistory') || '[]');
      setHistoryItems(hist);
    };
    loadHistory();
    window.addEventListener('scanHistoryUpdated', loadHistory);
    return () => window.removeEventListener('scanHistoryUpdated', loadHistory);
  }, []);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: Home },
    { id: 'scanner', label: 'Forensic Scanner', icon: Scan },
    { id: 'monitoring', label: 'Global Monitoring', icon: Globe },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-72 h-screen bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-gray-800 flex flex-col flex-shrink-0 transition-colors duration-300 print:hidden">
      <div className="p-8 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-800/80 flex items-center justify-center border border-neutral-200 dark:border-neutral-700">
          <Logo className="w-6 h-6 text-green-500" />
        </div>
        <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">TrueMark</span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-semibold ${
              activeView === item.id 
                ? 'bg-neutral-100 dark:bg-neutral-800 text-slate-900 dark:text-white border border-neutral-200 dark:border-neutral-700/50 cursor-default shadow-sm' 
                : 'text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800/50'
            }`}
          >
            <item.icon size={20} className={activeView === item.id ? 'text-green-500' : ''} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-neutral-200 dark:border-gray-800 mt-auto space-y-2 relative">
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all font-semibold border border-transparent hover:border-neutral-200 dark:hover:border-neutral-700 relative"
        >
          <div className="relative">
            <Bell size={18} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          </div>
          Live Threat Feed
        </button>

        {showNotifications && (
          <div className="absolute left-full ml-4 bottom-12 w-80 z-50 bg-black/80 backdrop-blur-xl border border-gray-800 shadow-2xl rounded-lg p-4">
            <h3 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">Live Threat Feed</h3>
            <div className="space-y-3">
              <div className="flex flex-col gap-1 p-2 rounded bg-white/5 border border-white/10">
                <span className="text-sm text-red-500 font-semibold">Critical: Deepfake signature intercepted in US-East region.</span>
                <span className="text-xs text-gray-400">1m ago</span>
              </div>
              <div className="flex flex-col gap-1 p-2 rounded bg-white/5 border border-white/10">
                <span className="text-sm text-yellow-500 font-semibold">Warning: Multiple failed auth attempts on Node 42.</span>
                <span className="text-xs text-gray-400">5m ago</span>
              </div>
              <div className="flex flex-col gap-1 p-2 rounded bg-white/5 border border-white/10">
                <span className="text-sm text-green-500 font-semibold">System: Vertex AI model definitions updated.</span>
                <span className="text-xs text-gray-400">12m ago</span>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={() => setShowHistory(true)}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all font-semibold border border-transparent hover:border-neutral-200 dark:hover:border-neutral-700"
        >
          <Clock size={18} />
          Recent Scans
        </button>

        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all font-semibold border border-transparent hover:border-neutral-200 dark:hover:border-neutral-700"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
        
        <button 
          onClick={() => {
            signOut(auth).then(() => window.location.href = '/');
          }}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-neutral-400 hover:text-red-500 dark:hover:text-white hover:bg-red-50 dark:hover:bg-neutral-800 transition-all font-semibold border border-transparent hover:border-red-100 dark:hover:border-neutral-700"
        >
          <LogOut size={18} />
          Log Out
        </button>
      </div>

      {/* History Drawer */}
      <div className={`fixed right-0 top-0 h-full w-80 bg-white/90 dark:bg-black/90 backdrop-blur-2xl border-l border-neutral-200 dark:border-gray-800 z-50 transform transition-transform duration-300 shadow-2xl ${showHistory ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-6 border-b border-neutral-200 dark:border-gray-800 pb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Clock size={20} className="text-green-500" />
              Recent Scans
            </h2>
            <button onClick={() => setShowHistory(false)} className="text-slate-500 hover:text-red-500 transition-colors">
              <X size={24} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
            {historyItems.length === 0 ? (
              <p className="text-sm text-slate-500 text-center italic mt-10">No recent scans found.</p>
            ) : (
              historyItems.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-neutral-100/50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-gray-700/50 transition-all hover:border-green-500/30">
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded border ${item.riskScore > 70 ? 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20' : 'bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20'}`}>
                      {item.classification}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">{item.timestamp}</span>
                  </div>
                  <div className="mt-2 text-sm text-slate-700 dark:text-neutral-300 font-medium">
                    Risk Score: {item.riskScore}%
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
