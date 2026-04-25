/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MOCK_SELLERS } from '../types';
import { Trophy, Eye } from 'lucide-react';

export function SellersList() {
  return (
    <div className="bento-card shadow-lg">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-sm font-black text-white tracking-widest uppercase italic">Elite Vanguard</h3>
          <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em] mt-1">LÍDERES DE FATURAMENTO MENSAL</p>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-white/[0.03] border border-white/5 flex items-center justify-center">
          <Trophy className="w-5 h-5 text-viper-accent" />
        </div>
      </div>

      <div className="space-y-4">
        {MOCK_SELLERS.map((seller, idx) => (
          <motion.div 
            key={seller.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 group hover:bg-viper-purple/[0.05] hover:border-viper-purple/20 transition-all cursor-pointer"
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-viper-surface to-viper-deep border border-white/5 flex items-center justify-center text-viper-accent font-black text-sm group-hover:scale-110 transition-transform">
                {seller.name.substring(0, 2).toUpperCase()}
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-viper-deep border border-white/10 rounded-lg flex items-center justify-center text-[9px] font-black text-white">
                #{idx + 1}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate truncate">{seller.name}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] font-black text-viper-accent uppercase tracking-widest">{seller.level}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-black text-white font-mono">R$ {(seller.amount / 1000).toFixed(1)}k</p>
              <div className="h-1 w-16 bg-white/5 rounded-full mt-2 overflow-hidden ml-auto">
                <div 
                  className="h-full bg-viper-purple" 
                  style={{ width: `${100 - (idx * 15)}%` }}
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
