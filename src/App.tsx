/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { DashboardHeader } from './components/DashboardHeader';
import { StatCard } from './components/StatCard';
import { AnalyticsCharts } from './components/AnalyticsCharts';
import { PixStats } from './components/PixStats';
import { RecentActivity } from './components/RecentActivity';
import { SellersList } from './components/SellersList';
import { 
  DollarSign, 
  CreditCard,
  ShoppingCart, 
  Zap,
  TrendingUp,
  Activity,
  LayoutDashboard,
  Trophy,
  Users
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div id="app-container" className="min-h-screen bg-viper-black text-white flex select-none">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 lg:ml-24 min-h-screen flex flex-col overflow-hidden">
        <DashboardHeader />

        <div className="p-4 md:p-10 space-y-8 max-w-[1700px] mx-auto w-full">
          {activeTab === 'overview' ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="xl:col-span-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-4xl font-black text-white tracking-tighter mb-2">
                        Central de <span className="text-viper-accent italic">Comando</span>
                      </h1>
                      <div className="flex items-center gap-3">
                        <span className="glass-tag">Operacional</span>
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Carga do Sistema: 12%</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <StatCard 
                      label="RECEITA BRUTA" 
                      value="R$ 29,85" 
                      trend={12.5}
                      subtext="Crescimento líquido"
                      icon={DollarSign}
                    />
                    <StatCard 
                      label="TRÁFEGO" 
                      value="148" 
                      trend={4.2}
                      subtext="Sessões ativas agora"
                      icon={Activity}
                    />
                    <StatCard 
                      label="VENDAS HOJE" 
                      value="2 Unidades" 
                      trend={100}
                      subtext="Processadas com sucesso"
                      icon={CreditCard}
                    />
                  </div>

                  <div className="bento-card !p-0">
                    <div className="p-8 border-b border-white/5 flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-black text-white tracking-tight">Fluxo de Performance</h3>
                        <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em] mt-1">DADOS EM TEMPO REAL</p>
                      </div>
                    </div>
                    <div className="p-4">
                      <AnalyticsCharts />
                    </div>
                  </div>
                </div>

                <div className="xl:col-span-4 space-y-6">
                  <PixStats />
                  <div className="bento-card">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-sm font-black text-white tracking-widest uppercase italic">Histórico Vivo</h3>
                      <TrendingUp className="w-4 h-4 text-viper-accent" />
                    </div>
                    <RecentActivity />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-20">
                <SellersList />
                <div className="bento-card bg-gradient-to-br from-viper-surface to-viper-deep/40 border-white/5 p-10 flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 bg-viper-accent/10 rounded-full flex items-center justify-center mb-6">
                    <TrendingUp className="w-8 h-8 text-viper-accent" />
                  </div>
                  <h3 className="text-2xl font-black text-white mb-2">Análise de IA</h3>
                  <p className="text-sm text-gray-500 max-w-xs">Seu volume de vendas subiu 15% em relação à última hora. Mantenha o fluxo!</p>
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'wallet' ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <h2 className="text-3xl font-black text-white mb-6">Minha <span className="text-viper-accent">Carteira</span></h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bento-card md:col-span-2 flex flex-col justify-between py-10">
                  <div>
                    <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-2">SALDO DISPONÍVEL</p>
                    <h3 className="text-5xl font-black text-white tracking-tighter">R$ 1.240,45</h3>
                  </div>
                  <div className="flex gap-4 mt-10">
                    <button className="px-8 py-4 bg-viper-purple text-white font-black rounded-2xl hover:scale-105 transition-all cursor-pointer">Solicitar Saque</button>
                    <button className="px-8 py-4 bg-white/5 text-white font-black rounded-2xl border border-white/10 cursor-pointer">Ver Extrato</button>
                  </div>
                </div>
                <div className="bento-card flex flex-col justify-center items-center text-center">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                    <DollarSign className="w-8 h-8 text-viper-accent" />
                  </div>
                  <p className="text-xs font-black text-gray-500 uppercase mb-2">SALDO A RECEBER</p>
                  <h3 className="text-2xl font-black text-white">R$ 4.580,00</h3>
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'sales' ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-black text-white">Gerenciar <span className="text-viper-accent">Vendas</span></h2>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-white/5 text-[10px] font-black rounded-xl border border-white/5 text-gray-400 cursor-pointer">Filtrar</button>
                  <button className="px-4 py-2 bg-white/5 text-[10px] font-black rounded-xl border border-white/5 text-gray-400 cursor-pointer">Exportar CSV</button>
                </div>
              </div>
              <div className="bento-card !p-0 overflow-hidden">
                <RecentActivity />
              </div>
            </motion.div>
          ) : activeTab === 'integrations' ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <h2 className="text-3xl font-black text-white">Minhas <span className="text-viper-accent">Integrações</span></h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bento-card p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-10 h-10 bg-viper-purple/20 rounded-xl flex items-center justify-center">
                      <Zap className="w-5 h-5 text-viper-purple" />
                    </div>
                    <h3 className="font-black text-white italic">Credenciais de API</h3>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-black text-gray-600 mb-2 uppercase">PUBLIC KEY</p>
                      <div className="p-4 bg-black/40 rounded-xl border border-white/5 font-mono text-xs text-viper-accent overflow-hidden text-ellipsis">pk_live_51M...</div>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-gray-600 mb-2 uppercase">SECRET KEY</p>
                      <div className="p-4 bg-black/40 rounded-xl border border-white/5 font-mono text-xs text-gray-500">••••••••••••••••</div>
                    </div>
                  </div>
                </div>
                <div className="bento-card p-8">
                  <h3 className="font-black text-white italic mb-6">Webhooks</h3>
                  <p className="text-gray-500 text-sm mb-6">Configure URLs para receber notificações de eventos em tempo real.</p>
                  <button className="w-full py-4 bg-white/5 text-white font-black rounded-2xl border border-white/5 cursor-pointer">Adicionar Endpoint</button>
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'achievements' ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <h2 className="text-3xl font-black text-white mb-6">Minhas <span className="text-viper-accent">Conquistas</span></h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'Primeira Venda', desc: 'Realizou sua primeira transação', icon: Zap, date: 'Março 2024' },
                  { title: 'Elite 10k', desc: 'Atingiu R$ 10.000 em volume', icon: Trophy, date: 'Pendente' },
                  { title: 'Cluster de Ouro', desc: 'Processou 1.000 saques', icon: Activity, date: 'Pendente' },
                ].map((item, idx) => (
                  <div key={idx} className={`bento-card p-8 flex flex-col items-center text-center ${item.date === 'Pendente' ? 'opacity-40 grayscale' : 'border-viper-accent/20'}`}>
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                      <item.icon className={`w-8 h-8 ${item.date === 'Pendente' ? 'text-gray-500' : 'text-viper-accent'}`} />
                    </div>
                    <h3 className="font-black text-white mb-1">{item.title}</h3>
                    <p className="text-xs text-gray-500 mb-4">{item.desc}</p>
                    <span className="text-[10px] font-black text-viper-accent uppercase tracking-widest">{item.date}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : activeTab === 'affiliate' ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <h2 className="text-3xl font-black text-white mb-6">Painel de <span className="text-viper-accent">Afiliado</span></h2>
              <div className="bento-card p-10 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-viper-accent/10 rounded-full flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-viper-accent" />
                </div>
                <h3 className="text-2xl font-black text-white mb-2">Convide e Ganhe</h3>
                <p className="text-sm text-gray-400 mb-8 max-w-sm">Você recebe 0.2% de cada transação processada por seus indicados. Comece a construir sua rede.</p>
                <div className="flex gap-4 w-full max-w-md">
                  <div className="flex-1 bg-black/40 border border-white/5 p-4 rounded-xl text-xs font-mono text-gray-500 overflow-hidden text-ellipsis">wipepay.com/ref/modesto_01</div>
                  <button className="px-6 py-4 bg-viper-purple text-white font-black rounded-xl hover:scale-105 transition-all cursor-pointer">Copiar Link</button>
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'settings' ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <h2 className="text-3xl font-black text-white">Configurações do <span className="text-viper-accent">Perfil</span></h2>
              <div className="bento-card max-w-2xl p-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-6 pb-6 border-b border-white/5">
                    <div className="w-20 h-20 rounded-3xl bg-viper-purple flex items-center justify-center text-4xl font-black shadow-lg shadow-viper-purple/30">M</div>
                    <div>
                      <h3 className="text-xl font-bold text-white leading-none mb-2">Modesto Dashboard</h3>
                      <p className="text-sm text-gray-500 font-medium">aloncomod@gmail.com</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest block">NOME</label>
                      <input className="w-full bg-black/40 border border-white/5 p-4 rounded-xl text-sm focus:border-viper-purple focus:outline-none transition-all" defaultValue="Modesto" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-600 uppercase tracking-widest block">SOBRENOME</label>
                      <input className="w-full bg-black/40 border border-white/5 p-4 rounded-xl text-sm focus:border-viper-purple focus:outline-none transition-all" defaultValue="Owner" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="h-[60vh] flex flex-col items-center justify-center text-center bento-card border-dashed border-white/10"
            >
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/5">
                <LayoutDashboard className="w-10 h-10 text-gray-600" />
              </div>
              <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter">Em Breve</h2>
              <p className="text-gray-500 max-w-sm font-medium">Esta seção de <span className="text-viper-accent font-bold">"{activeTab}"</span> está sendo preparada para o seu cluster.</p>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}


