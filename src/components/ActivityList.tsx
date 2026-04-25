/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingBag, ArrowDownLeft } from 'lucide-react';

const ACTIVITIES = [
  { id: 1, type: 'sale', name: 'Samyy - Pack Semanal', amount: 15.21, time: '17min' },
  { id: 2, type: 'sale', name: 'Samyy - Pack Semanal', amount: 16.90, time: '21min' },
  { id: 3, type: 'sale', name: 'Samyy - Pack Semanal', amount: 16.90, time: '38min' },
  { id: 4, type: 'sale', name: 'FLAVIO RODRIGO GONCALVES', amount: 12.95, time: '43min' },
  { id: 5, type: 'sale', name: 'Samyy - Pack Semanal', amount: 15.21, time: '1hr' },
];

export function ActivityList() {
  return (
    <div className="flex items-center gap-6 overflow-x-auto no-scrollbar py-2">
      <div className="flex flex-col shrink-0">
        <span className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-none mb-1">Atividade</span>
        <span className="text-[10px] text-gray-600 font-medium">Recentes</span>
      </div>

      {ACTIVITIES.map((item, idx) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="shrink-0 flex items-center gap-4 bg-white/5 border border-white/5 rounded-2xl p-4 min-w-[280px] group hover:border-viper-blue/30 transition-all cursor-pointer"
        >
          <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-green-400">
            <ArrowDownLeft className="w-5 h-5" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold text-white truncate">{item.name}</p>
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-green-500" />
              <span className="text-[10px] text-gray-500 font-medium">{item.time}</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs font-black text-green-400">+R$ {item.amount.toFixed(2)}</span>
          </div>
        </motion.div>
      ))}

      <button className="shrink-0 px-6 py-4 text-xs font-bold text-gray-500 hover:text-white transition-colors">
        Ver todas →
      </button>
    </div>
  );
}
