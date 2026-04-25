/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Megaphone } from 'lucide-react';

export function Banner() {
  return (
    <div className="bg-[#1D1D2B] border border-blue-500/10 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
      <div className="flex items-center gap-4">
        <div className="text-3xl">📢</div>
        <div>
          <h3 className="text-lg font-bold text-white">
            Fique por dentro!
          </h3>
          <p className="text-sm text-gray-400">
            Acompanhe nossas notícias e novidades em tempo real na nossa comunidade do WhatsApp.
          </p>
        </div>
      </div>
      <button className="bg-viper-blue hover:bg-blue-600 text-white text-sm font-bold px-8 py-3 rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95">
        Acesse a nossa comunidade
      </button>
    </div>
  );
}
