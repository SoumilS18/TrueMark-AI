import React from 'react';
import { motion } from 'framer-motion';
import { Eye, ShieldCheck, Activity } from 'lucide-react';

const Metrics: React.FC = () => {
  const stats = [
    { label: 'Total Assets Tracked', value: '12,842', icon: Eye, color: 'text-forest dark:text-volt', bg: 'bg-forest/10 dark:bg-volt/10' },
    { label: 'Active Violations', value: '143', icon: ShieldCheck, color: 'text-red-600 dark:text-red-500', bg: 'bg-red-50 dark:bg-red-500/10' },
    { label: 'Network Scans', value: '1.2M', icon: Activity, color: 'text-slate-grey dark:text-neutral-400', bg: 'bg-slate-100 dark:bg-neutral-800/50' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.05, translateY: -5 }}
          className="theme-card relative overflow-hidden group cursor-default border-neutral-200 dark:border-neutral-800"
        >
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-slate-grey dark:text-neutral-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-2">{stat.label}</p>
              <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{stat.value}</h3>
            </div>
            <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-all duration-500 shadow-inner`}>
              <stat.icon size={28} />
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-current opacity-[0.03] rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
        </motion.div>
      ))}
    </div>
  );
};

export default Metrics;
