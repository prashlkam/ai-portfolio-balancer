
import React from 'react';
import type { Holding } from '../types';
import { TrendingUpIcon } from './icons/TrendingUpIcon';
import { TrendingDownIcon } from './icons/TrendingDownIcon';

interface PortfolioTableProps {
  holdings: Holding[];
}

export const PortfolioTable: React.FC<PortfolioTableProps> = ({ holdings }) => {
  const calculateTotal = (data: Holding[]) => {
    return data.reduce((acc, holding) => {
        const investment = holding.quantity * holding.purchasePrice;
        const currentValue = holding.quantity * holding.currentPrice;
        acc.investment += investment;
        acc.currentValue += currentValue;
        return acc;
    }, { investment: 0, currentValue: 0 });
  };
  
  const totals = calculateTotal(holdings);
  const totalPandL = totals.currentValue - totals.investment;
  const totalPandLPercent = totals.investment > 0 ? (totalPandL / totals.investment) * 100 : 0;

  return (
    <div className="bg-brand-secondary rounded-lg shadow-xl overflow-hidden">
      <div className="p-4 border-b border-brand-accent">
        <h2 className="text-xl font-semibold text-white">Holdings</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-brand-accent text-brand-light uppercase text-sm">
            <tr>
              <th className="p-4 font-semibold">Stock</th>
              <th className="p-4 font-semibold">Qty</th>
              <th className="p-4 font-semibold text-right">Avg. Cost</th>
              <th className="p-4 font-semibold text-right">LTP</th>
              <th className="p-4 font-semibold text-right">P&L</th>
              <th className="p-4 font-semibold text-right">Day's Change</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-accent">
            {holdings.map((holding) => {
              const investmentValue = holding.quantity * holding.purchasePrice;
              const currentValue = holding.quantity * holding.currentPrice;
              const pnl = currentValue - investmentValue;
              const pnlPercent = (pnl / investmentValue) * 100;
              const isProfit = pnl >= 0;

              // Mocking day's change for visual representation
              const dayChangePercent = ((holding.currentPrice - (holding.currentPrice * (1 + (Math.random() - 0.5) * 0.1))) / holding.currentPrice) * 100;
              const isDayGain = dayChangePercent >=0;

              return (
                <tr key={holding.id} className="hover:bg-brand-accent transition-colors duration-200">
                  <td className="p-4 whitespace-nowrap">
                    <div className="font-bold text-white">{holding.stockCode}</div>
                    <div className="text-xs text-brand-light">{holding.stockName}</div>
                  </td>
                  <td className="p-4 text-brand-light">{holding.quantity}</td>
                  <td className="p-4 text-right text-brand-light">{holding.purchasePrice.toFixed(2)}</td>
                  <td className="p-4 text-right font-semibold text-white">₹{holding.currentPrice.toFixed(2)}</td>
                  <td className={`p-4 text-right font-semibold ${isProfit ? 'text-brand-success' : 'text-brand-danger'}`}>
                    <div>{pnl.toFixed(2)}</div>
                    <div className="text-xs">({pnlPercent.toFixed(2)}%)</div>
                  </td>
                  <td className={`p-4 text-right font-semibold ${isDayGain ? 'text-brand-success' : 'text-brand-danger'}`}>
                    {dayChangePercent.toFixed(2)}%
                  </td>
                </tr>
              );
            })}
          </tbody>
           <tfoot className="bg-brand-accent text-white font-bold">
              <tr>
                <td className="p-4" colSpan={4}>Total</td>
                <td className={`p-4 text-right ${totalPandL >= 0 ? 'text-brand-success' : 'text-brand-danger'}`}>
                    <div>{totalPandL.toFixed(2)}</div>
                    <div>({totalPandLPercent.toFixed(2)}%)</div>
                </td>
                <td className="p-4"></td>
              </tr>
            </tfoot>
        </table>
      </div>
    </div>
  );
};
