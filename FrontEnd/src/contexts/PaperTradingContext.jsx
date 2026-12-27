import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { tradingApi } from '../api/trading';
import { portfolioApi } from '../api/portfolio';
import { INITIAL_HOLDINGS, INITIAL_TRADES } from '../mock/mockData';
const PaperTradingContext = createContext(null);

export const PaperTradingProvider = ({ children }) => {
  const { user, updateVirtualBalance } = useAuth();
  
  const [holdings, setHoldings] = useState(() => {
    const saved = localStorage.getItem('cryptoarena_holdings');
    return saved ? JSON.parse(saved) : INITIAL_HOLDINGS;
  });

  const [trades, setTrades] = useState(() => {
    const saved = localStorage.getItem('cryptoarena_trades');
    return saved ? JSON.parse(saved) : INITIAL_TRADES;
  });

  useEffect(() => {
    const fetchBackendData = async () => {
      try {
        const [portfolioData, historyData] = await Promise.allSettled([
          portfolioApi.getPortfolio(),
          tradingApi.getTradeHistory(),
        ]);

        if (portfolioData.status === 'fulfilled' && portfolioData.value) {
          if (Array.isArray(portfolioData.value.holdings)) {
            setHoldings(portfolioData.value.holdings);
          }
        }
        if (historyData.status === 'fulfilled' && historyData.value) {
          if (Array.isArray(historyData.value)) {
            setTrades(historyData.value);
          }
        }
      } catch (err) {
        console.warn('Paper trading backend fetch failed, using local state');
      }
    };
    fetchBackendData();
  }, []);

  useEffect(() => {
    localStorage.setItem('cryptoarena_holdings', JSON.stringify(holdings));
  }, [holdings]);

  useEffect(() => {
    localStorage.setItem('cryptoarena_trades', JSON.stringify(trades));
  }, [trades]);

  const executeTrade = async ({ coin, type, orderType = 'MARKET', amount, price }) => {
    const tradeAmount = Number(amount);
    const tradePrice = Number(price);
    const totalCost = tradeAmount * tradePrice;

    if (type === 'BUY') {
      if (user && user.virtualBalance < totalCost) {
        throw new Error(`Insufficient virtual funds. Order requires $${totalCost.toLocaleString()} but balance is $${user.virtualBalance.toLocaleString()}`);
      }
      
      // Update virtual balance
      if (user) {
        updateVirtualBalance(user.virtualBalance - totalCost);
      }

      // Update holdings
      setHoldings((prevHoldings) => {
        const existing = prevHoldings.find((h) => h.symbol === coin.symbol);
        if (existing) {
          const newAmount = existing.amount + tradeAmount;
          const newTotalCost = existing.amount * existing.avgBuyPrice + totalCost;
          const newAvgBuyPrice = newTotalCost / newAmount;
          return prevHoldings.map((h) =>
            h.symbol === coin.symbol
              ? {
                  ...h,
                  amount: newAmount,
                  avgBuyPrice: newAvgBuyPrice,
                  currentPrice: tradePrice,
                  totalValue: newAmount * tradePrice,
                  pnl: (tradePrice - newAvgBuyPrice) * newAmount,
                  pnlPercent: ((tradePrice - newAvgBuyPrice) / newAvgBuyPrice) * 100,
                }
              : h
          );
        } else {
          return [
            ...prevHoldings,
            {
              id: `hold-${Date.now()}`,
              coinId: coin.id,
              symbol: coin.symbol,
              name: coin.name,
              icon: coin.icon,
              amount: tradeAmount,
              avgBuyPrice: tradePrice,
              currentPrice: tradePrice,
              totalValue: totalCost,
              pnl: 0,
              pnlPercent: 0,
            },
          ];
        }
      });
    } else if (type === 'SELL') {
      const existing = holdings.find((h) => h.symbol === coin.symbol);
      if (!existing || existing.amount < tradeAmount) {
        throw new Error(`Insufficient ${coin.symbol} holdings. You own ${existing ? existing.amount : 0} ${coin.symbol}`);
      }

      // Add to balance
      if (user) {
        updateVirtualBalance(user.virtualBalance + totalCost);
      }

      // Update holdings
      setHoldings((prevHoldings) => {
        return prevHoldings
          .map((h) => {
            if (h.symbol === coin.symbol) {
              const newAmount = h.amount - tradeAmount;
              if (newAmount <= 0.000001) return null; // Remove holding
              return {
                ...h,
                amount: newAmount,
                totalValue: newAmount * tradePrice,
                pnl: (tradePrice - h.avgBuyPrice) * newAmount,
                pnlPercent: ((tradePrice - h.avgBuyPrice) / h.avgBuyPrice) * 100,
              };
            }
            return h;
          })
          .filter(Boolean);
      });
    }

    // Add to trades log & post to backend API
    const newTrade = {
      id: `trd-${Date.now()}`,
      coinId: coin.id,
      symbol: coin.symbol,
      name: coin.name,
      type,
      orderType,
      amount: tradeAmount,
      price: tradePrice,
      total: totalCost,
      timestamp: new Date().toISOString(),
      status: 'COMPLETED',
    };

    try {
      await tradingApi.executeOrder(newTrade);
    } catch (e) {
      console.warn('Backend executeOrder API error, handled via local state');
    }

    setTrades((prev) => [newTrade, ...prev]);
    return newTrade;
  };

  const topUpBalance = (amountToAdd = 50000) => {
    if (user) {
      updateVirtualBalance(user.virtualBalance + Number(amountToAdd));
    }
  };

  return (
    <PaperTradingContext.Provider value={{ holdings, trades, executeTrade, topUpBalance }}>
      {children}
    </PaperTradingContext.Provider>
  );
};

export const usePaperTrading = () => {
  const context = useContext(PaperTradingContext);
  if (!context) {
    throw new Error('usePaperTrading must be used within a PaperTradingProvider');
  }
  return context;
};
