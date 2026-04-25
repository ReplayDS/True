/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Zap } from 'lucide-react';

export function PixStats() {
  return (
    <div className="bento-card purple-mesh p-8">
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-viper-purple rounded-2xl flex items-center justify-center purple-glow shadow-purple-500/20">
            <Zap className="w-6 h-6 text-white fill-white" />
          </div>
          <div>
            <h3 className="text-sm font-black text-white tracking-tight">Fluxo Pix Instantâneo</h3>
            <p className="text-[10px] font-bold text-viper-accent/60 uppercase tracking-widest">VOLUME AO VIVO</p>
          </div>
        </div>

        <div className="mb-8">
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-2 block">Processado Hoje</span>
          <h2 className="text-4xl font-black text-white tracking-tighter">R$ 29,85</h2>
        </div>

        <div className="space-y-6">
          <div className="flex items-end gap-1">
            <div className="h-12 w-2 rounded-full bg-viper-purple/20" />
            <div className="h-16 w-2 rounded-full bg-white/20" />
            <div className="h-24 w-2 rounded-full bg-viper-purple" />
            <div className="h-14 w-2 rounded-full bg-viper-purple/20" />
            <div className="h-10 w-2 rounded-full bg-white/20" />
            <div className="ml-4">
              <p className="text-[10px] font-black text-viper-accent mb-1 tracking-widest">PAGO (15%)</p>
              <div className="h-1.5 w-32 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full w-[15%] bg-viper-purple shadow-[0_0_10px_rgba(139,92,246,0.6)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
