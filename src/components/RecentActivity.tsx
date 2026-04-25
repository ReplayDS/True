/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MOCK_ACTIVITIES } from '../types';
import { Clock, TrendingDown } from 'lucide-react';

export function RecentActivity() {
  return (
    <div className="space-y-4">
      {MOCK_ACTIVITIES.map((activity, idx) => (
        <motion.div 
          key={activity.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 group hover:bg-white/[0.05] transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center border border-green-500/10">
            <TrendingDown className="w-5 h-5 text-green-500 rotate-135" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-bold text-white uppercase truncate">{activity.customer}</span>
              <span className="text-xs font-black text-green-400 font-mono">R$ {activity.amount.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-gray-500 font-medium">{activity.product}</span>
              <span className="w-1 h-1 rounded-full bg-white/10" />
              <span className="text-[9px] text-gray-600 font-bold uppercase">{activity.time}</span>
            </div>
          </div>
        </motion.div>
      ))}
      
      <button className="w-full py-4 text-[10px] font-black text-gray-600 hover:text-viper-accent uppercase tracking-widest transition-colors">
        Log Completo de Transações
      </button>
    </div>
  );
}
