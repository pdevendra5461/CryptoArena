import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  TrendingUp,
  LineChart,
  PieChart,
  Bell,
  Star,
  Zap,
  ShieldCheck,
  Bot,
  ArrowRight,
  Sun,
  Moon,
  ChevronRight,
  Globe,
  Layers,
} from 'lucide-react';
import { GLOBAL_MARKET_STATS } from '../../mock/mockData';
import { useQuery } from '@tanstack/react-query';
import { marketApi } from '../../api/market';


import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, TrendBadge } from '../../components/ui/Badge';
import { MiniSparkline } from '../../components/charts/MiniSparkline';
import { formatCurrency, formatCompactCurrency } from '../../utils/formatters';

export const LandingPage = () => {
  const { isAuthenticated, user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { data: coins = [] } = useQuery({
    queryKey: ['landing-coins'],
    queryFn: () => marketApi.getCoins(),
    refetchInterval: 10000,
  });

  const featuredCoins = coins.slice(0, 5);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* 1. Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-[#0B1220]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 px-4 md:px-8 py-3.5 flex items-center justify-between">
        {/* Brand Logo */}
        <NavLink to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-blue-600 flex items-center justify-center shadow-glow-emerald shrink-0">
            <Zap className="w-6 h-6 text-slate-950 fill-slate-950" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
              Crypto<span className="text-emerald-500 dark:text-emerald-400">Arena</span>
            </span>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">
              Market & Paper Trading Platform
            </span>
          </div>
        </NavLink>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <NavLink to="/market" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
            Market
          </NavLink>
          <a href="#features" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
            Features
          </a>
          <NavLink to="/pricing" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
            Pricing
          </NavLink>
          <a href="#about" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition">
            About
          </a>
        </nav>

        {/* Action Buttons & Theme Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="Toggle Light / Dark Mode"
          >
            {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-blue-600" />}
          </button>

          {isAuthenticated ? (
            <NavLink to="/dashboard">
              <Button variant="primary" size="sm" icon={ArrowRight}>
                Open Dashboard
              </Button>
            </NavLink>
          ) : (
            <>
              <NavLink to="/login">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </NavLink>
              <NavLink to="/register">
                <Button variant="primary" size="sm">
                  Get Started
                </Button>
              </NavLink>
            </>
          )}
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative pt-16 pb-20 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* Glowing Background Orbs */}
        <div className="absolute top-10 left-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center max-w-3xl mx-auto space-y-6 z-10 relative">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold tracking-wide uppercase">
            <Globe className="w-4 h-4" /> Next-Gen Crypto Monitoring & Paper Trading
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-slate-100">
            Monitor Crypto Markets in Real Time.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-600 dark:from-emerald-400 dark:via-teal-300 dark:to-blue-500">
              Practice Trading Without Risk.
            </span>
          </h1>

          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Track live prices across top cryptocurrencies, practice multi-asset paper trading with $100,000 virtual balance, set custom price alerts, and consult our built-in AI Chatbot.
          </p>

          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center justify-center gap-1.5">
            <Bot className="w-4 h-4" /> Includes AI Chat Assistant for concept & navigation help.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <NavLink to="/market">
              <Button variant="primary" size="lg" icon={TrendingUp}>
                Explore Live Market
              </Button>
            </NavLink>
            <NavLink to="/register">
              <Button variant="outline" size="lg" icon={LineChart}>
                Start Paper Trading
              </Button>
            </NavLink>
          </div>
        </div>

        {/* 3. Hero Visual Dashboard Preview Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {featuredCoins.map((coin) => (
            <NavLink key={coin.id} to={`/coin/${coin.id}`}>
              <Card className="p-4 hover:border-emerald-500/40 glow-card-hover">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img src={coin.imageUrl || coin.icon}  className="w-7 h-7 rounded-full" />
                    <span className="font-bold text-xs text-slate-900 dark:text-slate-100">{coin.symbol}</span>
                  </div>
                  <TrendBadge change24h={coin.priceChange24h ?? coin.change24h} />
                </div>
                <div className="mt-3">
                  <span className="text-lg font-extrabold text-slate-900 dark:text-slate-100 font-mono block">
                    {formatCurrency(coin.currentPrice ?? coin.price)}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono">
                    Cap: {formatCompactCurrency(coin.marketCap)}
                  </span>
                </div>
                <div className="mt-2">
                  <MiniSparkline data={coin.sparkline} isPositive={coin.priceChange24h ?? coin.change24h >= 0} width={130} />
                </div>
              </Card>
            </NavLink>
          ))}
        </div>
      </section>

      {/* 4. Global Market Overview Stats */}
      <section className="py-8 bg-slate-100 dark:bg-[#080D18] border-y border-slate-200/80 dark:border-slate-800/80 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Global Market Cap</span>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 font-mono mt-1">
              {formatCompactCurrency(GLOBAL_MARKET_STATS.totalMarketCap)}
            </p>
          </div>
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">24h Volume</span>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 font-mono mt-1">
              {formatCompactCurrency(GLOBAL_MARKET_STATS.volume24h)}
            </p>
          </div>
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">BTC Dominance</span>
            <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono mt-1">
              {GLOBAL_MARKET_STATS.btcDominance}%
            </p>
          </div>
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Fear & Greed Index</span>
            <p className="text-2xl font-extrabold text-amber-500 dark:text-amber-400 font-mono mt-1">
              {GLOBAL_MARKET_STATS.fearAndGreedIndex} ({GLOBAL_MARKET_STATS.fearAndGreedLabel})
            </p>
          </div>
        </div>
      </section>

      {/* 5. Top Cryptocurrency Market Preview */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">Cryptocurrency Market</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Live price action across top blockchain assets</p>
          </div>
          <NavLink to="/market">
            <Button variant="outline" size="sm" icon={ChevronRight}>
              View All Market Assets
            </Button>
          </NavLink>
        </div>

        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-[#0B1220] border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 uppercase text-[10px] font-semibold">
                <tr>
                  <th className="py-3.5 px-4">#</th>
                  <th className="py-3.5 px-4">Asset</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">24h Change</th>
                  <th className="py-3.5 px-4">24h Volume</th>
                  <th className="py-3.5 px-4">Market Cap</th>
                  <th className="py-3.5 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60 font-medium">
                {featuredCoins.map((coin) => (
                  <tr key={coin.id} className="hover:bg-slate-100/60 dark:hover:bg-slate-800/40 transition">
                    <td className="py-4 px-4 text-slate-500 font-mono">#{coin.rank}</td>
                    <td className="py-4 px-4">
                      <NavLink to={`/coin/${coin.id}`} className="flex items-center gap-3">
                        <img src={coin.imageUrl || coin.icon} className="w-8 h-8 rounded-full" />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-slate-100">{coin.name}</p>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-mono">{coin.symbol}</p>
                        </div>
                      </NavLink>
                    </td>
                    <td className="py-4 px-4 font-bold text-slate-900 dark:text-slate-100 font-mono">
                      {formatCurrency(coin.currentPrice ?? coin.price)}
                    </td>
                    <td className="py-4 px-4">
                      <TrendBadge change24h={coin.priceChange24h ?? coin.change24h} />
                    </td>
                    <td className="py-4 px-4 text-slate-700 dark:text-slate-300 font-mono">
                      {formatCompactCurrency(coin.volume24h)}
                    </td>
                    <td className="py-4 px-4 text-slate-700 dark:text-slate-300 font-mono">
                      {formatCompactCurrency(coin.marketCap)}
                    </td>
                    <td className="py-4 px-4 text-right">
                      <NavLink to={`/coin/${coin.id}`}>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </NavLink>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>

      {/* 6. Platform Core Features Grid */}
      <section id="features" className="py-16 bg-slate-100 dark:bg-[#080D18] border-t border-slate-200/80 dark:border-slate-800/80 px-4 md:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">
              Built for Modern Crypto Traders
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Everything you need to monitor markets, test trading strategies, and manage portfolio allocations risk-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Real-Time Market Data</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Track live price changes, 24h trading volume, circulating supply, and historical technical charts across major cryptocurrencies.
              </p>
            </Card>

            <Card className="p-6 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <LineChart className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Risk-Free Paper Trading</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Practice market and limit order execution with $100,000 virtual cash balance before risking real capital.
              </p>
            </Card>

            <Card className="p-6 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
                <PieChart className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Portfolio Analytics</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Visualize asset allocation with interactive donut charts, unrealized PnL tracking, and holdings mark-to-market.
              </p>
            </Card>

            <Card className="p-6 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                <Bell className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Instant Price Alerts</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Configure threshold alerts to receive notifications whenever coin prices cross above or below your target levels.
              </p>
            </Card>

            <Card className="p-6 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
                <Star className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Custom Watchlists</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Bookmark your favorite crypto tokens to create a personalized watchlist with live price movement updates.
              </p>
            </Card>

            <Card className="p-6 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-600 dark:text-teal-400">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">AI Chat Assistant</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Ask our helpful AI Chatbot cryptocurrency concept questions, market terms explanations, or platform guidance anytime.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* 6.5 Testimonials Section */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 inline-block">
            Traders Community
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">Trusted by Crypto Traders Worldwide</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">See how CryptoArena helps users master cryptocurrency markets without risking real capital.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 space-y-4 border-slate-200/80 dark:border-slate-800/80">
            <div className="flex items-center gap-1 text-amber-500 dark:text-amber-400 text-xs">
              ★★★★★
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed italic">
              "CryptoArena's paper trading interface gave me the confidence to test trading strategies with virtual funds before going live. The real-time charts are top-notch."
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150" alt="Elena Rostova" className="w-9 h-9 rounded-full object-cover border border-emerald-500/40" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Elena Rostova</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Quantitative Analyst</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 space-y-4 border-slate-200/80 dark:border-slate-800/80">
            <div className="flex items-center gap-1 text-amber-500 dark:text-amber-400 text-xs">
              ★★★★★
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed italic">
              "The market overview statistics and instant price alerts saved me so much time. I love having an integrated AI assistant that helps explain complex crypto terminology."
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150" alt="Marcus Chen" className="w-9 h-9 rounded-full object-cover border border-emerald-500/40" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Marcus Chen</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Crypto Trader & Educator</p>
              </div>
            </div>
          </Card>

          <Card className="p-6 space-y-4 border-slate-200/80 dark:border-slate-800/80">
            <div className="flex items-center gap-1 text-amber-500 dark:text-amber-400 text-xs">
              ★★★★★
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed italic">
              "The UI is unbelievably sleek and responsive. Being able to browse CoinMarketCap-style live market data without forced sign-in is a breath of fresh air."
            </p>
            <div className="flex items-center gap-3 pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150" alt="Sophia Al-Mansoor" className="w-9 h-9 rounded-full object-cover border border-emerald-500/40" />
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Sophia Al-Mansoor</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">FinTech Product Manager</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* 7. Footer */}
      <footer id="about" className="py-12 border-t border-slate-200/80 dark:border-slate-800/80 px-4 md:px-8 bg-slate-100 dark:bg-[#0B1220]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-blue-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-slate-950 fill-slate-950" />
            </div>
            <span className="font-bold text-slate-900 dark:text-slate-200 text-sm">CryptoArena</span>
          </div>

          <div className="flex items-center gap-6">
            <NavLink to="/market" className="hover:text-slate-900 dark:hover:text-slate-200">
              Market
            </NavLink>
            <NavLink to="/login" className="hover:text-slate-900 dark:hover:text-slate-200">
              Sign In
            </NavLink>
            <NavLink to="/register" className="hover:text-slate-900 dark:hover:text-slate-200">
              Register
            </NavLink>
          </div>

          <p>© {new Date().getFullYear()} CryptoArena Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
