import React from 'react';
import { NavLink } from 'react-router-dom';
import { Star, Trash2, ArrowUpRight, TrendingUp } from 'lucide-react';
import { useWatchlist } from '../../contexts/WatchlistContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { TrendBadge } from '../../components/ui/Badge';
import { MiniSparkline } from '../../components/charts/MiniSparkline';
import { formatCurrency, formatCompactCurrency } from '../../utils/formatters';

export const WatchlistPage = () => {
  const { watchlist, toggleWatchlist } = useWatchlist();
  const favoriteCoins = watchlist;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Star className="w-6 h-6 text-amber-500 dark:text-amber-400 fill-amber-500 dark:fill-amber-400" />
          Favorite Coins Watchlist
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Monitor saved cryptocurrency assets, price alerts, and execute paper trades.
        </p>
      </div>

      {favoriteCoins.length === 0 ? (
        <Card className="p-12 text-center space-y-4 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-amber-500 dark:text-amber-400">
            <Star className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Your Watchlist is Empty</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            You haven't bookmarked any cryptocurrencies yet. Explore the market page to add coins to your personal watchlist.
          </p>
          <NavLink to="/market">
            <Button variant="primary" size="md" icon={TrendingUp}>
              Explore Market Assets
            </Button>
          </NavLink>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {favoriteCoins.map((coin) => (
            <Card key={coin.imageUrl} className="p-5 flex flex-col justify-between hover:border-amber-500/40">
              <div>
                <div className="flex items-start justify-between">
                  <NavLink to={`/coin/${coin.imageUrl}`} className="flex items-center gap-3">
                    <img src={coin.imageUrl} alt={coin.coinName} className="w-10 h-10 rounded-full" />
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-1.5">
                        {coin.coinName}
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">#{coin.rank}</span>
                      </h3>
                      <span className="text-xs text-slate-500 dark:text-slate-400 uppercase font-mono">{coin.symbol}</span>
                    </div>
                  </NavLink>

                  <button
                    onClick={() => toggleWatchlist(coin.cryptocurrencyId)}
                    className="p-1.5 text-rose-500 dark:text-rose-400 hover:bg-rose-500/10 rounded-lg transition"
                    title="Remove from Watchlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-4 flex items-baseline justify-between">
                  <span className="text-xl font-extrabold text-slate-900 dark:text-slate-100 font-mono">
                    {formatCurrency(coin.currentPrice)}
                  </span>
                  <TrendBadge change24h={coin.change24h} />
                </div>

                <div className="mt-3">
                  <MiniSparkline data={coin.sparkline} isPositive={coin.change24h >= 0} width={240} />
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                  Cap: {formatCompactCurrency(coin.marketCap)}
                </span>
                <NavLink to={`/coin/${coin.coinId}`}>
                  <Button variant="outline" size="sm" icon={ArrowUpRight}>
                    Trade Now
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
