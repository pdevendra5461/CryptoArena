import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  PieChart as PieChartIcon,
  Wallet,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  PlusCircle,
  RefreshCw,
} from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { portfolioApi } from '../../api/portfolio';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge, TrendBadge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { Input } from '../../components/ui/Input';
import { AllocationDonutChart } from '../../components/charts/AllocationDonutChart';
import { formatCurrency } from '../../utils/formatters';

export const PortfolioPage = () => {
  const {
    data: portfolio,
    isLoading: portfolioLoading,
  } = useQuery({
    queryKey: ['portfolio'],
    queryFn: portfolioApi.getPortfolio,
  });

  const {
    data: holdings = [],
    isLoading: holdingsLoading,
  } = useQuery({
    queryKey: ['portfolio-holdings'],
    queryFn: portfolioApi.getHoldings,
  });
  const [isTopUpModalOpen, setIsTopUpModalOpen] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState('50000');

  const totalNetWorth =
    Number(portfolio?.virtualBalance || 0) +
    Number(portfolio?.currentValue || 0);

  const totalPnL =
    Number(portfolio?.profitLoss || 0);

  const totalPnLPercent =
    Number(portfolio?.totalReturnPercentage || 0);

  const totalHoldingsValue =
    Number(portfolio?.currentValue || 0);

  const handleTopUpSubmit = (e) => {
    e.preventDefault();
    topUpBalance(Number(topUpAmount));
    setIsTopUpModalOpen(false);
  };

  if (portfolioLoading || holdingsLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        Loading Portfolio...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <PieChartIcon className="w-6 h-6 text-emerald-500 dark:text-emerald-400" />
            Portfolio Analytics
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Track asset allocation, profit/loss breakdown, and virtual balance mark-to-market.
          </p>
        </div>

        <Button
          variant="primary"
          disabled
        >
          Add Virtual Cash
        </Button>
      </div>

      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Total Portfolio Net Worth</span>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 font-mono mt-1">
            {formatCurrency(totalNetWorth)}
          </p>
        </Card>

        <Card className="p-5">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Invested Assets Value</span>
          <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono mt-1">
            {formatCurrency(totalHoldingsValue)}
          </p>
        </Card>

        <Card className="p-5">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Total Profit / Loss</span>
          <div className="flex items-baseline gap-2 mt-1">
            <span
              className={`text-2xl font-extrabold font-mono ${totalPnL >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                }`}
            >
              {totalPnL >= 0 ? '+' : ''}
              {formatCurrency(totalPnL)}
            </span>
            <TrendBadge change24h={totalPnLPercent} />
          </div>
        </Card>

        <Card className="p-5">
          <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Virtual Cash Available</span>
          <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 font-mono mt-1">
            {formatCurrency(portfolio?.virtualBalance || 0)}
          </p>
        </Card>
      </div>

      {/* Allocation Donut Chart & Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 p-5">
          <CardHeader>
            <CardTitle icon={PieChartIcon}>Asset Allocation</CardTitle>
          </CardHeader>
          {holdings.length === 0 ? (
            <div className="text-center py-12 text-xs text-slate-500">No assets owned.</div>
          ) : (
            <AllocationDonutChart
              holdings={holdings.map(h => ({
                name: h.coinName,
                totalValue: Number(h.currentValue)
              }))}
            />
          )}
        </Card>

        {/* Holdings Table */}
        <Card className="lg:col-span-2 p-5">
          <CardHeader>
            <CardTitle icon={Wallet}>Current Holdings ({holdings.length})</CardTitle>
            <NavLink to="/trading">
              <Button variant="outline" size="sm">
                Open Trading Terminal
              </Button>
            </NavLink>
          </CardHeader>

          {holdings.length === 0 ? (
            <div className="text-center py-12 text-xs text-slate-500">
              Your paper trading portfolio is currently empty.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-[#0B1220] border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 uppercase text-[10px] font-semibold">
                  <tr>
                    <th className="py-3 px-3">Asset</th>
                    <th className="py-3 px-3">Amount</th>
                    <th className="py-3 px-3">Avg Buy Price</th>
                    <th className="py-3 px-3">Current Price</th>
                    <th className="py-3 px-3">Total Value</th>
                    <th className="py-3 px-3">Unrealized PnL</th>
                    <th className="py-3 px-3 text-right">Trade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60 font-medium">
                  {holdings.map((h) => (
                    <tr key={h.id} className="hover:bg-slate-100/60 dark:hover:bg-slate-800/40 transition">
                      <td className="py-3.5 px-3">
                        <NavLink to={`/coin/${h.coinId}`} className="flex items-center gap-2.5">
                          <img
                            src={h.imageUrl}
                            alt={h.coinName}
                            className="w-7 h-7 rounded-full"
                          />
                          <div>
                            <p className="font-bold text-slate-900 dark:text-slate-100">{h.coinName}</p>
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">{h.symbol}</p>
                          </div>
                        </NavLink>
                      </td>
                      <td className="py-3.5 px-3 font-bold font-mono text-slate-800 dark:text-slate-200">{h.quantity}</td>
                      <td className="py-3.5 px-3 font-mono text-slate-700 dark:text-slate-300">{formatCurrency(h.averageBuyPrice)}</td>
                      <td className="py-3.5 px-3 font-mono text-slate-900 dark:text-slate-100">{formatCurrency(h.currentPrice)}</td>
                      <td className="py-3.5 px-3 font-bold font-mono text-slate-900 dark:text-slate-100">{formatCurrency(h.currentValue)}</td>
                      <td className="py-3.5 px-3">
                        <span className={`font-bold font-mono ${h.profitLoss >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                          {h.profitLoss >= 0 ? '+' : ''}{formatCurrency(h.profitLoss)} ({h.returnPercentage.toFixed(2)}%)
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-right">
                        <NavLink to={`/coin/${h.coinId}`}>
                          <Button variant="outline" size="sm">Trade</Button>
                        </NavLink>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      {/* Top Up Modal */}
      <Modal isOpen={isTopUpModalOpen} onClose={() => setIsTopUpModalOpen(false)} title="Top Up Virtual Paper Cash">
        <form onSubmit={handleTopUpSubmit} className="space-y-4">
          <Input
            label="Amount to Add ($ USD)"
            type="number"
            value={topUpAmount}
            onChange={(e) => setTopUpAmount(e.target.value)}
            required
          />
          <div className="flex gap-2">
            {[10000, 50000, 100000].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setTopUpAmount(amt.toString())}
                className="flex-1 py-1.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-emerald-500"
              >
                +${amt.toLocaleString()}
              </button>
            ))}
          </div>
          <Button type="submit" variant="primary" size="lg" className="w-full">
            Confirm Deposit
          </Button>
        </form>
      </Modal>
    </div>
  );
};
