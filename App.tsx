
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PortfolioTable } from './components/PortfolioTable';
import { MarketMovers } from './components/MarketMovers';
import { Recommendations } from './components/Recommendations';
import type { Holding, StockMover, Recommendation } from './types';
import { getRebalancingRecommendations } from './services/geminiService';
import { MOCK_HOLDINGS, MOCK_GAINERS, MOCK_LOSERS } from './constants';
import { InfoIcon } from './components/icons/InfoIcon';

const App: React.FC = () => {
  const [holdings] = useState<Holding[]>(MOCK_HOLDINGS);
  const [gainers] = useState<StockMover[]>(MOCK_GAINERS);
  const [losers] = useState<StockMover[]>(MOCK_LOSERS);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleRebalanceClick = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setRecommendations([]);

    try {
      const result = await getRebalancingRecommendations(holdings, gainers, losers);
      setRecommendations(result);
    } catch (err) {
      console.error("Failed to get recommendations:", err);
      setError("Failed to get AI recommendations. Please check the console for details.");
    } finally {
      setIsLoading(false);
    }
  }, [holdings, gainers, losers]);

  return (
    <div className="min-h-screen bg-brand-primary font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="bg-brand-secondary rounded-lg shadow-2xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Your Portfolio Dashboard</h1>
            <p className="text-brand-light mt-1">AI-powered insights to help you rebalance your assets.</p>
          </div>
          <button
            onClick={handleRebalanceClick}
            disabled={isLoading}
            className="w-full md:w-auto bg-brand-accent hover:bg-opacity-80 disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out shadow-lg transform hover:scale-105"
          >
            {isLoading ? 'Analyzing...' : 'Analyze & Rebalance'}
          </button>
        </div>

        {error && (
            <div className="bg-red-900 border border-brand-danger text-white px-4 py-3 rounded-lg relative mb-6" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
            </div>
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <PortfolioTable holdings={holdings} />
          </div>
          <div>
            <MarketMovers gainers={gainers} losers={losers} />
          </div>
        </div>

        <div className="mt-8">
          <div className="flex items-center gap-2 mb-4">
              <InfoIcon className="w-6 h-6 text-brand-light" />
              <h2 className="text-xl font-semibold text-white">AI Rebalancing Suggestions</h2>
          </div>
          <Recommendations recommendations={recommendations} isLoading={isLoading} />
        </div>
      </main>
      <footer className="text-center py-4 text-brand-light text-sm">
        <p>Disclaimer: This is an AI-driven recommendation tool and not financial advice.</p>
      </footer>
    </div>
  );
};

export default App;
