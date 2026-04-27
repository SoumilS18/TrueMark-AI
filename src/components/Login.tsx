import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Globe, Chrome, Fingerprint } from 'lucide-react';
import Logo from './Logo';

interface LoginProps {
  onLoginSuccess?: () => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSimulatedAuth = (e: React.FormEvent | React.MouseEvent, name: string, userEmail: string) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      localStorage.setItem('tm_userName', name || 'Demo User');
      localStorage.setItem('tm_userEmail', userEmail || 'admin@enterprise.com');
      localStorage.setItem('tm_userRole', 'Lead Forensic Analyst');
      console.log("Saved to storage:", localStorage.getItem('tm_userName'));
      setTimeout(() => {
        if (onLoginSuccess) {
          onLoginSuccess();
        } else {
          window.location.href = '/dashboard';
        }
      }, 500);
    }, 1000);
  };

  const handleEmailAuth = (e: React.FormEvent) => {
    e.preventDefault();
    handleSimulatedAuth(e, fullName, email);
  };

  const handleGoogleAuth = (e: React.MouseEvent) => {
    e.preventDefault();
    handleSimulatedAuth(e, "Google Admin", "admin@enterprise.com");
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row w-full bg-white dark:bg-neutral-950 transition-colors duration-300">
      
      {/* Left Column (The Form Side) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           className="w-full max-w-md"
        >
          <div className="w-16 h-16 bg-forest/5 dark:bg-volt/10 rounded-2xl flex items-center justify-center mb-8 border border-gray-200 dark:border-gray-800">
            <Logo size={32} className="text-forest dark:text-volt" />
          </div>
          
          <h1 className="text-4xl font-bold mb-2 tracking-tight text-slate-900 dark:text-white text-left">Command Center Access</h1>
          <p className="text-slate-grey dark:text-neutral-400 mb-10 text-sm font-medium text-left">Enterprise-grade media security & forensic tracking.</p>

          <button
            type="button"
            onClick={handleGoogleAuth}
            disabled={isLoading}
            className="w-full py-3 mb-6 bg-white dark:bg-neutral-900 text-slate-900 dark:text-white border border-gray-200 dark:border-gray-800 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-xl flex items-center justify-center gap-3 transition-colors duration-300 shadow-sm font-bold"
          >
            <Chrome size={20} className="text-blue-500" />
            Continue with Google Workspace
          </button>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800"></div>
            <span className="text-xs font-semibold text-slate-500 dark:text-neutral-500 uppercase tracking-widest">or</span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-800"></div>
          </div>

          <form onSubmit={handleEmailAuth} className="space-y-4">
            <div>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                className="w-full px-4 py-3 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest dark:focus:ring-volt transition-all text-slate-900 dark:text-white placeholder-slate-grey dark:placeholder-neutral-500"
              />
            </div>
            <div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Organization Email"
                className="w-full px-4 py-3 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest dark:focus:ring-volt transition-all text-slate-900 dark:text-white placeholder-slate-grey dark:placeholder-neutral-500"
              />
            </div>
            <div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full px-4 py-3 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest dark:focus:ring-volt transition-all text-slate-900 dark:text-white placeholder-slate-grey dark:placeholder-neutral-500"
              />
            </div>
            
            <div className="flex items-center pt-2">
              <input
                type="checkbox"
                id="signup-toggle"
                checked={isSignUp}
                onChange={(e) => setIsSignUp(e.target.checked)}
                className="w-4 h-4 text-forest dark:text-volt bg-white dark:bg-neutral-900 border-gray-200 dark:border-gray-800 rounded focus:ring-forest dark:focus:ring-volt focus:ring-2 transition-all cursor-pointer"
              />
              <label htmlFor="signup-toggle" className="ml-2 text-sm text-slate-grey dark:text-neutral-400 cursor-pointer select-none">
                Create new organization account
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 mt-2 bg-forest dark:bg-volt hover:opacity-90 rounded-xl flex items-center justify-center gap-3 transition-opacity duration-300 shadow-sm hover:shadow-md text-white dark:text-black font-bold"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white dark:border-black/30 dark:border-t-black rounded-full animate-spin" />
              ) : (
                "Secure Access"
              )}
            </button>
          </form>

          <p className="mt-8 text-[10px] text-slate-grey dark:text-neutral-500 uppercase tracking-[0.2em] font-bold text-center">
            Authorized Personnel Only • Secure Session
          </p>
        </motion.div>
      </div>

      {/* Right Column (Branding/Hero Side) */}
      <div className="hidden lg:flex w-1/2 relative bg-gradient-to-br from-gray-900 to-black items-center justify-center overflow-hidden">
        <Fingerprint className="w-[60rem] h-[60rem] text-white opacity-[0.03] -rotate-12 absolute" />
        
        <div className="relative z-10 p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Securing the World's Digital Truth.</h2>
          <p className="text-lg text-gray-400 max-w-lg mx-auto leading-relaxed">
            TrueMark Enterprise AI detects deepfakes, verifies media authenticity, and protects your organization from digital manipulation at scale.
          </p>
        </div>

        <div className="absolute bottom-8 right-8 bg-black/40 backdrop-blur-md border border-gray-800 px-4 py-2 rounded-full flex items-center gap-2 shadow-2xl">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-sm font-medium text-white tracking-widest uppercase">🟢 Vertex AI Nodes: Online</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
