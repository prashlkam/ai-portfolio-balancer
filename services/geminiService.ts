
import { GoogleGenAI, Type } from "@google/genai";
import type { Holding, StockMover, Recommendation } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const recommendationSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      stockCode: {
        type: Type.STRING,
        description: 'The stock symbol, e.g., "RELIANCE".',
      },
      action: {
        type: Type.STRING,
        description: 'The suggested action: "SELL", "BUY", or "HOLD".',
      },
      orderType: {
        type: Type.STRING,
        description: 'The type of order to place: "MIS Sell", "BTST Sell", "GTT Buy", or "None".',
      },
      suggestedQuantity: {
        type: Type.INTEGER,
        description: 'The number of shares to transact. Should be 0 for "HOLD" action.',
      },
      reason: {
        type: Type.STRING,
        description: 'A concise explanation for the recommendation, referencing the provided data.',
      },
    },
    required: ['stockCode', 'action', 'orderType', 'suggestedQuantity', 'reason'],
  },
};

export const getRebalancingRecommendations = async (
  holdings: Holding[],
  gainers: StockMover[],
  losers: StockMover[]
): Promise<Recommendation[]> => {
  const prompt = `
    Analyze the user's stock portfolio based on the provided market data and simulated news sentiment.
    Generate rebalancing recommendations based on the following rules.

    **Input Data:**
    - User Portfolio Holdings: ${JSON.stringify(holdings, null, 2)}
    - Top Market Gainers Today: ${JSON.stringify(gainers, null, 2)}
    - Top Market Losers Today: ${JSON.stringify(losers, null, 2)}

    **Simulated News Sentiment:**
    - HDFCBANK: Negative (Regulatory concerns)
    - PAYTM: Very Negative (User data breach rumors)
    - INFY: Positive (New major client win)
    - All others: Neutral

    **Rules for Generating Recommendations:**
    1.  **Loss Mitigation Rule:** If a stock from the user's portfolio is on the 'Top Market Losers' list, has a day's price drop of 2% or more, AND has negative or very negative news sentiment, recommend an 'MIS Sell' order. The quantity should be 50% of the user's holding to mitigate further losses.
    2.  **Profit Booking Rule:** If a stock from the user's portfolio is on the 'Top Market Gainers' list, has a day's price gain of 2.5% or more, AND has positive news sentiment, recommend a 'BTST Sell' order. The quantity should be 30% of the user's holding to book partial profits.
    3.  **Hold Rule:** For any stock in the portfolio that does not meet the criteria for Rule 1 or Rule 2, recommend a 'HOLD' action. The quantity for HOLD actions must be 0 and the orderType 'None'.
    4.  **Reasoning:** For every recommendation, provide a clear, concise reason based on the rules and the data provided (e.g., "High trading volume and significant price drop with negative news suggest further downside.").

    Generate a JSON response containing an array of recommendations for EACH stock in the user's portfolio.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: recommendationSchema,
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    return result as Recommendation[];

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to parse AI recommendations.");
  }
};
