import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Search, AlertCircle, ExternalLink } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface Asset {
  id: string;
  name: string;
  timestamp: string;
  status: 'Secure' | 'Investigating' | 'Violation Found';
  similarity: number;
}

const TrackingTable: React.FC = () => {
  const assets: Asset[] = [
    { id: '1', name: 'Global_Campaign_Hero.jpg', timestamp: '2 mins ago', status: 'Secure', similarity: 0.02 },
    { id: '2', name: 'Product_Launch_Teaser.mp4', timestamp: '15 mins ago', status: 'Investigating', similarity: 0.45 },
    { id: '3', name: 'Brand_Identity_Asset_04.png', timestamp: '1 hour ago', status: 'Violation Found', similarity: 0.98 },
    { id: '4', name: 'Executive_Interview_B-Roll.mp4', timestamp: '3 hours ago', status: 'Secure', similarity: 0.05 },
  ];

  const getStatusStyles = (status: Asset['status']) => {
    switch (status) {
      case 'Secure': return 'bg-green-500/10 text-green-700 border-green-500/20 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20';
      case 'Investigating': return 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20 dark:bg-yellow-500/10 dark:text-yellow-400 dark:border-yellow-500/20';
      case 'Violation Found': return 'bg-red-500/10 text-red-700 border-red-500/20 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20';
    }
  };

  const getStatusIcon = (status: Asset['status']) => {
    switch (status) {
      case 'Secure': return <Shield size={14} />;
      case 'Investigating': return <Search size={14} />;
      case 'Violation Found': return <AlertCircle size={14} />;
    }
  };

  return (
    <div className="theme-card overflow-hidden border-neutral-200 dark:border-neutral-800">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xl font-bold uppercase tracking-tight text-slate-900 dark:text-white">Live Tracking Feed</h3>
        <button className="text-[10px] text-forest hover:text-forest/80 dark:text-volt dark:hover:bg-volt/10 dark:p-2 transition-all font-bold uppercase tracking-[0.2em] flex items-center gap-2">
          View All Assets <ExternalLink size={14} />
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-neutral-200 dark:border-neutral-800 text-slate-grey dark:text-neutral-500 text-[10px] uppercase tracking-[0.3em]">
              <th className="pb-6 font-bold">Media Asset</th>
              <th className="pb-6 font-bold">Timestamp</th>
              <th className="pb-6 font-bold">Status</th>
              <th className="pb-6 font-bold text-right">Similarity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
            {assets.map((asset, index) => (
              <motion.tr
                key={asset.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-all cursor-pointer"
              >
                <td className="py-6 font-semibold text-sm text-slate-900 dark:text-white group-hover:translate-x-1 transition-transform">{asset.name}</td>
                <td className="py-6 text-sm text-slate-grey dark:text-neutral-400 font-medium">{asset.timestamp}</td>
                <td className="py-6">
                  <span className={cn(
                    "px-4 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest border flex items-center gap-2 w-fit transition-all group-hover:scale-105",
                    getStatusStyles(asset.status)
                  )}>
                    {getStatusIcon(asset.status)}
                    {asset.status}
                  </span>
                </td>
                <td className="py-6 text-right font-mono text-sm">
                  <span className={cn(
                    "font-bold px-3 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800",
                    asset.similarity > 0.8 ? "text-red-600 dark:text-red-400" : asset.similarity > 0.3 ? "text-yellow-600 dark:text-yellow-400" : "text-green-600 dark:text-green-400"
                  )}>
                    {(asset.similarity * 100).toFixed(1)}%
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TrackingTable;
