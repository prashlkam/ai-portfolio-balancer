
import React, { useState } from 'react';
import type { StockMover } from '../types';
import { TrendingUpIcon } from './icons/TrendingUpIcon';
import { TrendingDownIcon } from './icons/TrendingDownIcon';

interface MarketMoversProps {
  gainers: StockMover[];
  losers: StockMover[];
}

type MoverListType = 'gainers' | 'losers';

const MoverList: React.FC<{ movers: StockMover[], type: MoverListType }> = ({ movers, type }) => {
  const isGainer = type === 'gainers';
  return (
     <ul className="space-y-3">
        {movers.map((mover) => (
          <li key={mover.stockCode} className="flex justify-between items-center p-2 rounded-md hover:bg-brand-accent transition-colors">
            <div>
              <p className="font-semibold text-white">{mover.stockCode}</p>
              <p className="text-xs text-brand-light truncate w-32">{mover.stockName}</p>
            </div>
            <div className="text-right">
                <p className={`font-bold ${isGainer ? 'text-brand-success' : 'text-brand-danger'}`}>
                  ₹{mover.price.toFixed(2)}
                </p>
                <div className={`flex items-center justify-end gap-1 text-sm ${isGainer ? 'text-brand-success' : 'text-brand-danger'}`}>
                  {isGainer ? <TrendingUpIcon className="w-4 h-4" /> : <TrendingDownIcon className="w-4 h-4" />}
                  <span>{mover.change.toFixed(2)} ({mover.changePercent.toFixed(2)}%)</span>
                </div>
            </div>
          </li>
        ))}
     </ul>
  );
};


export const MarketMovers: React.FC<MarketMoversProps> = ({ gainers, losers }) => {
  const [activeTab, setActiveTab] = useState<MoverListType>('gainers');

  return (
    <div className="bg-brand-secondary rounded-lg shadow-xl overflow-hidden h-full">
      <div className="p-4 border-b border-brand-accent">
        <h2 className="text-xl font-semibold text-white">Market Movers</h2>
      </div>
      <div className="p-4">
        <div className="flex border-b border-brand-accent mb-4">
          <button 
            onClick={() => setActiveTab('gainers')}
            className={`py-2 px-4 font-semibold transition-colors duration-300 ${activeTab === 'gainers' ? 'border-b-2 border-brand-success text-brand-success' : 'text-brand-light hover:text-white'}`}
            >Top Gainers</button>
          <button 
            onClick={() => setActiveTab('losers')}
            className={`py-2 px-4 font-semibold transition-colors duration-300 ${activeTab === 'losers' ? 'border-b-2 border-brand-danger text-brand-danger' : 'text-brand-light hover:text-white'}`}
          >Top Losers</button>
        </div>
        <div>
          {activeTab === 'gainers' ? <MoverList movers={gainers} type="gainers" /> : <MoverList movers={losers} type="losers" />}
        </div>
      </div>
    </div>
  );
};
