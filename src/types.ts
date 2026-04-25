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

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx_938102',
    status: 'completed',
    amount: 1250.00,
    currency: 'USD',
    customer: 'Alex Rivera',
    email: 'alex@example.com',
    date: '2024-03-24 14:20',
    method: 'card',
  },
  // ... rest of transactions will be simplified or kept
];

