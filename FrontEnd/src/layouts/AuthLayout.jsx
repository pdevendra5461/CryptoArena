import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Zap, TrendingUp } from 'lucide-react';

import { marketApi } from '../api/market';
import { GLOBAL_MARKET_STATS } from '../mock/mockData';

import { TrendBadge } from '../components/ui/Badge';
import { MiniSparkline } from '../components/charts/MiniSparkline';

import { formatCurrency } from '../utils/formatters';

export const AuthLayout = () => {

  const { data: coins = [] } = useQuery({
    queryKey: ['auth-live-coins'],
    queryFn: () => marketApi.getCoins(),
    refetchInterval: 10000,
    staleTime: 5000,
  });

  const topLiveCoins = coins.slice(0, 3);

  // Temporary sparkline until CoinGecko Chart API integration
  const generateSparkline = (price) => {

    const data = [];
    let current = price;

    for (let i = 0; i < 12; i++) {
      current += (Math.random() - 0.5) * current * 0.005;
      data.push(current);
    }

    return data;
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#0B1220] text-slate-900 dark:text-slate-100">

      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-slate-100 via-slate-50 to-white dark:from-[#0B1220] dark:via-[#0F172A] dark:to-[#111827] p-10 flex-col justify-between overflow-hidden border-r border-slate-200 dark:border-slate-800">

        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 z-10">

          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-blue-600 flex items-center justify-center shadow-glow-emerald">
            <Zap className="w-6 h-6 text-slate-950 fill-slate-950" />
          </div>

          <div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
              Crypto
              <span className="text-emerald-500 dark:text-emerald-400">
                Arena
              </span>
            </span>

            <span className="block text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase">
              Market & Paper Trading Platform
            </span>

          </div>

        </Link>

        {/* Live Coins */}
        <div className="z-10 space-y-5 my-auto max-w-lg w-full">

          <div className="flex items-center justify-between">

            <h3 className="text-sm font-extrabold flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              Live Cryptocurrency Ticker
            </h3>

            <span className="text-[10px] text-emerald-500 font-bold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
              REAL-TIME FEED
            </span>

          </div>

          <div className="space-y-3">

            {topLiveCoins.map((coin) => (

              <div
                key={coin.id}
                className="p-4 rounded-2xl bg-white/80 dark:bg-[#111827]/80 border border-slate-200 dark:border-slate-800 backdrop-blur-md flex items-center justify-between shadow-sm"
              >

                <div className="flex items-center gap-3">

                  <img
                    src={coin.icon}
                    alt={coin.name}
                    className="w-8 h-8 rounded-full"
                  />

                  <div>

                    <p className="text-xs font-bold flex items-center gap-2">

                      {coin.name}

                      <span className="text-[10px] text-slate-500 font-mono">
                        #{coin.rank}
                      </span>

                    </p>

                    <p className="text-[10px] uppercase text-slate-500 font-mono">
                      {coin.symbol}
                    </p>

                  </div>

                </div>

                <div className="hidden sm:block">

                  <MiniSparkline
                    data={generateSparkline(coin.price)}
                    isPositive={coin.change24h >= 0}
                    width={90}
                  />

                </div>

                <div className="text-right">

                  <p className="text-xs font-extrabold font-mono">
                    {formatCurrency(coin.price)}
                  </p>

                  <TrendBadge change24h={coin.change24h} />

                </div>

              </div>

            ))}

          </div>

          {/* Fear & Greed */}

          <div className="p-4 rounded-2xl bg-white/80 dark:bg-[#111827]/80 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs shadow-sm">

            <div>

              <span className="text-[11px] uppercase font-semibold text-slate-500">
                Fear & Greed Score
              </span>

              <div className="flex items-center gap-2 mt-1">

                <span className="text-base font-extrabold text-amber-500 font-mono">
                  {GLOBAL_MARKET_STATS.fearAndGreedIndex}/100
                </span>

                <span className="text-xs font-bold text-amber-500">
                  ({GLOBAL_MARKET_STATS.fearAndGreedLabel})
                </span>

              </div>

            </div>

            <Zap className="w-5 h-5 text-amber-500" />

          </div>

        </div>

        <p className="text-xs text-slate-500 z-10">
          © {new Date().getFullYear()} CryptoArena Platform. All rights reserved.
        </p>

      </div>

      {/* Right Panel */}

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">

        <div className="w-full max-w-md">
          <Outlet />
        </div>

      </div>

    </div>
  );
};