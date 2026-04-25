/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  CreditCard,
  ShoppingBag,
  Link,
  Trophy,
  Zap,
  Code,
  LayoutGrid,
  ChevronRight,
  LogOut,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const SECTIONS = [
  {
    title: 'Menus',
    items: [
      { id: 'overview', icon: LayoutDashboard, label: 'Inicio' },
      { id: 'finance', icon: CreditCard, label: 'Financeiro', expandable: true },
      { id: 'checkout', icon: ShoppingBag, label: 'Checkout', tag: 'NOVO' },
      { id: 'payment-link', icon: Link, label: 'Link de pagamento' },
      { id: 'awards', icon: Trophy, label: 'Sync Awards' },
      { id: 'scale', icon: Zap, label: 'Sync Scale', liveTag: 'AO VIVO' },
    ]
  },
  {
    title: 'Developer',
    items: [
      { id: 'api', icon: Code, label: 'API' },
      { id: 'apps', icon: LayoutGrid, label: 'Central de Apps' },
    ]
  }
];

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-6 left-6 z-[60] p-3 bg-viper-deep border border-white/10 rounded-2xl text-white"
      >
        <Menu className="w-6 h-6" />
      </button>

      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-[60] lg:hidden"
        />
      )}

      <aside 
        id="main-sidebar" 
        className={`fixed inset-y-0 left-0 w-72 bg-viper-deep flex flex-col z-[70] border-r border-white/5 transition-transform duration-500 ease-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-8 flex flex-col h-full">
          <div className="flex items-center gap-4 mb-12 px-4">
            <div className="w-10 h-10 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center group-hover:border-viper-blue/40 transition-colors">
              <Zap className="text-white w-6 h-6 fill-white" />
            </div>
            <span className="text-xl font-black tracking-tight text-white uppercase italic">
              SYNC<span className="text-viper-blue">Pay</span>
            </span>
          </div>

          <nav className="flex-1 space-y-10 overflow-y-auto no-scrollbar pr-2">
            {SECTIONS.map((section, sIdx) => (
              <div key={sIdx} className="space-y-4">
                <h4 className="text-[10px] font-black text-gray-700 uppercase tracking-[0.25em] px-4 font-mono">
                  {section.title}
                </h4>
                <div className="space-y-0.5">
                  {section.items.map((item, iIdx) => (
                    <button
                      key={iIdx}
                      onClick={() => {
                        onTabChange(item.id);
                        setIsOpen(false);
                      }}
                      className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl text-sm font-black uppercase tracking-tighter transition-all relative group ${
                        activeTab === item.id 
                          ? 'bg-white/5 text-white border border-white/5 shadow-xl' 
                          : 'text-gray-500 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <item.icon className={`w-4 h-4 ${activeTab === item.id ? 'text-viper-blue' : 'text-gray-600 group-hover:text-viper-blue'} transition-colors`} />
                      <span>{item.label}</span>
                      
                      {item.tag && (
                        <span className="ml-auto bg-viper-blue text-[8px] font-black px-1.5 py-0.5 rounded uppercase text-white shadow-lg shadow-blue-500/20">
                          {item.tag}
                        </span>
                      )}
                      
                      {item.liveTag && (
                        <span className="ml-auto bg-viper-red text-[8px] font-black px-1.5 py-0.5 rounded uppercase text-white animate-pulse shadow-lg shadow-red-500/20">
                          {item.liveTag}
                        </span>
                      )}
                      
                      {activeTab === item.id && (
                        <motion.div layoutId="activeIndicator" className="absolute left-0 w-1 h-6 bg-viper-blue rounded-r-full shadow-[0_0_10px_#3B82F6]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          <div className="mt-auto pt-8 border-t border-white/5">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 group cursor-pointer hover:border-viper-purple/40 transition-all">
              <div className="w-10 h-10 rounded-xl bg-viper-purple flex items-center justify-center text-white font-black shadow-lg shadow-viper-purple/20">
                M
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-xs font-bold text-white leading-none mb-1 uppercase tracking-tight">MODESTO</p>
                <div className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-green-500" />
                  <span className="text-[10px] text-gray-500 font-bold uppercase truncate">Online</span>
                </div>
              </div>
              <div className="bg-viper-purple text-[8px] font-black px-1.5 py-0.5 rounded uppercase text-white">
                NOVO
              </div>
            </div>
            
            <button className="w-full flex items-center gap-4 px-4 py-4 mt-4 text-gray-500 hover:text-white text-sm font-bold transition-colors">
              <Code className="w-4 h-4" />
              <span>Compactar</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
