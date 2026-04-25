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
import { Banner } from './components/Banner';
import { ConversionDonut } from './components/ConversionDonut';
import { RewardsProgress } from './components/RewardsProgress';
import { ActivityList } from './components/ActivityList';
import { 
  DollarSign, 
  CreditCard,
  ShoppingBag,
  Zap,
  TrendingUp,
  Activity,
  LayoutDashboard,
  Trophy,
  Users,
  ShieldCheck,
  Briefcase,
  Globe,
  Server,
  ArrowUpRight,
  Search,
  Calendar,
  Headphones,
  Info
} from 'lucide-react';
import { MOCK_MERCHANTS } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div id="app-container" className="min-h-screen bg-viper-black text-white flex select-none">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 lg:ml-72 min-h-screen flex flex-col bg-viper-black overflow-x-hidden">
        <div className="p-8 pb-32 space-y-8 max-w-[1700px] mx-auto w-full">
          {activeTab === 'overview' ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              <Banner />

              {/* Merge Header from Image 2 */}
              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8 mb-4">
                <div className="space-y-1">
                  <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
                    Bom dia, <span className="text-viper-red">Modesto</span>
                  </h1>
                  <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">Acompanhe suas métricas</p>
                </div>

                <div className="flex-1 max-w-xl mx-auto xl:mx-0">
                  <div className="flex justify-between items-center mb-2 px-2">
                    <span className="text-[10px] font-black text-gray-400 uppercase">Jornada &rarr; R$ 1k</span>
                    <span className="text-[10px] font-black text-white uppercase"><span className="text-gray-500">R$ 110,45</span> / R$ 1k (11%)</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '11%' }}
                      className="h-full bg-viper-red status-glow-red"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-viper-deep/40 border border-white/5 p-2 rounded-2xl">
                   <div className="flex gap-1">
                      {['Hoje', 'Ontem', '7 dias', '30 dias', 'Total'].map((range) => (
                        <button 
                          key={range}
                          className={`px-4 py-2 text-[10px] font-black uppercase rounded-xl transition-all ${
                            range === 'Hoje' ? 'bg-white/10 text-white' : 'text-gray-600 hover:text-white'
                          }`}
                        >
                          {range}
                        </button>
                      ))}
                   </div>
                   <div className="w-[1px] h-4 bg-white/10 mx-2" />
                   <div className="flex items-center gap-2 px-3 text-gray-500">
                     <Calendar className="w-3 h-3" />
                     <span className="text-[9px] font-black">25 abr. 2026 - 25 abr. 2026</span>
                   </div>
                </div>
              </div>

              {/* Stat Cards blend */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="sync-card min-h-[160px] flex flex-col justify-between group">
                  <div className="flex justify-between items-center">
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Receita Bruta</p>
                    <DollarSign className="w-4 h-4 text-gray-700 group-hover:text-viper-blue transition-colors" />
                  </div>
                  <h3 className="text-3xl font-black text-white tracking-tighter">R$ 132,48</h3>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">N/A vs mês anterior</p>
                </div>
                <div className="sync-card min-h-[160px] flex flex-col justify-between group">
                  <div className="flex justify-between items-center">
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Ticket Médio</p>
                    <Info className="w-4 h-4 text-gray-700 group-hover:text-viper-blue transition-colors" />
                  </div>
                  <h3 className="text-3xl font-black text-white tracking-tighter">R$ 18,93</h3>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">N/A vs mês anterior</p>
                </div>
                <div className="sync-card min-h-[160px] flex flex-col justify-between group border-viper-blue/20">
                  <div className="flex justify-between items-center">
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Pix Pagos</p>
                    <div className="w-1.5 h-1.5 rounded-full bg-viper-blue animate-pulse" />
                  </div>
                  <h3 className="text-3xl font-black text-white tracking-tighter">7</h3>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">N/A vs mês anterior</p>
                </div>
                <div className="sync-card min-h-[160px] flex flex-col justify-between group border-viper-red/20 shadow-lg shadow-red-500/5">
                  <div className="flex justify-between items-center">
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Vendas Hoje</p>
                    <ShoppingBag className="w-4 h-4 text-viper-red/40 group-hover:text-viper-red transition-colors" />
                  </div>
                  <h3 className="text-3xl font-black text-white tracking-tighter">R$ 132,00</h3>
                  <p className="text-[10px] font-bold text-viper-red uppercase tracking-widest">R$ 110,45 líquido</p>
                </div>
              </div>

              {/* Main Content Areas */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 space-y-6">
                  {/* Revenue Chart from Image 2 but Blue theme from Image 1 */}
                  <div className="sync-card min-h-[500px] flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8">
                       <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-viper-blue" />
                         <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Receita <span className="text-white">R$ 132,48</span></span>
                       </div>
                    </div>
                    
                    <div className="mb-12">
                      <h3 className="text-xl font-black text-white italic">Evolução de Hoje</h3>
                      <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mt-1">25 de abr.</p>
                    </div>

                    <div className="flex-1 w-full min-h-[350px]">
                      <AnalyticsCharts />
                    </div>
                  </div>

                  {/* Horizontal Atividade List from Image 2 */}
                  <ActivityList />
                </div>

                <div className="space-y-6">
                  {/* Conversion Donut from Image 1 */}
                  <ConversionDonut />
                  
                  {/* Progress & Health from Image 1 & 2 */}
                  <div className="space-y-6">
                    <RewardsProgress />
                    
                    <div className="sync-card border-viper-blue/20">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-10 h-10 bg-viper-blue/10 rounded-xl flex items-center justify-center">
                           <Trophy className="w-5 h-5 text-viper-blue" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Rank Abril</p>
                          <h4 className="text-sm font-black text-white">Top 5 Vendedores</h4>
                        </div>
                        <button className="ml-auto text-[10px] font-black text-gray-500 uppercase hover:text-white transition-colors underline decoration-viper-blue underline-offset-4">Ver todos</button>
                      </div>
                      
                      <div className="space-y-4">
                        {[
                          { name: 'ARTHUR E VINI F... ', amount: 'R$ 371,6k', tag: 'ELITE' },
                          { name: 'jose escalador de...', amount: 'R$ 210,9k', tag: 'ELITE' },
                        ].map((seller, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-viper-deep flex items-center justify-center text-[10px] font-black text-viper-accent ring-1 ring-white/10 uppercase">
                                {seller.name.substring(0, 2)}
                              </div>
                              <div>
                                <p className="text-xs font-bold text-white uppercase tracking-tighter truncate max-w-[100px]">{seller.name}</p>
                                <p className="text-[9px] font-black text-viper-accent uppercase tracking-widest">{seller.tag}</p>
                              </div>
                            </div>
                            <span className="text-xs font-black text-white font-mono">{seller.amount}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'admin' ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h1 className="text-4xl font-black text-white tracking-tighter mb-2">
                    Painel do <span className="text-viper-blue italic">Administrador</span>
                  </h1>
                  <p className="text-gray-500 font-medium max-w-md">Controle global da infraestrutura WipePay, monitoramento de parceiros e liquidações.</p>
                </div>
                <div className="flex gap-3">
                  <div className="glass-panel px-4 py-2 flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-black text-white uppercase tracking-widest">Servidores Online</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <StatCard 
                  label="VOLUME PLATAFORMA" 
                  value="R$ 4.8M" 
                  trend={24.8} 
                  icon={Briefcase} 
                  subtext="Total processado (30d)"
                />
                <StatCard 
                  label="TAXAS COLETADAS" 
                  value="R$ 142K" 
                  trend={18.2} 
                  icon={DollarSign} 
                  subtext="Lucro bruto plataforma"
                />
                <StatCard 
                  label="MERCHANTS ATIVOS" 
                  value="842" 
                  trend={5.4} 
                  icon={Users} 
                  subtext="+12 novas adesões hoje"
                />
                <StatCard 
                  label="SAÚDE API" 
                  value="99.99%" 
                  trend={0.01} 
                  icon={Server} 
                  subtext="Latência média 42ms"
                />
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 bento-card overflow-hidden !p-0">
                  <div className="p-8 border-b border-white/5 flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-black text-white tracking-tight">Performance dos Merchants</h3>
                      <p className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em] mt-1">TOP 5 POR VOLUME</p>
                    </div>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                      <input 
                        type="text" 
                        placeholder="Buscar ID..." 
                        className="bg-black/40 border border-white/5 rounded-xl py-2 pl-10 pr-4 text-xs focus:border-viper-purple outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-white/[0.02] text-[10px] font-black text-gray-600 uppercase tracking-widest">
                          <th className="px-8 py-4">Merchant</th>
                          <th className="px-8 py-4">Status</th>
                          <th className="px-8 py-4">Volume (BRL)</th>
                          <th className="px-8 py-4">Transações</th>
                          <th className="px-8 py-4">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {MOCK_MERCHANTS.map((merchant) => (
                          <tr key={merchant.id} className="hover:bg-white/[0.02] transition-colors group">
                            <td className="px-8 py-4 whitespace-nowrap">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-viper-deep border border-white/10 flex items-center justify-center text-viper-accent font-black">
                                  {merchant.name[0]}
                                </div>
                                <div>
                                  <p className="text-sm font-bold text-white leading-none mb-1">{merchant.name}</p>
                                  <p className="text-[10px] text-gray-500 font-medium">{merchant.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-4">
                              <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md ${
                                merchant.status === 'active' ? 'bg-green-500/10 text-green-400' :
                                merchant.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400' :
                                'bg-red-500/10 text-red-400'
                              }`}>
                                {merchant.status}
                              </span>
                            </td>
                            <td className="px-8 py-4 font-mono text-sm font-black text-white">
                              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(merchant.volume)}
                            </td>
                            <td className="px-8 py-4 text-sm text-gray-400 font-medium">
                              {merchant.transactions}
                            </td>
                            <td className="px-8 py-4">
                              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                                <ArrowUpRight className="w-4 h-4 text-viper-accent" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bento-card">
                    <h3 className="text-sm font-black text-white tracking-widest uppercase italic mb-6">Status da Rede</h3>
                    <div className="space-y-4">
                      {[
                        { label: 'Gateway PIX', status: 'Online', delay: '12ms' },
                        { label: 'Cloud Payments', status: 'Online', delay: '48ms' },
                        { label: 'Auth Service', status: 'Online', delay: '3ms' },
                        { label: 'Webhooks Resolver', status: 'Online', delay: '156ms' },
                      ].map((service, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-black/20 border border-white/5">
                          <div className="flex items-center gap-3">
                            <Globe className="w-4 h-4 text-viper-accent" />
                            <span className="text-xs font-bold text-gray-400">{service.label}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] font-mono text-viper-purple">{service.delay}</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bento-card border-viper-purple/20 bg-gradient-to-tr from-viper-surface to-viper-purple/5">
                    <h3 className="text-sm font-black text-white tracking-widest uppercase italic mb-4">Ação Necessária</h3>
                    <p className="text-xs text-gray-400 mb-6 font-medium">Há <span className="text-white font-bold">14 solicitações</span> de saque pendentes de revisão manual no cluster financeiro.</p>
                    <button className="w-full py-4 bg-viper-purple text-white font-black rounded-2xl shadow-lg shadow-viper-purple/20 hover:scale-[1.02] transition-all">
                      Abrir Fila de Clearing
                    </button>
                  </div>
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

        {/* Floating Support Button */}
        <button className="fixed bottom-8 right-8 w-14 h-14 bg-viper-purple text-white rounded-full shadow-2xl shadow-viper-purple/30 flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50">
          <Headphones className="w-6 h-6" />
        </button>
      </main>
    </div>
  );
}


