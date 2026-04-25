/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  LayoutDashboard, 
  Wallet, 
  ShoppingBag, 
  Trophy, 
  Users, 
  Zap, 
  Settings, 
  HelpCircle,
  ChevronRight,
  LogOut,
  Maximize2,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const SECTIONS = [
  {
    title: null,
    items: [
      { id: 'overview', icon: LayoutDashboard, label: 'Dashboard' },
      { id: 'wallet', icon: Wallet, label: 'Carteira' },
      { id: 'sales', icon: ShoppingBag, label: 'Vendas' },
    ]
  },
  {
    title: 'CONQUISTAS',
    items: [
      { id: 'achievements', icon: Trophy, label: 'Conquistas', expandable: true },
      { id: 'affiliate', icon: Users, label: 'Afiliado' },
      { id: 'integrations', icon: Zap, label: 'Integrações' },
    ]
  },
  {
    title: null,
    items: [
      { id: 'settings', icon: Settings, label: 'Configurações' },
      { id: 'support', icon: HelpCircle, label: 'Suporte' },
    ]
  }
];

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-6 left-6 z-[60] p-3 bg-viper-surface border border-viper-border rounded-2xl text-white"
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
        className={`fixed left-4 top-4 bottom-4 w-20 hover:w-64 bg-viper-deep flex flex-col z-[70] border border-white/5 rounded-[2.5rem] shadow-2xl transition-all duration-500 ease-out group overflow-hidden ${
          isOpen ? 'translate-x-0 w-64' : 'lg:translate-x-0 -translate-x-[calc(100%+2rem)]'
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-4 mb-10 overflow-hidden w-full cursor-pointer" onClick={() => onTabChange('overview')}>
            <div className="min-w-[48px] h-[48px] bg-gradient-to-br from-viper-purple to-viper-accent rounded-2xl flex items-center justify-center shadow-lg shadow-viper-purple/20">
              <Zap className="text-white w-6 h-6 fill-white" />
            </div>
            <span className="text-xl font-bold tracking-tighter text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">Wipe<span className="text-viper-accent">Pay</span></span>
          </div>

          <nav className="space-y-2 flex-1">
            {SECTIONS.map((section, sIdx) => (
              <div key={sIdx} className="space-y-1">
                {section.title && (
                  <p className="px-4 text-[10px] font-black text-gray-600 tracking-[0.2em] mb-4 opacity-0 group-hover:opacity-100 transition-opacity uppercase">{section.title}</p>
                )}
                {section.items.map((item, iIdx) => (
                  <button
                    key={iIdx}
                    onClick={() => {
                      onTabChange(item.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center gap-4 p-3.5 rounded-2xl text-sm font-semibold transition-all relative group/item ${
                      activeTab === item.id 
                        ? 'bg-viper-purple text-white shadow-xl shadow-viper-purple/20' 
                        : 'text-gray-500 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <item.icon className={`min-w-[20px] w-5 h-5 ${activeTab === item.id ? 'text-white' : 'group-hover/item:text-viper-accent'}`} />
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">{item.label}</span>
                    {item.expandable && <ChevronRight className="ml-auto w-4 h-4 text-gray-600 group-hover:text-white transition-colors opacity-0 group-hover:opacity-100" />}
                  </button>
                ))}
              </div>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-white/5 space-y-6">
            <div className="flex items-center gap-4 overflow-hidden">
              <div className="min-w-[40px] h-[40px] rounded-xl bg-viper-surface border border-white/10 flex items-center justify-center text-viper-accent font-black">
                M
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                <p className="text-sm font-bold text-white leading-none mb-1">Modesto</p>
                <p className="text-[10px] text-gray-500 font-medium">Owner Account</p>
              </div>
              <button className="ml-auto text-gray-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
