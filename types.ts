
export interface Holding {
  id: number;
  stockCode: string;
  stockName: string;
  quantity: number;
  purchasePrice: number;
  currentPrice: number;
}

export interface StockMover {
  stockCode: string;
  stockName: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface Recommendation {
  stockCode: string;
  action: 'SELL' | 'HOLD' | 'BUY';
  orderType: 'MIS Sell' | 'BTST Sell' | 'GTT Buy' | 'None';
  suggestedQuantity: number;
  reason: string;
}
