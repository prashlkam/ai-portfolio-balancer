
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { PortfolioTable } from './components/PortfolioTable';
import { MarketMovers } from './components/MarketMovers';
import { Recommendations } from './components/Recommendations';
import { AuthPage } from './components/AuthPage';
import type { Holding, StockMover, Recommendation } from './types';
import { getRebalancingRecommendations } from './services/geminiService';
import { MOCK_HOLDINGS, MOCK_GAINERS, MOCK_LOSERS } from './constants';
import { InfoIcon } from './components/icons/InfoIcon';
import { UploadIcon } from './components/icons/UploadIcon';

const App: React.FC = () => {
  // Auth State
  const [user, setUser] = useState<string | null>(() => {
    return localStorage.getItem('portfolio_user');
  });

  // App Data State
  const [holdings, setHoldings] = useState<Holding[]>(MOCK_HOLDINGS);
  const [gainers] = useState<StockMover[]>(MOCK_GAINERS);
  const [losers] = useState<StockMover[]>(MOCK_LOSERS);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auth Handlers
  const handleLogin = (email: string) => {
    localStorage.setItem('portfolio_user', email);
    setUser(email);
  };

  const handleLogout = () => {
    localStorage.removeItem('portfolio_user');
    setUser(null);
    // Reset critical state on logout
    setHoldings(MOCK_HOLDINGS);
    setRecommendations([]);
    setError(null);
  };

  // Rebalancing Logic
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

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      if (!content) return;

      try {
        const lines = content.split('\n').map(line => line.trim()).filter(line => line);
        // Expecting CSV format: StockCode, StockName, Quantity, PurchasePrice, CurrentPrice
        const startIndex = lines[0].toLowerCase().includes('stock') ? 1 : 0;
        const dataLines = lines.slice(startIndex);
        
        const newHoldings: Holding[] = dataLines.map((line, index) => {
          const parts = line.split(',');
          if (parts.length < 5) {
             throw new Error(`Invalid row format at line ${index + startIndex + 1}`);
          }
          
          const quantity = Number(parts[2]);
          const purchasePrice = Number(parts[3]);
          const currentPrice = Number(parts[4]);

          if (isNaN(quantity) || isNaN(purchasePrice) || isNaN(currentPrice)) {
              throw new Error(`Invalid number format at line ${index + startIndex + 1}`);
          }

          return {
            id: Date.now() + index,
            stockCode: parts[0].trim(),
            stockName: parts[1].trim(),
            quantity,
            purchasePrice,
            currentPrice
          };
        });

        if (newHoldings.length > 0) {
            setHoldings(newHoldings);
            setRecommendations([]); 
            setError(null);
        } else {
            setError("The CSV file appears to be empty or invalid.");
        }
      } catch (err) {
        console.error("CSV Parse Error:", err);
        setError("Failed to parse CSV. Please ensure format: Code, Name, Qty, Buy Price, Current Price");
      } finally {
         if (fileInputRef.current) {
             fileInputRef.current.value = '';
         }
      }
    };
    reader.readAsText(file);
  };

  // Render Auth Page if not logged in
  if (!user) {
      return <AuthPage onLogin={handleLogin} />;
  }

  // Render Dashboard
  return (
    <div className="min-h-screen bg-brand-primary font-sans">
      <Header userEmail={user} onLogout={handleLogout} />
      <main className="container mx-auto p-4 md:p-8">
        <div className="bg-brand-secondary rounded-lg shadow-2xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">Your Portfolio Dashboard</h1>
            <p className="text-brand-light mt-1">AI-powered insights to help you rebalance your assets.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
             <input 
                type="file" 
                accept=".csv" 
                ref={fileInputRef} 
                className="hidden" 
                onChange={handleFileUpload}
             />
             <button
                onClick={handleImportClick}
                className="w-full md:w-auto flex items-center justify-center gap-2 bg-transparent border-2 border-brand-accent hover:bg-brand-accent text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out"
                title="Format: StockCode, StockName, Quantity, PurchasePrice, CurrentPrice"
             >
                <UploadIcon className="w-5 h-5" />
                Import CSV
             </button>
             <button
                onClick={handleRebalanceClick}
                disabled={isLoading}
                className="w-full md:w-auto bg-brand-accent hover:bg-opacity-80 disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out shadow-lg transform hover:scale-105"
             >
                {isLoading ? 'Analyzing...' : 'Analyze & Rebalance'}
             </button>
          </div>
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
