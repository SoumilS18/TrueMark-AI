import React from 'react';
import { Activity, Shield, Server } from 'lucide-react';

const mockData = [
  { id: 1, timestamp: '2026-03-27 10:45:12', domain: '192.168.1.45', media: 'JPEG', threat: 'High', action: 'Quarantined' },
  { id: 2, timestamp: '2026-03-27 10:42:05', domain: 'api.deepfake.net', media: 'MP4', threat: 'Low', action: 'Logged' },
  { id: 3, timestamp: '2026-03-27 10:38:11', domain: '10.0.0.99', media: 'JPEG', threat: 'Safe', action: 'Logged' },
  { id: 4, timestamp: '2026-03-27 10:30:44', domain: 'unknown-origin.com', media: 'MP4', threat: 'High', action: 'Quarantined' },
  { id: 5, timestamp: '2026-03-27 10:15:21', domain: '172.16.0.4', media: 'PDF', threat: 'Safe', action: 'Logged' },
];

const GlobalMonitoring = () => {
  return (
    <div className="w-full text-slate-900 dark:text-white transition-colors duration-300">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white flex items-center gap-3">
          <Activity className="w-6 h-6 text-green-500" />
          Global Threat Intelligence
        </h2>
      </div>

      {/* 3 Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-xl hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-slate-500 dark:text-neutral-400 text-sm font-semibold uppercase tracking-wider">Active Nodes</h3>
            <Activity className="w-5 h-5 text-slate-400 dark:text-neutral-500" />
          </div>
          <p className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">1,248</p>
        </div>
        
        <div className="bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-xl hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-slate-500 dark:text-neutral-400 text-sm font-semibold uppercase tracking-wider">Threats Blocked (24h)</h3>
            <Shield className="w-5 h-5 text-slate-400 dark:text-neutral-500" />
          </div>
          <p className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">8,401</p>
        </div>
        
        <div className="bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-xl hover:border-neutral-300 dark:hover:border-neutral-700 transition-colors">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-slate-500 dark:text-neutral-400 text-sm font-semibold uppercase tracking-wider">Global Server Status</h3>
            <Server className="w-5 h-5 text-slate-400 dark:text-neutral-500" />
          </div>
          <div className="flex items-center gap-3 mt-1">
            <span className="relative flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500"></span>
            </span>
            <p className="text-2xl font-bold text-green-600 dark:text-green-500 tracking-tight">Operational</p>
          </div>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 rounded-3xl p-8 shadow-xl">
        <h3 className="text-xl font-semibold mb-6 text-slate-800 dark:text-white">Live Intercept Data Grid</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800">
                <th className="py-4 px-4 text-sm font-semibold text-slate-500 dark:text-neutral-400 uppercase tracking-wider">Timestamp</th>
                <th className="py-4 px-4 text-sm font-semibold text-slate-500 dark:text-neutral-400 uppercase tracking-wider">Domain / IP</th>
                <th className="py-4 px-4 text-sm font-semibold text-slate-500 dark:text-neutral-400 uppercase tracking-wider">Media Type</th>
                <th className="py-4 px-4 text-sm font-semibold text-slate-500 dark:text-neutral-400 uppercase tracking-wider">Threat Level</th>
                <th className="py-4 px-4 text-sm font-semibold text-slate-500 dark:text-neutral-400 uppercase tracking-wider">Action Taken</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
              {mockData.map((row) => (
                <tr key={row.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors">
                  <td className="py-4 px-4 text-sm font-medium text-slate-700 dark:text-neutral-300 font-mono">{row.timestamp}</td>
                  <td className="py-4 px-4 text-sm text-slate-900 dark:text-white">{row.domain}</td>
                  <td className="py-4 px-4 text-sm text-slate-600 dark:text-neutral-400">{row.media}</td>
                  <td className="py-4 px-4 text-sm font-bold">
                    <span className={`px-3 py-1 rounded-full text-xs uppercase tracking-wider border ${
                      row.threat === 'High' ? 'text-red-600 dark:text-red-500 border-red-200 dark:border-red-500/30 bg-red-50 dark:bg-red-500/10' :
                      row.threat === 'Safe' ? 'text-green-600 dark:text-green-500 border-green-200 dark:border-green-500/30 bg-green-50 dark:bg-green-500/10' :
                      'text-yellow-600 dark:text-yellow-500 border-yellow-200 dark:border-yellow-500/30 bg-yellow-50 dark:bg-yellow-500/10'
                    }`}>
                      {row.threat}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600 dark:text-neutral-400">{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GlobalMonitoring;
