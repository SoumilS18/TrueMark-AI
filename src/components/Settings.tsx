import React, { useState, useEffect } from 'react';
import { Key, Bell, Shield, User, Copy, Trash2, Send, Github, ToggleRight, Laptop, Clock, CheckCircle } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [userName, setUserName] = useState('Jane Smith');
  const [userEmail, setUserEmail] = useState('jane.smith@truemark.ai');
  const [userRole, setUserRole] = useState('Lead Forensic Analyst');

  useEffect(() => {
    setUserName(localStorage.getItem('tm_userName') || 'Jane Smith');
    setUserEmail(localStorage.getItem('tm_userEmail') || 'jane.smith@truemark.ai');
    setUserRole(localStorage.getItem('tm_userRole') || 'Lead Forensic Analyst');
  }, []);

  const navItems = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'api', label: 'API Access', icon: Key },
    { id: 'webhooks', label: 'Webhooks', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  return (
    <div className="w-full h-full flex flex-col xl:flex-row gap-8 text-slate-900 dark:text-white transition-colors duration-300">
      
      {/* Settings Sidebar */}
      <aside className="w-full xl:w-64 flex-shrink-0">
        <h2 className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white mb-6">Settings</h2>
        <nav className="space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold ${
                activeTab === item.id 
                  ? 'bg-white/80 dark:bg-neutral-800 text-slate-900 dark:text-white border border-neutral-200 dark:border-neutral-700/50 shadow-sm' 
                  : 'text-slate-500 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-neutral-800/50 border border-transparent'
              }`}
            >
              <item.icon size={18} className={activeTab === item.id ? 'text-green-500' : ''} />
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'profile' && (
          <div className="space-y-8 max-w-4xl">
            <section className="bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 rounded-3xl p-8 shadow-xl">
              <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-green-500" />
                Personal Profile
              </h3>
              
              <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
                <div className="w-24 h-24 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center text-3xl font-bold text-slate-400 dark:text-neutral-500 border border-neutral-300 dark:border-neutral-700 flex-shrink-0 uppercase">
                  {userName ? userName.substring(0, 2) : 'JS'}
                </div>
                <div className="flex-1 space-y-4 w-full">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-500 dark:text-neutral-400 mb-1">Full Name</label>
                      <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 focus:outline-none focus:border-green-500 transition-colors" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-500 dark:text-neutral-400 mb-1">Organization Email</label>
                      <input type="email" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 focus:outline-none focus:border-green-500 transition-colors" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-neutral-100/50 dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 mb-8">
                <p className="text-sm text-slate-500 dark:text-neutral-400 font-semibold uppercase tracking-widest mb-3">Role & Permissions</p>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/30 text-green-700 dark:text-green-500 rounded-lg font-medium text-sm">
                  <Shield className="w-4 h-4" />
                  {userRole} - Admin Access
                </div>
              </div>

              <div className="bg-neutral-100/50 dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 mb-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-slate-800 dark:text-white font-medium mb-1 flex items-center gap-2">
                      <Github className="w-4 h-4" /> Connected Identities
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-neutral-400">Link your GitHub/GitLab account to centralize forensic workflows.</p>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 border border-neutral-300 dark:border-neutral-700 rounded-lg text-slate-600 dark:text-neutral-300 font-medium hover:bg-white dark:hover:bg-neutral-800 transition-colors">
                    Link Account
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <button className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-colors shadow-sm">
                  Save Changes
                </button>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'api' && (
          <div className="space-y-8 max-w-4xl">
            {/* API Access Section */}
            <section className="bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 rounded-3xl p-8 shadow-xl">
              <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                <Key className="w-5 h-5 text-green-500" />
                Production API Keys
              </h3>
              
              <div className="bg-neutral-100/50 dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-xl p-6 mb-6">
                <p className="text-sm text-slate-500 dark:text-neutral-400 font-semibold uppercase tracking-widest mb-3">Active Key (Primary)</p>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg px-4 py-3 font-mono text-slate-700 dark:text-neutral-300 tracking-wider flex items-center justify-between">
                    <span>tm_live_****************8f92</span>
                    <button className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors" title="Copy to clipboard">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-3 border border-red-500 text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg font-medium transition-colors">
                    <Trash2 className="w-4 h-4" />
                    Revoke Key
                  </button>
                </div>
                <p className="text-xs text-slate-500 dark:text-neutral-500 mt-4">Created on Mar 20, 2026. Never share this directly in client-side code.</p>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'webhooks' && (
          <div className="space-y-8 max-w-4xl">
            <section className="bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 rounded-3xl p-8 shadow-xl">
              <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                <Bell className="w-5 h-5 text-green-500" />
                Real-time Threat Alerts
              </h3>
              
              <div className="space-y-6 mb-8">
                <div>
                  <label className="block text-sm font-medium text-slate-500 dark:text-neutral-400 mb-2">Payload URL</label>
                  <div className="flex items-center gap-4 w-full">
                    <input 
                      type="url" 
                      defaultValue="https://enterprise-siem.internal/api/truemark/webhook"
                      className="flex-1 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 focus:outline-none focus:border-green-500 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-500 dark:text-neutral-400 mb-2">Secret Key</label>
                  <div className="flex items-center gap-4 w-full">
                    <input 
                      type="password" 
                      defaultValue="whsec_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
                      className="flex-1 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 focus:outline-none focus:border-green-500 transition-colors font-mono"
                    />
                    <button className="px-6 py-3 bg-neutral-100 dark:bg-black hover:bg-neutral-200 dark:hover:bg-neutral-800 text-slate-800 dark:text-white border border-neutral-300 dark:border-neutral-700 rounded-xl font-semibold transition-colors flex items-center gap-2 shadow-sm whitespace-nowrap">
                      <Send className="w-4 h-4" />
                      Test Endpoint
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-neutral-100/50 dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden">
                <div className="p-4 border-b border-neutral-200 dark:border-neutral-800">
                  <h4 className="text-sm font-semibold text-slate-600 dark:text-neutral-300 uppercase tracking-widest">Recent Deliveries</h4>
                </div>
                <table className="w-full text-left">
                  <thead className="bg-white/50 dark:bg-neutral-900/50">
                    <tr>
                      <th className="px-4 py-3 text-xs font-semibold text-slate-500 dark:text-neutral-400">Status</th>
                      <th className="px-4 py-3 text-xs font-semibold text-slate-500 dark:text-neutral-400">Date</th>
                      <th className="px-4 py-3 text-xs font-semibold text-slate-500 dark:text-neutral-400">Event Type</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 text-sm">
                    <tr className="hover:bg-white dark:hover:bg-neutral-900/50">
                      <td className="px-4 py-3 font-mono text-green-600 dark:text-green-500 font-medium flex items-center gap-2">
                        <CheckCircle className="w-3 h-3" /> 200 OK
                      </td>
                      <td className="px-4 py-3 text-slate-600 dark:text-neutral-400">Mar 27 11:20:04</td>
                      <td className="px-4 py-3 text-slate-800 dark:text-neutral-300 font-mono text-xs">scan.high_risk</td>
                    </tr>
                    <tr className="hover:bg-white dark:hover:bg-neutral-900/50">
                      <td className="px-4 py-3 font-mono text-green-600 dark:text-green-500 font-medium flex items-center gap-2">
                        <CheckCircle className="w-3 h-3" /> 200 OK
                      </td>
                      <td className="px-4 py-3 text-slate-600 dark:text-neutral-400">Mar 27 10:15:22</td>
                      <td className="px-4 py-3 text-slate-800 dark:text-neutral-300 font-mono text-xs">scan.authentic</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="space-y-8 max-w-4xl">
            <section className="bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 rounded-3xl p-8 shadow-xl">
              <h3 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-500" />
                Access Control
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 border-b border-neutral-200 dark:border-neutral-800 pb-8">
                {/* Change Password */}
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-slate-500 dark:text-neutral-400 uppercase tracking-widest mb-4">Change Password</h4>
                  <div>
                    <input type="password" placeholder="Current Password" className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 focus:outline-none focus:border-green-500 transition-colors" />
                  </div>
                  <div>
                    <input type="password" placeholder="New Password" className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 focus:outline-none focus:border-green-500 transition-colors" />
                  </div>
                  <div>
                    <input type="password" placeholder="Confirm Password" className="w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-slate-900 dark:text-white rounded-xl px-4 py-3 focus:outline-none focus:border-green-500 transition-colors" />
                  </div>
                  <button className="px-6 py-2 bg-neutral-100 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-slate-800 dark:text-white rounded-lg font-medium transition-colors w-max">
                    Update Password
                  </button>
                </div>

                {/* 2FA */}
                <div>
                   <h4 className="text-sm font-semibold text-slate-500 dark:text-neutral-400 uppercase tracking-widest mb-4">Two-Factor Auth</h4>
                   <div className="bg-neutral-100/50 dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 flex items-center justify-between">
                     <div>
                       <p className="text-slate-800 dark:text-white font-medium">Authenticator App</p>
                       <p className="text-xs text-slate-500 dark:text-neutral-400 mt-1">Status: Enabled</p>
                     </div>
                     <ToggleRight className="w-8 h-8 text-green-500" />
                   </div>
                </div>
              </div>

              {/* Active Sessions */}
              <div>
                <h4 className="text-sm font-semibold text-slate-500 dark:text-neutral-400 uppercase tracking-widest mb-4">Active Sessions</h4>
                <div className="bg-neutral-100/50 dark:bg-black border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden divide-y divide-neutral-200 dark:divide-neutral-800">
                  <div className="p-4 flex items-center justify-between hover:bg-white dark:hover:bg-neutral-900/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700">
                        <Laptop className="w-5 h-5 text-slate-600 dark:text-neutral-300" />
                      </div>
                      <div>
                        <p className="text-slate-800 dark:text-white font-medium flex items-center gap-2">
                          MacBook Pro - Chrome <span className="text-[10px] uppercase font-bold text-green-600 dark:text-green-500 bg-green-100 dark:bg-green-500/10 px-2 rounded-full border border-green-200 dark:border-green-500/20">Current Session</span>
                        </p>
                        <p className="text-xs text-slate-500 dark:text-neutral-400 mt-1">IP: 192.168.1.1 • Last active: Just now</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between hover:bg-white dark:hover:bg-neutral-900/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700">
                        <Clock className="w-5 h-5 text-slate-400 dark:text-neutral-500" />
                      </div>
                      <div>
                        <p className="text-slate-800 dark:text-white font-medium border-transparent">
                          iPhone 15 - Safari
                        </p>
                        <p className="text-xs text-slate-500 dark:text-neutral-400 mt-1">IP: 10.0.0.52 • Last active: 2 hours ago</p>
                      </div>
                    </div>
                    <button className="text-xs font-semibold px-3 py-1.5 border border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-md transition-colors">
                      Revoke
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default Settings;
