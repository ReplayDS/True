/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_CHART_EVOLUTION } from '../types';

export function AnalyticsCharts() {
  return (
    <div className="h-[280px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={MOCK_CHART_EVOLUTION} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorEvolution" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.15}/>
              <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff03" />
          <XAxis 
            dataKey="time" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#374151', fontSize: 10, fontWeight: 700 }} 
            dy={16}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: '#374151', fontSize: 10, fontWeight: 700 }}
            tickFormatter={(value) => `R$${value}`}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#080808', 
              border: '1px solid rgba(255,255,255,0.05)', 
              borderRadius: '16px',
              padding: '12px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.8)'
            }}
            itemStyle={{ color: '#C084FC', fontSize: '11px', fontWeight: 'bold' }}
            cursor={{ stroke: '#8B5CF6', strokeWidth: 1, strokeDasharray: '5 5' }}
          />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="#8B5CF6" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorEvolution)" 
            animationDuration={2000}
            activeDot={{ r: 4, fill: '#fff' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
