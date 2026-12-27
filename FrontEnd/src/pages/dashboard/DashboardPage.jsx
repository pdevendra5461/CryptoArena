import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { portfolioApi } from "../../api/portfolio";
import { tradingApi } from "../../api/trading";
import {
  TrendingUp,
  LineChart,
  Bot,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  PlusCircle,
  HelpCircle,
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useWatchlist } from '../../contexts/WatchlistContext';
import { marketApi } from '../../api/market';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, TrendBadge } from '../../components/ui/Badge';
import { PriceAreaChart } from '../../components/charts/PriceAreaChart';
import { MiniSparkline } from '../../components/charts/MiniSparkline';
import { formatCurrency, formatCompactCurrency } from '../../utils/formatters';

export const DashboardPage = () => {
  const {
    data: portfolio,
    refetch: refetchPortfolio,
  } = useQuery({
    queryKey: ["portfolio"],
    queryFn: portfolioApi.getPortfolio,
  });

  const {
    data: holdings = [],
    refetch: refetchHoldings,
  } = useQuery({
    queryKey: ["holdings"],
    queryFn: portfolioApi.getHoldings,
  });

  const {
    data: trades = [],
    refetch: refetchTrades,
  } = useQuery({
    queryKey: ["transactions"],
    queryFn: tradingApi.getTradeHistory,
  });


  const { isBookmarked, toggleWatchlist } = useWatchlist();
  const [activeTab, setActiveTab] = useState('gainers');

  // Fetch Global Stats
  const { data: stats } = useQuery({
    queryKey: ['globalStats'],
    queryFn: marketApi.getGlobalStats,
  });

  // Fetch Coins
  const { data: coins = [] } = useQuery({
    queryKey: ['coins'],
    queryFn: marketApi.getCoins,
  });

  const portfolioHoldingsValue =
    portfolio?.currentValue || 0;

  const totalNetWorth =
    (portfolio?.virtualBalance || 0) +
    (portfolio?.currentValue || 0);

  const totalPnL =
    portfolio?.profitLoss || 0;

  const totalPnLPercent =
    portfolio?.totalReturnPercentage || 0;

  // Filter gainers, losers, trending
  const gainers = [...coins].sort((a, b) => b.change24h - a.change24h).slice(0, 5);
  const losers = [...coins].sort((a, b) => a.change24h - b.change24h).slice(0, 5);
  const trending = [...coins].sort((a, b) => b.volume24h - a.volume24h).slice(0, 5);

  const currentTabCoins = activeTab === 'gainers' ? gainers : activeTab === 'losers' ? losers : trending;

  // Mock portfolio historical chart
  const portfolioChartData = [
    { time: '00:00', price: totalNetWorth * 0.94 },
    { time: '04:00', price: totalNetWorth * 0.96 },
    { time: '08:00', price: totalNetWorth * 0.95 },
    { time: '12:00', price: totalNetWorth * 0.98 },
    { time: '16:00', price: totalNetWorth * 0.99 },
    { time: '20:00', price: totalNetWorth * 1.01 },
    { time: '24:00', price: totalNetWorth },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Global Market Overview Ticker Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold uppercase">Total Market Cap</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-slate-100 font-mono mt-0.5">
              {formatCompactCurrency(stats?.totalMarketCap || 2680000000000)}
            </p>
          </div>
          <TrendBadge change24h={stats?.marketCapChange24h || 3.42} />
        </Card>

        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold uppercase">24h Trading Volume</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-slate-100 font-mono mt-0.5">
              {formatCompactCurrency(stats?.volume24h || 94800000000)}
            </p>
          </div>
          <Badge variant="blue">High</Badge>
        </Card>

        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold uppercase">BTC Dominance</p>
            <p className="text-lg font-extrabold text-slate-900 dark:text-slate-100 font-mono mt-0.5">
              {stats?.btcDominance || 54.8}%
            </p>
          </div>
          <Badge variant="primary">Leading</Badge>
        </Card>

        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold uppercase">Fear & Greed Index</p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-lg font-extrabold text-amber-500 dark:text-amber-400 font-mono">
                {stats?.fearAndGreedIndex || 72}
              </span>
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400">({stats?.fearAndGreedLabel || 'Greed'})</span>
            </div>
          </div>
          <Zap className="w-5 h-5 text-amber-500 dark:text-amber-400 shrink-0" />
        </Card>
      </div>

      {/* 2. Portfolio Hero Summary & Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Total Net Worth
                </span>
                <div className="flex items-baseline gap-3 mt-1">
                  <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 font-mono">
                    {formatCurrency(totalNetWorth)}
                  </h2>
                  <div
                    className={`flex items-center text-sm font-bold ${totalPnL >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                      }`}
                  >
                    {totalPnL >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                    <span>
                      {totalPnL >= 0 ? '+' : ''}
                      {formatCurrency(totalPnL)} ({totalPnLPercent.toFixed(2)}%)
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex items-center gap-2">
                <NavLink to="/trading">
                  <Button variant="primary" size="sm" icon={LineChart}>
                    Paper Trade
                  </Button>
                </NavLink>
                <NavLink to="/ai-assistant">
                  <Button variant="secondary" size="sm" icon={Bot}>
                    Ask AI Chat
                  </Button>
                </NavLink>
              </div>
            </div>

            {/* Interactive Performance Area Chart */}
            <div className="mt-6">
              <PriceAreaChart data={portfolioChartData} height={220} />
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-4">
              <div>
                <span className="text-slate-500 dark:text-slate-400">Virtual Cash Balance: </span>
                <span className="font-bold text-slate-800 dark:text-slate-200 font-mono">
                  {formatCurrency(portfolio?.virtualBalance || 100000)}
                </span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-slate-400">Invested Holdings: </span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400 font-mono">
                  {formatCurrency(portfolioHoldingsValue)}
                </span>
              </div>
            </div>

            <div className="text-emerald-500 font-semibold">
              Portfolio Synced
            </div>
          </div>
        </Card>

        {/* 3. AI CHAT ASSISTANT SHORTCUT CARD */}
        <Card className="p-6 flex flex-col justify-between border-emerald-500/30 bg-gradient-to-b from-white to-slate-50 dark:from-[#111827] dark:to-[#0D1526]">
          <div>
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">AI Chat Assistant</h3>
              </div>
              <Badge variant="primary">HELPER BOT</Badge>
            </div>

            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
              Have questions about cryptocurrency market terms, technical indicators, or navigating paper trading features? Ask our built-in AI Chatbot anytime.
            </p>

            <div className="mt-4 space-y-2">
              <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Sample Questions
              </span>
              <div className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" />
                <span>"What is Fear and Greed index?"</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" />
                <span>"How does paper trading work?"</span>
              </div>
            </div>
          </div>

          <NavLink to="/ai-assistant" className="mt-4">
            <Button variant="outline" size="sm" className="w-full justify-between" icon={ChevronRight}>
              Open AI Chatbot
            </Button>
          </NavLink>
        </Card>
      </div>

      {/* 4. Top Movers & Trending Assets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Market Movers Tabs */}
        <Card className="lg:col-span-2 p-5">
          <CardHeader>
            <CardTitle icon={TrendingUp}>Market Highlights</CardTitle>
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#0B1220] p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold">
              <button
                onClick={() => setActiveTab('gainers')}
                className={`px-3 py-1 rounded-lg transition ${activeTab === 'gainers' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
              >
                Top Gainers
              </button>
              <button
                onClick={() => setActiveTab('losers')}
                className={`px-3 py-1 rounded-lg transition ${activeTab === 'losers' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
              >
                Top Losers
              </button>
              <button
                onClick={() => setActiveTab('trending')}
                className={`px-3 py-1 rounded-lg transition ${activeTab === 'trending' ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
              >
                High Volume
              </button>
            </div>
          </CardHeader>

          <div className="divide-y divide-slate-200/60 dark:divide-slate-800/60">
            {currentTabCoins.map((coin) => (
              <div key={coin.id} className="py-3 flex items-center justify-between hover:bg-slate-100/60 dark:hover:bg-slate-800/30 px-2 rounded-xl transition">
                <NavLink to={`/coin/${coin.id}`} className="flex items-center gap-3">
                  <img src={coin.icon} alt={coin.name} className="w-8 h-8 rounded-full" />
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                      {coin.name}
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">#{coin.rank}</span>
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase font-mono">{coin.symbol}</p>
                  </div>
                </NavLink>

                <div className="hidden sm:block">
                  <MiniSparkline data={coin.sparkline} isPositive={coin.change24h >= 0} />
                </div>

                <div className="text-right flex items-center gap-4">
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100 font-mono">{formatCurrency(coin.price)}</p>
                    <TrendBadge change24h={coin.change24h} />
                  </div>
                  <NavLink to={`/coin/${coin.id}`}>
                    <Button variant="outline" size="sm">
                      Trade
                    </Button>
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Right 1 Col: Recent Trades Activity */}
        <Card className="p-5">
          <CardHeader>
            <CardTitle icon={LineChart}>Recent Paper Trades</CardTitle>
            <NavLink to="/trading" className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline">
              Terminal →
            </NavLink>
          </CardHeader>

          {trades.length === 0 ? (
            <div className="text-center py-10 text-xs text-slate-500">
              No paper trades executed yet. Start trading!
            </div>
          ) : (
            <div className="space-y-3">
              {trades.slice(0, 4).map((trade) => (
                <div
                  key={trade.id}
                  className="p-3 rounded-xl bg-slate-100/60 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${trade.transactionType === 'BUY'
                        ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                        : 'bg-rose-500/20 text-rose-600 dark:text-rose-400'
                        }`}
                    >
                      {trade.transactionType}
                    </span>
                    <div>
                      <p className="font-bold text-slate-800 dark:text-slate-200">{trade.symbol}</p>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                        {trade.quantity} @ {formatCurrency(trade.pricePerCoin)}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-slate-100 font-mono">
                    {formatCurrency(trade.totalAmount)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
