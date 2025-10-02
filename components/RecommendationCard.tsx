
import React from 'react';
import type { Recommendation } from '../types';
import { TrendingDownIcon } from './icons/TrendingDownIcon';
import { HandRaisedIcon } from './icons/HandRaisedIcon';

const getActionStyles = (action: Recommendation['action']) => {
  switch (action) {
    case 'SELL':
      return {
        bgColor: 'bg-brand-danger',
        textColor: 'text-white',
        icon: <TrendingDownIcon className="w-5 h-5 mr-2" />,
      };
    case 'HOLD':
      return {
        bgColor: 'bg-brand-accent',
        textColor: 'text-brand-text',
        icon: <HandRaisedIcon className="w-5 h-5 mr-2" />,
      };
    case 'BUY':
        return {
            bgColor: 'bg-brand-success',
            textColor: 'text-white',
            icon: <TrendingDownIcon className="w-5 h-5 mr-2" />, // Replace with buy icon if available
        }
    default:
      return {
        bgColor: 'bg-gray-500',
        textColor: 'text-white',
        icon: null,
      };
  }
};


export const RecommendationCard: React.FC<{ recommendation: Recommendation }> = ({ recommendation }) => {
    const { bgColor, textColor, icon } = getActionStyles(recommendation.action);
    const hasAction = recommendation.action !== 'HOLD';

  return (
    <div className="bg-brand-secondary rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out flex flex-col justify-between">
      <div className="p-5">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-white">{recommendation.stockCode}</h3>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${bgColor} ${textColor}`}>
            {icon}
            {recommendation.action}
          </span>
        </div>
        <p className="text-brand-light mb-4 min-h-[60px]">{recommendation.reason}</p>
      </div>
      {hasAction && (
         <div className="bg-brand-accent p-4 rounded-b-lg mt-auto">
            <p className="text-sm text-brand-light">
              <span className="font-bold text-white">{recommendation.orderType}</span>: {recommendation.suggestedQuantity} shares
            </p>
         </div>
      )}
    </div>
  );
};
