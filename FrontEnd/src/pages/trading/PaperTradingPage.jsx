import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LineChart as LineChartIcon,
  TrendingUp,
  History,
  CheckCircle2,
  AlertCircle,
  Zap,
} from 'lucide-react';
import { marketApi } from '../../api/market';
import { useAuth } from '../../contexts/AuthContext';
import { useNotifications } from '../../contexts/NotificationContext';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { PriceAreaChart } from '../../components/charts/PriceAreaChart';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { MOCK_COINS } from '../../mock/mockData';


import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { tradingApi } from '../../api/trading';
import { portfolioApi } from '../../api/portfolio';


export const PaperTradingPage = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: portfolio } = useQuery({
    queryKey: ['portfolio'],
    queryFn: portfolioApi.getPortfolio,
  });

  const { data: holdings = [] } = useQuery({
    queryKey: ['holdings'],
    queryFn: portfolioApi.getHoldings,
  });

  const { data: trades = [] } = useQuery({
    queryKey: ['transactions'],
    queryFn: tradingApi.getTradeHistory,
  });

  const tradeMutation = useMutation({
    mutationFn: tradingApi.executeOrder,

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ['portfolio'],
      });

      queryClient.invalidateQueries({
        queryKey: ['holdings'],
      });

      queryClient.invalidateQueries({
        queryKey: ['transactions'],
      });

    },
  });


  const { showToast } = useNotifications();

  const [selectedCoinId, setSelectedCoinId] = useState(1);
  const [orderSide, setOrderSide] = useState('BUY'); // 'BUY' | 'SELL'
  const [orderType, setOrderType] = useState('MARKET'); // 'MARKET' | 'LIMIT'
  const [amount, setAmount] = useState('0.1');
  const [limitPrice, setLimitPrice] = useState('');


  const { data: coins = [] } = useQuery({
    queryKey: ['coins'],
    queryFn: () => marketApi.getCoins(),
  });

  const selectedCoin = coins.find(
    (c) => c.id === Number(selectedCoinId)
  );

  // Fetch selected coin details
  const { data: coin = MOCK_COINS[0] } = useQuery({
    queryKey: ['coin', selectedCoinId],
    queryFn: () => marketApi.getCoinById(selectedCoinId),
  });


  // Fetch chart data
  const { data: chartData = [] } = useQuery({
    queryKey: ['chart', selectedCoin?.coinGeckoId, '24h'],
    queryFn: () =>
      marketApi.getCoinChart(selectedCoin.coinGeckoId, '24h'),
    enabled: !!selectedCoin,
  });

  const executionPrice = orderType === 'LIMIT' && limitPrice ? Number(limitPrice) : coin.price;
  const totalCost = Number(amount || 0) * executionPrice;

  const handlePercentageClick = (percent) => {
    if (orderSide === 'BUY') {
      const maxFund = Number(portfolio?.virtualBalance ?? 0);
      const budget = maxFund * (percent / 100);
      const calcAmount = budget / coin.price;
      setAmount(calcAmount.toFixed(4));
    } else {
      const holding = holdings.find((h) => h.symbol === coin.symbol);
      if (holding) {
        setAmount((Number(holding.quantity) * (percent / 100)).toFixed(4));
      }
    }
  };

  const handleTradeSubmit = async (e) => {
    e.preventDefault();
    try {
      await tradeMutation.mutateAsync({
        coin,
        type: orderSide,
        amount,
      });
      showToast(
        `Successfully executed ${orderSide} ${orderType} order for ${amount} ${coin.symbol} at ${formatCurrency(executionPrice)}`,
        'success'
      );
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <LineChartIcon className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />
            Paper Trading Terminal
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Simulate cryptocurrency order execution in real time with $100,000 virtual balance.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-1.5 rounded-xl text-xs font-mono">
          <span className="text-slate-500 dark:text-slate-400">Available Funds:</span>
          <span className="font-extrabold text-emerald-600 dark:text-emerald-400">
            {formatCurrency(portfolio?.virtualBalance ?? 0)}
          </span>
        </div>
      </div>

      {/* Main Terminal Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Coin Header & Price Chart */}
        <Card className="lg:col-span-2 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <select
                value={selectedCoinId}
                onChange={(e) => setSelectedCoinId(e.target.value)}
                className="bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-sm font-bold text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-500 cursor-pointer"
              >
                {coins.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.symbol}) - {formatCurrency(c.price)}
                  </option>
                ))}
              </select>
            </div>

            <div className="text-right">
              <span className="text-xl font-extrabold text-slate-900 dark:text-slate-100 font-mono">
                {formatCurrency(coin.price)}
              </span>
              <span className={`block text-xs font-bold ${coin.change24h >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                {coin.change24h >= 0 ? '+' : ''}{coin.change24h}% 24h
              </span>
            </div>
          </div>

          <PriceAreaChart data={chartData} height={320} color={coin.change24h >= 0 ? '#10B981' : '#EF4444'} />
        </Card>

        {/* Right 1 Col: Order Entry Form */}
        <Card className="p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Order Execution</h3>
              <Badge variant="primary">0% SLIPPAGE</Badge>
            </div>

            {/* Buy / Sell Tab Switch */}
            <div className="flex items-center gap-2 mt-4 p-1 bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 rounded-xl">
              <button
                type="button"
                onClick={() => setOrderSide('BUY')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${orderSide === 'BUY' ? 'bg-emerald-500 text-slate-950 shadow-glow-emerald' : 'text-slate-600 dark:text-slate-400'
                  }`}
              >
                Buy {coin.symbol}
              </button>
              <button
                type="button"
                onClick={() => setOrderSide('SELL')}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${orderSide === 'SELL' ? 'bg-rose-500 text-white' : 'text-slate-600 dark:text-slate-400'
                  }`}
              >
                Sell {coin.symbol}
              </button>
            </div>

            {/* Order Type (Market vs Limit) */}
            <div className="flex items-center gap-4 mt-3 text-xs">
              <label className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="radio"
                  name="orderType"
                  checked={orderType === 'MARKET'}
                  onChange={() => setOrderType('MARKET')}
                  className="text-emerald-500"
                />
                Market Order
              </label>
              <label className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="radio"
                  name="orderType"
                  checked={orderType === 'LIMIT'}
                  onChange={() => setOrderType('LIMIT')}
                  className="text-emerald-500"
                />
                Limit Order
              </label>
            </div>

            <form onSubmit={handleTradeSubmit} className="space-y-4 mt-4">
              {orderType === 'LIMIT' && (
                <Input
                  label="Limit Target Price ($ USD)"
                  type="number"
                  step="any"
                  placeholder={coin.price.toString()}
                  value={limitPrice}
                  onChange={(e) => setLimitPrice(e.target.value)}
                  required
                />
              )}

              <Input
                label={`Amount (${coin.symbol})`}
                type="number"
                step="any"
                min="0.0001"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />

              {/* Percentage Quick Selector */}
              <div className="grid grid-cols-4 gap-1.5">
                {[25, 50, 75, 100].map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => handlePercentageClick(pct)}
                    className="py-1 bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 rounded-lg text-[10px] font-bold text-slate-700 dark:text-slate-300 hover:border-emerald-500 transition"
                  >
                    {pct}%
                  </button>
                ))}
              </div>

              {/* Total Summary Box */}
              <div className="p-3 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-xs font-mono space-y-1">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>Execution Price:</span>
                  <span className="text-slate-900 dark:text-slate-100">{formatCurrency(executionPrice)}</span>
                </div>
                <div className="flex justify-between font-bold text-slate-900 dark:text-slate-100 border-t border-slate-200 dark:border-slate-800 pt-1.5">
                  <span>Total Value:</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{formatCurrency(totalCost)}</span>
                </div>
              </div>

              <Button
                type="submit"
                variant={orderSide === 'BUY' ? 'primary' : 'danger'}
                size="lg"
                className="w-full"
              >
                Execute {orderSide} Order
              </Button>
            </form>
          </div>
        </Card>
      </div>

      {/* Trade History Log Table */}
      <Card className="p-5">
        <CardHeader>
          <CardTitle icon={History}>Execution Order History</CardTitle>
        </CardHeader>

        {trades.length === 0 ? (
          <div className="text-center py-10 text-xs text-slate-500">No executed orders yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-[#0B1220] border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 uppercase text-[10px] font-semibold">
                <tr>
                  <th className="py-3 px-3">Order ID</th>
                  <th className="py-3 px-3">Asset</th>
                  <th className="py-3 px-3">Side</th>
                  <th className="py-3 px-3">Order Type</th>
                  <th className="py-3 px-3">Amount</th>
                  <th className="py-3 px-3">Price</th>
                  <th className="py-3 px-3">Total Value</th>
                  <th className="py-3 px-3">Time</th>
                  <th className="py-3 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60 font-medium">
                {trades.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-100/60 dark:hover:bg-slate-800/40 transition">
                    <td className="py-3.5 px-3 font-mono text-slate-500">{t.id}</td>
                    <td className="py-3.5 px-3 font-bold text-slate-900 dark:text-slate-100">{t.coinName} ({t.symbol})</td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${t.type === 'BUY' ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/20 text-rose-600 dark:text-rose-400'
                          }`}
                      >
                        {t.transactionType}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 font-mono text-slate-600 dark:text-slate-400">{t.orderType}</td>
                    <td className="py-3.5 px-3 font-mono text-slate-800 dark:text-slate-200">{t.quantity}</td>
                    <td className="py-3.5 px-3 font-mono text-slate-700 dark:text-slate-300">{formatCurrency(t.pricePerCoin)}</td>
                    <td className="py-3.5 px-3 font-bold font-mono text-slate-900 dark:text-slate-100">{formatCurrency(t.totalAmount)}</td>
                    <td className="py-3.5 px-3 text-slate-500 dark:text-slate-400">{formatDate(t.transactionTime)}</td>
                    <td className="py-3.5 px-3">
                      <Badge variant="primary">{t.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};
