
import React from 'react';
import { ChartBarIcon } from './icons/ChartBarIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-brand-secondary shadow-md">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center gap-3">
        <ChartBarIcon className="w-8 h-8 text-brand-success" />
        <h1 className="text-xl md:text-2xl font-bold text-white">AI Portfolio Balancer</h1>
      </div>
    </header>
  );
};
