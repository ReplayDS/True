/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export function RewardsProgress() {
  return (
    <div className="sync-card">
      <h3 className="text-sm font-bold text-gray-400 mb-6 uppercase tracking-widest">Progresso de recompensas</h3>
      
      <div className="space-y-6">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-white">Progresso atual</span>
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">R$ 3.535 / 10K</span>
          </div>
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '35.35%' }}
              className="h-full bg-viper-purple"
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">Saúde da conta</p>
            <p className="text-xs font-bold text-green-400">Excelente</p>
          </div>
          <span className="text-sm font-black text-white">0.00%</span>
        </div>
      </div>
    </div>
  );
}
