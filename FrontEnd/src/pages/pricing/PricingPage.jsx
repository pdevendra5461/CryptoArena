import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Check, Zap, Crown, ShieldCheck, Sparkles, ArrowRight, HelpCircle, CreditCard, Lock, } from 'lucide-react';
import { subscriptionApi } from '../../api/subscription';
import { useAuth } from '../../contexts/AuthContext';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';

export const PricingPage = () => {

  const { isAuthenticated, user, isPremium, upgradeToPremium } = useAuth();

  const navigate = useNavigate();

  const [loadingPlan, setLoadingPlan] = useState(null);

  const { data: plans = [], isLoading } = useQuery({
    queryKey: ["subscriptionPlans"],
    queryFn: subscriptionApi.getPlans,
  });
  const handleCheckout = async (plan) => {
    if (plan.planPrice === 0) return;

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setLoadingPlan(plan.planId);

    try {
      // Create Razorpay Order
      const order = await subscriptionApi.createRazorpayOrder(plan.planId);

      if (window.Razorpay) {

        const options = {
          key: order.key,
          amount: order.amount,
          currency: order.currency,
          name: "CryptoArena",
          description: plan.planName,
          order_id: order.orderId,

          handler: async (response) => {
            await subscriptionApi.verifyPayment({
              paymentId: order.paymentId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });

            upgradeToPremium();

            navigate("/payment/success", {
              state: {
                planName: plan.planName,
                amount: plan.planPrice,
              },
            });
          },

          prefill: {
            name: user?.userName,
            email: user?.email,
          },

          theme: {
            color: "#10b981",
          },
        };

        const rzp = new window.Razorpay(options);

        rzp.on("payment.failed", () => {
          navigate("/payment/failed");
        });

        rzp.open();

      } else {
        // Demo fallback
        setTimeout(async () => {
          await subscriptionApi.verifyPayment({
            paymentId: order.paymentId,
            razorpayOrderId: order.orderId,
            razorpayPaymentId: `pay_mock_${Date.now()}`,
            razorpaySignature: "mock_signature",
          });

          upgradeToPremium();

          setLoadingPlan(null);

          navigate("/payment/success", {
            state: {
              planName: plan.name,
              amount: plan.price,
            },
          });
        }, 1200);
      }

    } catch (err) {
      console.error("Checkout error:", err);
      navigate("/payment/failed");
    } finally {
      setLoadingPlan(null);
    }
  };

  const featureComparison = [
    { name: 'Live Market Data', free: true, premium: true },
    { name: 'Paper Trading Cash', free: '$100,000 Virtual', premium: '$100,000 Virtual' },
    { name: 'Portfolio Tracking', free: 'Basic', premium: 'Advanced Analytics' },
    { name: 'Price Alerts', free: 'Up to 3 Alerts', premium: 'Unlimited Alerts' },
    { name: 'AI Chat Assistant', free: '10 queries / day', premium: 'Unlimited Queries' },
    { name: 'Exclusive Premium Pro Badge', free: false, premium: true },
    { name: 'Advanced Live Dashboard Widgets', free: false, premium: true },
    { name: 'Priority Customer Support', free: false, premium: true },
  ];


  const premiumPlan = plans.find(
    (plan) => plan.planName === "Premium Pro"
  );
  // console.log("Plans:", plans);
  // console.log("Premium Plan:", premiumPlan);

  return (
    <div className="space-y-12 py-4">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-extrabold tracking-wide uppercase">
          <Crown className="w-4 h-4" /> CryptoArena Premium Membership
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          Supercharge Your Crypto Trading Experience
        </h1>

        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xl mx-auto">
          Choose a plan that fits your trading goals. Enjoy risk-free paper trading with $100,000 virtual balance on all tiers.
        </p>

        {isPremium && (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 max-w-md mx-auto flex items-center justify-between text-left shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
                <Crown className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100">Active Premium Subscription</p>
                <p className="text-[11px] text-amber-600 dark:text-amber-400 font-medium">You have unlocked all Premium Features</p>
              </div>
            </div>
            <span className="text-[10px] font-extrabold px-2.5 py-1 rounded bg-amber-500 text-slate-950 uppercase font-mono">
              ACTIVE
            </span>
          </div>
        )}
      </div>

      {/* Plan Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* FREE PLAN */}
        <Card className="p-8 flex flex-col justify-between relative border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition">
          <div className="space-y-6">
            <div>
              <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Basic Tier</span>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">Free Plan</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Ideal for beginner traders exploring cryptocurrency markets.</p>
            </div>

            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-slate-100 font-mono">₹0</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">/ Forever Free</span>
            </div>

            <ul className="space-y-3 text-xs text-slate-700 dark:text-slate-300">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                Real-Time Market Tracking Across All Coins
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                $100,000 Virtual Paper Cash Balance
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                Basic Portfolio Tracking
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                Up to 3 Active Price Alerts
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                Standard AI Chat Assistant (10 queries/day)
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-200/60 dark:border-slate-800/60">
            {isPremium ? (
              <Button variant="outline" size="lg" className="w-full" disabled>
                Included in Free Tier
              </Button>
            ) : (
              <Button variant="outline" size="lg" className="w-full" disabled>
                Current Active Plan
              </Button>
            )}
          </div>
        </Card>

        {/* PREMIUM PLAN */}
        <Card className="p-8 flex flex-col justify-between relative border-amber-500/40 bg-gradient-to-b from-amber-500/10 via-white to-slate-50 dark:from-[#161F33] dark:to-[#111827] shadow-glow-gold">
          <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider shadow-lg flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Most Popular
          </div>

          <div className="space-y-6">
            <div>
              <span className="text-xs font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-wider">Pro Tier</span>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1 flex items-center gap-2">
                Premium Pro <Crown className="w-5 h-5 text-amber-500 dark:text-amber-400" />
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">For active traders seeking unlimited AI chat, custom alerts, & pro widgets.</p>
            </div>

            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-slate-100 font-mono">₹999</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">/ month (Razorpay Secure)</span>
            </div>

            <ul className="space-y-3 text-xs text-slate-800 dark:text-slate-200">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
                <span className="font-bold">Unlimited AI Chat Assistant</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
                <span className="font-bold">Unlimited Price Alerts</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
                Advanced Dashboard Feeds & Real-Time Widgets
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
                Exclusive Premium Pro Badge on Profile
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
                Priority Feature Updates & Support
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-200/60 dark:border-slate-800/60">
            {isPremium ? (
              <Button variant="primary" size="lg" className="w-full bg-emerald-500 hover:bg-emerald-600" disabled>
                Subscription Active ✓
              </Button>
            ) : (
              <Button
                variant="primary"
                size="lg"
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-extrabold shadow-glow-gold"
                isLoading={loadingPlan === premiumPlan?.planId}
                onClick={() => handleCheckout(premiumPlan)}
                disabled={!premiumPlan}
                icon={CreditCard}
              >
                Upgrade to Premium via Razorpay
              </Button>
            )}
          </div>
        </Card>
      </div>

      {/* Feature Comparison Table */}
      <section className="max-w-4xl mx-auto space-y-6">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 text-center">Feature Comparison Matrix</h2>
        <Card className="p-0 overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 dark:bg-[#0B1220] border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 uppercase text-[10px] font-semibold">
              <tr>
                <th className="py-4 px-6">Feature</th>
                <th className="py-4 px-6 text-center">Free Plan</th>
                <th className="py-4 px-6 text-center text-amber-600 dark:text-amber-400">Premium Pro</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60 font-medium">
              {featureComparison.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-100/60 dark:hover:bg-slate-800/30">
                  <td className="py-3.5 px-6 font-bold text-slate-800 dark:text-slate-200">{row.name}</td>
                  <td className="py-3.5 px-6 text-center text-slate-600 dark:text-slate-400">
                    {typeof row.free === 'boolean' ? (
                      row.free ? (
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mx-auto" />
                      ) : (
                        <span className="text-slate-400 dark:text-slate-600">—</span>
                      )
                    ) : (
                      row.free
                    )}
                  </td>
                  <td className="py-3.5 px-6 text-center font-bold text-amber-600 dark:text-amber-400">
                    {typeof row.premium === 'boolean' ? (
                      row.premium ? (
                        <Check className="w-4 h-4 text-amber-500 dark:text-amber-400 mx-auto" />
                      ) : (
                        <span className="text-slate-400 dark:text-slate-600">—</span>
                      )
                    ) : (
                      row.premium
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto space-y-6 pt-4">
        <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 text-center flex items-center justify-center gap-2">
          <HelpCircle className="w-5 h-5 text-emerald-500 dark:text-emerald-400" /> Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          <Card className="p-5 space-y-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">Is real money involved in Paper Trading?</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              No. Paper trading on CryptoArena uses simulated virtual funds ($100,000 cash balance) so you can test strategies completely risk-free.
            </p>
          </Card>

          <Card className="p-5 space-y-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">Which payment gateways are supported?</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              We process all subscriptions securely via Razorpay, supporting UPI, Credit Cards, Debit Cards, and Net Banking.
            </p>
          </Card>

          <Card className="p-5 space-y-2">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">Can I use the platform without paying?</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Yes! Free users enjoy real-time market tracking, paper trading, portfolio management, standard price alerts, and daily AI chatbot assistance.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
};
