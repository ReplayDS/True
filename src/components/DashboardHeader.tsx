/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, Bell, Activity, ChevronRight } from 'lucide-react';

export function DashboardHeader() {
  return (
    <header id="dash-header" className="px-8 lg:px-10 pt-8 pb-4 flex flex-col sm:flex-row items-center justify-between gap-6">
      <div className="flex flex-col">
        <div className="flex items-center gap-2 text-[10px] font-black text-gray-700 mb-2 uppercase tracking-[0.2em]">
          <span>ViperPay</span>
          <div className="w-1 h-1 rounded-full bg-viper-purple" />
          <span className="text-gray-500">Cluster Global</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white">Painel ao Vivo</span>
        </div>
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-black text-white tracking-tighter">Visão Geral</h1>
          <div className="flex items-center gap-2 px-2 py-1 bg-green-500/10 rounded-lg border border-green-500/10">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[9px] font-black text-green-500 uppercase tracking-widest">Ativo</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 w-full sm:w-auto">
        <div className="relative group flex-1 sm:w-64">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 group-focus-within:text-viper-purple transition-colors" />
          <input 
            type="text" 
            placeholder="Buscar transações..." 
            className="w-full bg-white/[0.02] border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-xs font-bold focus:outline-none focus:border-viper-purple/50 focus:bg-white/[0.05] transition-all"
          />
        </div>
        
        <button className="relative w-12 h-12 flex items-center justify-center rounded-2xl bg-white/[0.02] border border-white/5 hover:border-viper-purple/40 transition-all group">
          <Bell className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
          <span className="absolute top-3 right-3 w-2 h-2 bg-viper-purple rounded-full border-2 border-viper-black" />
        </button>

        <button className="hidden sm:flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-viper-purple to-indigo-600 rounded-2xl shadow-lg shadow-viper-purple/20 hover:scale-105 transition-transform group">
          <Activity className="w-4 h-4 text-white" />
          <span className="text-[10px] font-black text-white uppercase tracking-widest">API Ativa</span>
        </button>
      </div>
    </header>
  );
}
