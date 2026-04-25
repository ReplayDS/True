/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Transaction {
  id: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  amount: number;
  currency: string;
  customer: string;
  email: string;
  date: string;
  method: 'card' | 'apple-pay' | 'google-pay' | 'crypto' | 'pix';
}

export interface Seller {
  id: string;
  name: string;
  level: string;
  amount: number;
  avatar?: string;
}

export interface Activity {
  id: string;
  customer: string;
  product: string;
  amount: number;
  time: string;
}

export interface ChartData {
  time: string;
  value: number;
}

export const MOCK_SELLERS: Seller[] = [
  { id: '1', name: 'ARTHUR E VINI FODEM FORTE', level: 'ELITE', amount: 371600 },
  { id: '2', name: 'jose escalador de montanha', level: 'ELITE', amount: 210900 },
  { id: '3', name: '@ferreiraxch', level: 'ELITE', amount: 124900 },
];

export const MOCK_ACTIVITIES: Activity[] = [
  { id: '1', customer: 'Samyy', product: 'Pack Semanal', amount: 15.21, time: '17min' },
  { id: '2', customer: 'Samyy', product: 'Pack Semanal', amount: 16.90, time: '21min' },
  { id: '3', customer: 'Samyy', product: 'Pack Semanal', amount: 16.90, time: '38min' },
  { id: '4', customer: 'FLAVIO RODRIGO GONCALVES RAMALHO', product: 'None', amount: 12.95, time: '43min' },
];

export const MOCK_CHART_EVOLUTION: ChartData[] = [
  { time: '00h', value: 0 },
  { time: '01h', value: 0 },
  { time: '02h', value: 0 },
  { time: '03h', value: 0 },
  { time: '04h', value: 0 },
  { time: '05h', value: 0 },
  { time: '06h', value: 0 },
  { time: '07h', value: 0 },
  { time: '08h', value: 0 },
  { time: '09h', value: 2 },
  { time: '10h', value: 29.85 },
  { time: '11h', value: 5 },
];
export interface Merchant {
  id: string;
  name: string;
  status: 'active' | 'pending' | 'suspended';
  volume: number;
  transactions: number;
  email: string;
}

export const MOCK_MERCHANTS: Merchant[] = [
  { id: 'm_001', name: 'Digital Nexus', status: 'active', volume: 450000.00, transactions: 1200, email: 'billing@nexus.com' },
  { id: 'm_002', name: 'Cloud Stratos', status: 'active', volume: 125000.50, transactions: 450, email: 'ops@stratos.io' },
  { id: 'm_003', name: 'Neo Store', status: 'pending', volume: 0, transactions: 0, email: 'contact@neostore.br' },
  { id: 'm_004', name: 'Viper Retail', status: 'active', volume: 89000.00, transactions: 310, email: 'admin@viper.com' },
  { id: 'm_005', name: 'Old Guard Inc', status: 'suspended', volume: 12000.00, transactions: 45, email: 'security@oldguard.com' },
];

export const MOCK_ADMIN_EVOLUTION: ChartData[] = [
  { time: '00h', value: 4500 },
  { time: '04h', value: 8900 },
  { time: '08h', value: 15600 },
  { time: '12h', value: 42000 },
  { time: '16h', value: 68000 },
  { time: '20h', value: 85000 },
  { time: '24h', value: 112000 },
];

