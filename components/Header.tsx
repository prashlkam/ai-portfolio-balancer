
import React from 'react';
import { ChartBarIcon } from './icons/ChartBarIcon';
import { LogoutIcon } from './icons/LogoutIcon';

interface HeaderProps {
    userEmail?: string | null;
    onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ userEmail, onLogout }) => {
  return (
    <header className="bg-brand-secondary shadow-md border-b border-brand-accent/20">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
            <ChartBarIcon className="w-8 h-8 text-brand-success" />
            <h1 className="text-xl md:text-2xl font-bold text-white hidden sm:block">AI Portfolio Balancer</h1>
            <h1 className="text-xl font-bold text-white sm:hidden">Portfolio AI</h1>
        </div>
        
        {onLogout && (
            <div className="flex items-center gap-4">
                {userEmail && (
                    <span className="text-brand-light text-sm hidden md:block">
                        {userEmail}
                    </span>
                )}
                <button 
                    onClick={onLogout}
                    className="flex items-center gap-2 text-brand-light hover:text-white transition-colors py-2 px-3 rounded-lg hover:bg-brand-primary/50 border border-transparent hover:border-brand-accent/50"
                    title="Sign Out"
                >
                    <LogoutIcon className="w-5 h-5" />
                    <span className="hidden sm:inline">Logout</span>
                </button>
            </div>
        )}
      </div>
    </header>
  );
};
