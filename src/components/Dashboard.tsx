import React, { useState } from 'react';
import { Fingerprint } from 'lucide-react';
import Sidebar from './Sidebar';
import ForensicScanner from './ForensicScanner';
import GlobalMonitoring from './GlobalMonitoring';
import Settings from './Settings';

const Dashboard = () => {
  const [activeView, setActiveView] = useState('overview');
  const [mediaScanned, setMediaScanned] = useState("14,209");
  const [threatsDetected, setThreatsDetected] = useState("24");
  const [activeTrackers, setActiveTrackers] = useState("1,402");

  return (
    <div className="flex h-screen w-full bg-slate-50 dark:bg-black text-slate-900 dark:text-white font-sans overflow-hidden transition-colors duration-300">
      {/* Sidebar created as per specifications */}
      <Sidebar activeView={activeView} setActiveView={setActiveView} />

      <main className="flex-1 relative h-screen overflow-y-auto bg-gradient-to-br from-gray-50 to-gray-200 dark:from-neutral-950 dark:via-neutral-900 dark:to-black p-12 transition-colors duration-300 z-0">
        {/* Enterprise Watermark layer */}
        <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden">
          <Fingerprint className="w-[45rem] h-[45rem] sm:w-[60rem] sm:h-[60rem] text-black dark:text-white opacity-[0.02] dark:opacity-[0.03] -rotate-12" />
        </div>

        {/* Content Layer */}
        <div className="relative z-10 flex flex-col w-full min-h-full">
          <header className="mb-12">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Welcome to TrueMark Command Center</h1>
          </header>

        {activeView === 'overview' && (
          <>
            {/* 3 Quick Stat cards with glassmorphism */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white/60 dark:bg-black/40 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl p-6 shadow-xl shadow-black/5 dark:shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                <h3 className="text-slate-500 dark:text-neutral-400 text-sm font-semibold uppercase tracking-wider mb-2">Media Scanned Today</h3>
                <p className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">{mediaScanned}</p>
              </div>

              <div className="bg-white/60 dark:bg-black/40 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl p-6 shadow-xl shadow-black/5 dark:shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                <h3 className="text-slate-500 dark:text-neutral-400 text-sm font-semibold uppercase tracking-wider mb-2">Threats Detected</h3>
                <p className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">{threatsDetected}</p>
              </div>

              <div className="bg-white/60 dark:bg-black/40 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-2xl p-6 shadow-xl shadow-black/5 dark:shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                <h3 className="text-slate-500 dark:text-neutral-400 text-sm font-semibold uppercase tracking-wider mb-2">Active Trackers</h3>
                <p className="text-4xl font-bold text-green-500 tracking-tight">{activeTrackers}</p>
              </div>
            </div>

            {/* 2-Column Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
              {/* Column 1: Recent Forensic Scans */}
              <div className="col-span-1 lg:col-span-2 bg-white/60 dark:bg-black/40 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl p-8 shadow-xl shadow-black/5 dark:shadow-black/20">
                <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white mb-6">Recent Forensic Activity</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b border-neutral-200 dark:border-neutral-800">
                        <th className="pb-4 px-4 text-sm font-semibold text-slate-500 dark:text-neutral-400 uppercase tracking-wider">File Name</th>
                        <th className="pb-4 px-4 text-sm font-semibold text-slate-500 dark:text-neutral-400 uppercase tracking-wider">Timestamp</th>
                        <th className="pb-4 px-4 text-sm font-semibold text-slate-500 dark:text-neutral-400 uppercase tracking-wider">Analysis</th>
                        <th className="pb-4 px-4 text-sm font-semibold text-slate-500 dark:text-neutral-400 uppercase tracking-wider">Risk Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                      <tr className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors">
                        <td className="py-4 px-4 text-sm font-medium text-slate-900 dark:text-white">IMG_8821.jpg</td>
                        <td className="py-4 px-4 text-sm text-slate-500 dark:text-neutral-400">2 mins ago</td>
                        <td className="py-4 px-4 text-sm">
                          <span className="bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400 dark:border dark:border-red-500/20 px-2 py-1 rounded-full text-xs font-bold">Pixel Manipulation</span>
                        </td>
                        <td className="py-4 px-4 text-sm font-bold text-red-600 dark:text-red-500">98%</td>
                      </tr>
                      <tr className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors">
                        <td className="py-4 px-4 text-sm font-medium text-slate-900 dark:text-white">ceo_speech_q3.mp4</td>
                        <td className="py-4 px-4 text-sm text-slate-500 dark:text-neutral-400">15 mins ago</td>
                        <td className="py-4 px-4 text-sm">
                          <span className="bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400 dark:border dark:border-green-500/20 px-2 py-1 rounded-full text-xs font-bold">Authentic</span>
                        </td>
                        <td className="py-4 px-4 text-sm font-bold text-green-600 dark:text-green-500">5%</td>
                      </tr>
                      <tr className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors">
                        <td className="py-4 px-4 text-sm font-medium text-slate-900 dark:text-white">invoice_q2_final.pdf</td>
                        <td className="py-4 px-4 text-sm text-slate-500 dark:text-neutral-400">1 hour ago</td>
                        <td className="py-4 px-4 text-sm">
                          <span className="bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400 dark:border dark:border-green-500/20 px-2 py-1 rounded-full text-xs font-bold">Authentic</span>
                        </td>
                        <td className="py-4 px-4 text-sm font-bold text-green-600 dark:text-green-500">1%</td>
                      </tr>
                      <tr className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors">
                        <td className="py-4 px-4 text-sm font-medium text-slate-900 dark:text-white">suspicious_audio.wav</td>
                        <td className="py-4 px-4 text-sm text-slate-500 dark:text-neutral-400">3 hours ago</td>
                        <td className="py-4 px-4 text-sm">
                          <span className="bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400 dark:border dark:border-red-500/20 px-2 py-1 rounded-full text-xs font-bold">AI Generated Audio</span>
                        </td>
                        <td className="py-4 px-4 text-sm font-bold text-red-600 dark:text-red-500">92%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Column 2: Threat Distribution */}
              <div className="col-span-1 bg-white/60 dark:bg-black/40 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-3xl p-8 shadow-xl shadow-black/5 dark:shadow-black/20">
                <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white mb-6">Threat Distribution</h3>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-slate-700 dark:text-neutral-300">Authentic Media</span>
                      <span className="text-sm font-bold text-green-600 dark:text-green-500">82%</span>
                    </div>
                    <div className="w-full bg-neutral-200 dark:bg-neutral-800 rounded-full h-2 overflow-hidden">
                      <div className="bg-green-500 h-full rounded-full" style={{ width: '82%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-slate-700 dark:text-neutral-300">AI Generated</span>
                      <span className="text-sm font-bold text-yellow-600 dark:text-yellow-500">12%</span>
                    </div>
                    <div className="w-full bg-neutral-200 dark:bg-neutral-800 rounded-full h-2 overflow-hidden">
                      <div className="bg-yellow-500 h-full rounded-full" style={{ width: '12%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-slate-700 dark:text-neutral-300">Deepfake / Morphing</span>
                      <span className="text-sm font-bold text-red-600 dark:text-red-500">6%</span>
                    </div>
                    <div className="w-full bg-neutral-200 dark:bg-neutral-800 rounded-full h-2 overflow-hidden">
                      <div className="bg-red-500 h-full rounded-full" style={{ width: '6%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {activeView === 'scanner' && (
          <ForensicScanner />
        )}

        {activeView === 'monitoring' && (
          <GlobalMonitoring />
        )}

        {activeView === 'settings' && (
          <Settings />
        )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
