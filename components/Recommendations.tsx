
import React from 'react';
import type { Recommendation } from '../types';
import { RecommendationCard } from './RecommendationCard';

interface RecommendationsProps {
  recommendations: Recommendation[];
  isLoading: boolean;
}

const LoadingSkeleton: React.FC = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
             <div key={i} className="bg-brand-secondary p-5 rounded-lg shadow-lg animate-pulse">
                <div className="flex justify-between items-center mb-4">
                    <div className="h-6 bg-brand-accent rounded w-1/3"></div>
                    <div className="h-8 bg-brand-accent rounded-md w-1/4"></div>
                </div>
                <div className="space-y-2 mb-4">
                    <div className="h-4 bg-brand-accent rounded w-full"></div>
                    <div className="h-4 bg-brand-accent rounded w-5/6"></div>
                </div>
                <div className="h-6 bg-brand-light rounded w-1/2"></div>
            </div>
        ))}
    </div>
);

export const Recommendations: React.FC<RecommendationsProps> = ({ recommendations, isLoading }) => {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (recommendations.length === 0) {
    return (
      <div className="text-center py-10 px-6 bg-brand-secondary rounded-lg">
        <p className="text-brand-light">Click 'Analyze & Rebalance' to get AI-powered suggestions for your portfolio.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recommendations.map((rec, index) => (
        <RecommendationCard key={`${rec.stockCode}-${index}`} recommendation={rec} />
      ))}
    </div>
  );
};
