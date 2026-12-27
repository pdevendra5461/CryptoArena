import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Search,
  Star,
  List,
  LayoutGrid,
  TrendingUp,
  LogIn,
} from 'lucide-react';
import { marketApi } from '../../api/market';
import { useAuth } from '../../contexts/AuthContext';
import { useWatchlist } from '../../contexts/WatchlistContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, TrendBadge } from '../../components/ui/Badge';
import { MiniSparkline } from '../../components/charts/MiniSparkline';
import { TableSkeleton } from '../../components/ui/Skeleton';
import { formatCurrency, formatCompactCurrency } from '../../utils/formatters';


export const MarketPage = () => {
  const { isAuthenticated } = useAuth();
  const { isBookmarked, toggleWatchlist } = useWatchlist();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('rank');
  const [viewMode, setViewMode] = useState('table');

  const categories = ['All', 'Layer 1', 'DeFi', 'AI Coins', 'Meme', 'Payment'];

  const { data: coins = [], isLoading } = useQuery({
    queryKey: ['coins', { search, category: selectedCategory, sortBy }],
    queryFn: () => marketApi.getCoins({ search, category: selectedCategory, sortBy }),
  });

  const topGainers = [...coins].sort((a, b) => b.change24h - a.change24h).slice(0, 3);
  const topLosers = [...coins].sort((a, b) => a.change24h - b.change24h).slice(0, 3);
  const trendingCoins = coins.slice(0, 3);

  const handleActionClick = (coinId, targetRoute = '/trading') => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      navigate(targetRoute || `/coin/${coinId}`);
    }
  };

  const handleBookmarkToggle = (coinId) => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      toggleWatchlist(coinId);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />
            Cryptocurrency Market Overview
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Browse real-time prices, 24h market cap, volume, and trending cryptocurrencies.
          </p>
        </div>

        {!isAuthenticated && (
          <NavLink to="/login">
            <Button variant="primary" size="sm" icon={LogIn}>
              Sign In to Trade & Set Alerts
            </Button>
          </NavLink>
        )}
      </div>

      {/* CoinMarketCap Inspired Top Highlights Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* 🔥 Trending Coins */}
        <Card className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-900 dark:text-slate-100 uppercase tracking-wider flex items-center gap-1.5">
              🔥 Trending Tokens
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">24h Feed</span>
          </div>
          <div className="space-y-2">
            {trendingCoins.map((coin) => (
              <NavLink key={coin.id} to={`/coin/${coin.id}`} className="flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800/40 p-1.5 rounded-xl transition">
                <div className="flex items-center gap-2">
                  <img src={coin.icon} alt={coin.name} className="w-6 h-6 rounded-full" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{coin.name}</span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono">{coin.symbol}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">{formatCurrency(coin.price)}</span>
                </div>
              </NavLink>
            ))}
          </div>
        </Card>

        {/* 🚀 Top Gainers */}
        <Card className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              🚀 Top Gainers
            </span>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono">+24h High</span>
          </div>
          <div className="space-y-2">
            {topGainers.map((coin) => (
              <NavLink key={coin.id} to={`/coin/${coin.id}`} className="flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800/40 p-1.5 rounded-xl transition">
                <div className="flex items-center gap-2">
                  <img src={coin.icon} alt={coin.name} className="w-6 h-6 rounded-full" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{coin.name}</span>
                </div>
                <TrendBadge change24h={coin.change24h} />
              </NavLink>
            ))}
          </div>
        </Card>

        {/* 📉 Top Losers */}
        <Card className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-rose-600 dark:text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
              📉 Top Losers
            </span>
            <span className="text-[10px] text-rose-600 dark:text-rose-400 font-mono">-24h Dip</span>
          </div>
          <div className="space-y-2">
            {topLosers.map((coin) => (
              <NavLink key={coin.id} to={`/coin/${coin.id}`} className="flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800/40 p-1.5 rounded-xl transition">
                <div className="flex items-center gap-2">
                  <img src={coin.icon} alt={coin.name} className="w-6 h-6 rounded-full" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{coin.name}</span>
                </div>
                <TrendBadge change24h={coin.change24h} />
              </NavLink>
            ))}
          </div>
        </Card>
      </div>

      {/* Category Pills & Controls */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full md:w-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === cat
                  ? 'bg-emerald-500 text-slate-950 font-bold shadow-glow-emerald'
                  : 'bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search coin or symbol..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="flex items-center gap-2 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-1 rounded-xl">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-xs text-slate-700 dark:text-slate-300 font-semibold px-2 py-1 focus:outline-none cursor-pointer"
            >
              <option value="rank">Rank</option>
              <option value="price">Price</option>
              <option value="change">24h Change</option>
              <option value="volume">Volume</option>
            </select>
          </div>

          <div className="flex items-center gap-1 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 p-1 rounded-xl">
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition ${viewMode === 'table' ? 'bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition ${viewMode === 'grid' ? 'bg-slate-100 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Table or Grid View */}
      {isLoading ? (
        <Card><TableSkeleton rows={8} /></Card>
      ) : viewMode === 'table' ? (
        <Card className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-[#0B1220] border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 uppercase font-semibold text-[10px]">
                <tr>
                  <th className="py-3.5 px-4">#</th>
                  <th className="py-3.5 px-4">Asset</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">24h Change</th>
                  <th className="py-3.5 px-4">24h Volume</th>
                  <th className="py-3.5 px-4">Market Cap</th>
                  <th className="py-3.5 px-4 hidden md:table-cell">7D Trend</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60 font-medium">
                {coins.map((coin) => (
                  <tr key={coin.id} className="hover:bg-slate-100/60 dark:hover:bg-slate-800/40 transition">
                    <td className="py-4 px-4 text-slate-500 font-mono">
                      <button
                        onClick={() => handleBookmarkToggle(coin.id)}
                        className="mr-2 text-slate-400 hover:text-amber-500 transition"
                      >
                        <Star
                          className={`w-4 h-4 inline ${
                            isBookmarked(coin.id) && isAuthenticated ? 'fill-amber-400 text-amber-400' : ''
                          }`}
                        />
                      </button>
                      {coin.rank}
                    </td>

                    <td className="py-4 px-4">
                      <NavLink to={`/coin/${coin.id}`} className="flex items-center gap-3">
                        <img src={coin.icon} alt={coin.name} className="w-8 h-8 rounded-full" />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-slate-100">{coin.name}</p>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono">{coin.symbol}</p>
                        </div>
                      </NavLink>
                    </td>

                    <td className="py-4 px-4 font-bold text-slate-900 dark:text-slate-100 font-mono">
                      {formatCurrency(coin.price)}
                    </td>

                    <td className="py-4 px-4">
                      <TrendBadge change24h={coin.change24h} />
                    </td>

                    <td className="py-4 px-4 text-slate-700 dark:text-slate-300 font-mono">
                      {formatCompactCurrency(coin.volume24h)}
                    </td>

                    <td className="py-4 px-4 text-slate-700 dark:text-slate-300 font-mono">
                      {formatCompactCurrency(coin.marketCap)}
                    </td>

                    <td className="py-4 px-4 hidden md:table-cell">
                      <MiniSparkline data={coin.sparkline} isPositive={coin.change24h >= 0} />
                    </td>

                    <td className="py-4 px-4 text-right">
                      {isAuthenticated ? (
                        <NavLink to={`/coin/${coin.id}`}>
                          <Button variant="outline" size="sm">
                            Trade
                          </Button>
                        </NavLink>
                      ) : (
                        <NavLink to="/login">
                          <Button variant="outline" size="sm">
                            Login to Trade
                          </Button>
                        </NavLink>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {coins.map((coin) => (
            <Card key={coin.id} className="p-5 flex flex-col justify-between hover:border-emerald-500/40">
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img src={coin.icon} alt={coin.name} className="w-10 h-10 rounded-full" />
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-1.5">
                        {coin.name}
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">#{coin.rank}</span>
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400 uppercase font-mono">{coin.symbol}</span>
                    </div>
                  </div>
                  <button onClick={() => handleBookmarkToggle(coin.id)}>
                    <Star
                      className={`w-5 h-5 ${
                        isBookmarked(coin.id) && isAuthenticated ? 'fill-amber-400 text-amber-400' : 'text-slate-400'
                      }`}
                    />
                  </button>
                </div>

                <div className="mt-4 flex items-baseline justify-between">
                  <span className="text-xl font-extrabold text-slate-900 dark:text-slate-100 font-mono">
                    {formatCurrency(coin.price)}
                  </span>
                  <TrendBadge change24h={coin.change24h} />
                </div>
              </div>

              <div className="mt-5 pt-3">
                <NavLink to={`/coin/${coin.id}`}>
                  <Button variant="primary" size="sm" className="w-full">
                    View Coin Details
                  </Button>
                </NavLink>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
