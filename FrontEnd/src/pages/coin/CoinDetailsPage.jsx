import React, { useState } from 'react';
import { useParams, NavLink, useNavigate } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Star,
  Bell,
  LineChart,
  Bot,
  ArrowLeft,
  LogIn,
} from 'lucide-react';
import { marketApi } from '../../api/market';
import { useAuth } from '../../contexts/AuthContext';
import { useWatchlist } from '../../contexts/WatchlistContext';
import { tradingApi } from '../../api/trading';
import { useNotifications } from '../../contexts/NotificationContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, TrendBadge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { PriceAreaChart } from '../../components/charts/PriceAreaChart';
import { CardSkeleton } from '../../components/ui/Skeleton';
import { formatCurrency, formatCompactCurrency } from '../../utils/formatters';

export const CoinDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { isBookmarked, toggleWatchlist } = useWatchlist();
  const queryClient = useQueryClient();
  const { showToast } = useNotifications();

  const [timeframe, setTimeframe] = useState('24h');
  const [tradeType, setTradeType] = useState('BUY');
  const [tradeAmount, setTradeAmount] = useState('1');
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
  const [alertTargetPrice, setAlertTargetPrice] = useState('');

  const { data: coin, isLoading } = useQuery({
    queryKey: ['coin', id],
    queryFn: () => marketApi.getCoinById(id),
  });

  const {
    data: chartData = [],
    isLoading: chartLoading,
    isFetching,
    isError,
  } = useQuery({
    queryKey: ['chart', coin?.coinGeckoId, timeframe],
    queryFn: () => marketApi.getCoinChart(coin.coinGeckoId, timeframe),

    enabled: !!coin,

    staleTime: 1000 * 60 * 5,      // 5 minutes
    gcTime: 1000 * 60 * 10,        // keep in cache for 10 minutes
    refetchOnWindowFocus: false,
    retry: 1,
  });

  if (isLoading || !coin) {
    return <CardSkeleton />;
  }

  const handleExecuteTrade = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
		await tradingApi.executeOrder({
		  coin,
		  type: tradeType,
		  amount: tradeAmount,
		});

		await queryClient.invalidateQueries({
		  queryKey: ['portfolio'],
		});

		await queryClient.invalidateQueries({
		  queryKey: ['holdings'],
		});

		await queryClient.invalidateQueries({
		  queryKey: ['transactions'],
		});
      showToast(`Successfully executed ${tradeType} order for ${tradeAmount} ${coin.symbol}!`, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleCreateAlert = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    showToast(`Price Alert created for ${coin.symbol} at ${formatCurrency(alertTargetPrice)}!`, 'success');
    setIsAlertModalOpen(false);
  };

  const handleWatchlistToggle = () => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      toggleWatchlist(coin.id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <NavLink to="/market" className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 font-semibold">
        <ArrowLeft className="w-4 h-4" /> Back to Market
      </NavLink>

      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img src={coin.icon} alt={coin.name} className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-700" />
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">{coin.name}</h1>
              <span className="text-sm font-mono text-slate-600 dark:text-slate-400 uppercase font-bold">{coin.symbol}</span>
              <Badge variant="primary">Rank #{coin.rank}</Badge>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{coin.category} Protocol</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleWatchlistToggle}
            className="flex items-center gap-1.5 px-3 py-2 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold hover:border-slate-300 dark:hover:border-slate-700"
          >
            <Star className={`w-4 h-4 ${isBookmarked(coin.id) && isAuthenticated ? 'fill-amber-400 text-amber-400' : 'text-slate-400'}`} />
            <span>{isBookmarked(coin.id) && isAuthenticated ? 'Saved' : 'Watchlist'}</span>
          </button>

          <Button
            variant="outline"
            size="sm"
            icon={Bell}
            onClick={() => {
              if (!isAuthenticated) navigate('/login');
              else { setAlertTargetPrice(coin.price); setIsAlertModalOpen(true); }
            }}
          >
            Set Price Alert
          </Button>
        </div>
      </div>

      {/* Price & Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold uppercase">Current Price</span>
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 font-mono">
              {formatCurrency(coin.price)}
            </span>
            <TrendBadge change24h={coin.change24h} />
          </div>
        </Card>

        <Card className="p-4">
          <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold uppercase">24h High / Low</span>
          <div className="mt-1 space-y-1 font-mono text-xs font-bold">
            <p className="text-emerald-600 dark:text-emerald-400">High: {formatCurrency(coin.high24h)}</p>
            <p className="text-rose-600 dark:text-rose-400">Low: {formatCurrency(coin.low24h)}</p>
          </div>
        </Card>

        <Card className="p-4">
          <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold uppercase">24h Volume</span>
          <p className="text-xl font-extrabold text-slate-900 dark:text-slate-100 font-mono mt-1">
            {formatCompactCurrency(coin.volume24h)}
          </p>
        </Card>

        <Card className="p-4">
          <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold uppercase">Market Capitalization</span>
          <p className="text-xl font-extrabold text-slate-900 dark:text-slate-100 font-mono mt-1">
            {formatCompactCurrency(coin.marketCap)}
          </p>
        </Card>
      </div>

      {/* Chart & Order Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <LineChart className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                Price Action ({timeframe.toUpperCase()})
              </h3>
              <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#0B1220] p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold">
                {['1h', '24h', '7d', '30d', '1y'].map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`px-2.5 py-1 rounded-lg uppercase transition ${timeframe === tf ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              {
                isError ? (
                  <div className="h-[320px] flex items-center justify-center text-red-500 font-medium">
                    Unable to load chart data.
                  </div>
                ) : chartLoading ? (
                  <div className="h-[320px] flex items-center justify-center text-slate-500">
                    Loading chart...
                  </div>
                ) : (
                  <>
                    {isFetching && (
                      <div className="text-xs text-slate-500 mb-2 text-right">
                        Updating chart...
                      </div>
                    )}

                    <PriceAreaChart
                      data={chartData}
                      color={coin.change24h >= 0 ? "#10B981" : "#EF4444"}
                      height={320}
                    />
                  </>
                )
              }
            </div>
          </div>
        </Card>

        {/* Paper Trade / Sign In Callout Panel */}
        <Card className="p-5 flex flex-col justify-between">
          {isAuthenticated ? (
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Paper Trade {coin.symbol}</h3>
                <Badge variant="gold">VIRTUAL ORDER</Badge>
              </div>

              <div className="flex items-center gap-2 mt-4 p-1 bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 rounded-xl">
                <button
                  type="button"
                  onClick={() => setTradeType('BUY')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${tradeType === 'BUY' ? 'bg-emerald-500 text-slate-950 shadow-glow-emerald' : 'text-slate-600 dark:text-slate-400'
                    }`}
                >
                  Buy {coin.symbol}
                </button>
                <button
                  type="button"
                  onClick={() => setTradeType('SELL')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${tradeType === 'SELL' ? 'bg-rose-500 text-white' : 'text-slate-600 dark:text-slate-400'
                    }`}
                >
                  Sell {coin.symbol}
                </button>
              </div>

              <form onSubmit={handleExecuteTrade} className="space-y-4 mt-4">
                <Input
                  label="Amount"
                  type="number"
                  step="any"
                  min="0.0001"
                  value={tradeAmount}
                  onChange={(e) => setTradeAmount(e.target.value)}
                  required
                />

                <div className="p-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Execution Price:</span>
                    <span className="text-slate-900 dark:text-slate-100">{formatCurrency(coin.price)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-slate-900 dark:text-slate-100 border-t border-slate-200/80 dark:border-slate-800/80 pt-1.5">
                    <span>Est. Total:</span>
                    <span className="text-emerald-600 dark:text-emerald-400">
                      {formatCurrency(Number(tradeAmount || 0) * coin.price)}
                    </span>
                  </div>
                </div>

                <Button
                  type="submit"
                  variant={tradeType === 'BUY' ? 'primary' : 'danger'}
                  size="lg"
                  className="w-full"
                >
                  Confirm Paper {tradeType} Order
                </Button>
              </form>
            </div>
          ) : (
            <div className="space-y-6 text-center py-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto">
                <LogIn className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Sign In to Practice Trading</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  Claim your $100,000 virtual balance to paper trade {coin.name} and track your portfolio performance.
                </p>
              </div>
              <NavLink to="/login">
                <Button variant="primary" size="lg" className="w-full" icon={LogIn}>
                  Sign In to Trade {coin.symbol}
                </Button>
              </NavLink>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
              <Bot className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
              AI Chatbot Explanation
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              Have questions about {coin.name} market metrics or technical indicators? Ask our AI Chat Assistant!
            </p>
          </div>
        </Card>
      </div>

      {/* Set Price Alert Modal */}
      <Modal isOpen={isAlertModalOpen} onClose={() => setIsAlertModalOpen(false)} title={`Create Price Alert for ${coin.name}`}>
        <form onSubmit={handleCreateAlert} className="space-y-4">
          <Input
            label="Target Price ($ USD)"
            type="number"
            value={alertTargetPrice}
            onChange={(e) => setAlertTargetPrice(e.target.value)}
            required
          />
          <Button type="submit" variant="primary" size="lg" className="w-full">
            Save Price Alert
          </Button>
        </form>
      </Modal>
    </div>
  );
};
