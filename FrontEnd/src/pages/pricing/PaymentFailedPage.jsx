import React from 'react';
import { NavLink } from 'react-router-dom';
import { XCircle, RefreshCw, ArrowLeft, ShieldAlert } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export const PaymentFailedPage = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <Card className="max-w-lg w-full p-8 text-center space-y-6 border-rose-500/40 bg-gradient-to-b from-white to-slate-50 dark:from-[#111827] dark:to-[#1F1218]">
        <div className="w-16 h-16 rounded-full bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/40 flex items-center justify-center mx-auto shadow-lg">
          <XCircle className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-extrabold text-rose-600 dark:text-rose-400 uppercase tracking-widest px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 inline-block">
            Payment Unsuccessful
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">Checkout Could Not Complete</h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
            The transaction was cancelled or declined by your bank/UPI gateway. No charges were deducted from your account.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-100 dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 text-left text-xs space-y-2 text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-semibold">
            <ShieldAlert className="w-4 h-4" /> Possible Causes:
          </div>
          <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-600 dark:text-slate-400">
            <li>Session timeout or payment window closed manually</li>
            <li>Insufficient account balance or bank server offline</li>
            <li>Incorrect UPI PIN or card authentication code</li>
          </ul>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <NavLink to="/pricing" className="flex-1">
            <Button variant="primary" size="lg" className="w-full bg-rose-600 hover:bg-rose-700 text-white" icon={RefreshCw}>
              Retry Payment
            </Button>
          </NavLink>
          <NavLink to="/market" className="flex-1">
            <Button variant="outline" size="lg" className="w-full" icon={ArrowLeft}>
              Back to Market
            </Button>
          </NavLink>
        </div>
      </Card>
    </div>
  );
};
