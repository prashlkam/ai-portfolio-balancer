
import type { Holding, StockMover } from './types';

export const MOCK_HOLDINGS: Holding[] = [
  { id: 1, stockCode: 'RELIANCE', stockName: 'Reliance Industries', quantity: 50, purchasePrice: 2850.00, currentPrice: 2910.55 },
  { id: 2, stockCode: 'TCS', stockName: 'Tata Consultancy', quantity: 100, purchasePrice: 3800.50, currentPrice: 3845.75 },
  { id: 3, stockCode: 'HDFCBANK', stockName: 'HDFC Bank', quantity: 200, purchasePrice: 1500.00, currentPrice: 1420.30 },
  { id: 4, stockCode: 'INFY', stockName: 'Infosys', quantity: 150, purchasePrice: 1600.25, currentPrice: 1640.80 },
  { id: 5, stockCode: 'PAYTM', stockName: 'One 97 Communications', quantity: 300, purchasePrice: 410.00, currentPrice: 385.50 },
];

export const MOCK_GAINERS: StockMover[] = [
  { stockCode: 'INFY', stockName: 'Infosys', price: 1640.80, change: 40.55, changePercent: 2.53 },
  { stockCode: 'WIPRO', stockName: 'Wipro Ltd', price: 490.10, change: 10.20, changePercent: 2.12 },
  { stockCode: 'TCS', stockName: 'Tata Consultancy', price: 3845.75, change: 45.25, changePercent: 1.19 },
  { stockCode: 'TECHM', stockName: 'Tech Mahindra', price: 1405.00, change: 15.45, changePercent: 1.11 },
  { stockCode: 'RELIANCE', stockName: 'Reliance Industries', price: 2910.55, change: 25.55, changePercent: 0.88 },
];

export const MOCK_LOSERS: StockMover[] = [
  { stockCode: 'HDFCBANK', stockName: 'HDFC Bank', price: 1420.30, change: -59.70, changePercent: -4.03 },
  { stockCode: 'PAYTM', stockName: 'One 97 Communications', price: 385.50, change: -24.50, changePercent: -5.98 },
  { stockCode: 'ICICIBANK', stockName: 'ICICI Bank', price: 1105.60, change: -23.10, changePercent: -2.05 },
  { stockCode: 'KOTAKBANK', stockName: 'Kotak Mahindra Bank', price: 1750.90, change: -30.05, changePercent: -1.69 },
  { stockCode: 'AXISBANK', stockName: 'Axis Bank', price: 1200.75, change: -15.25, changePercent: -1.26 },
];
