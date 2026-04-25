/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  trend?: number;
  icon: LucideIcon;
  subtext?: string;
}

export function StatCard({ label, value, trend, icon: Icon, subtext }: StatCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bento-card group flex flex-col justify-between"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-3 bg-viper-purple/10 rounded-2xl border border-viper-purple/10 text-viper-purple group-hover:bg-viper-purple group-hover:text-white transition-all duration-300">
          <Icon className="w-5 h-5" />
        </div>
        {trend !== undefined && (
          <div className={`px-2 py-1 rounded-full text-[10px] font-black ${
            trend >= 0 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
          }`}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </div>
        )}
      </div>

      <div>
        <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-2">{label}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-2xl font-black text-white tracking-tighter group-hover:text-viper-accent transition-colors">{value}</h3>
        </div>
        {subtext && <p className="text-[11px] text-gray-500 mt-2 font-medium">{subtext}</p>}
      </div>

      {/* Decorative pulse element */}
      <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-viper-purple/5 rounded-full blur-2xl group-hover:bg-viper-purple/20 transition-all" />
    </motion.div>
  );
}
