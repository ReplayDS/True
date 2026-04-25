/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Converted', value: 29.17 },
  { name: 'Remaining', value: 70.83 },
];

const COLORS = ['#3B82F6', '#1E1E2F'];

export function ConversionDonut() {
  return (
    <div className="sync-card h-full flex flex-col items-center justify-between relative py-12">
      <h3 className="text-xs font-black text-gray-500 self-start mb-4 uppercase tracking-[0.2em]">Taxa de conversão</h3>
      
      <div className="w-full h-48 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={75}
              paddingAngle={0}
              dataKey="value"
              stroke="none"
              startAngle={90}
              endAngle={450}
              cornerRadius={10}
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="focus:outline-none" />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black text-white leading-none">29.17%</span>
        </div>
      </div>
      
      <div className="mt-8 flex flex-col items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-viper-blue status-glow-blue" />
          <span className="text-xs font-black text-white tracking-widest">PIX</span>
        </div>
      </div>
    </div>
  );
}
