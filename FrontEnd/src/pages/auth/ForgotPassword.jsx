import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import { authApi } from '../../api/auth';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import toast from "react-hot-toast";
export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await authApi.forgotPassword(email);

      toast.success("Password reset link sent successfully!");

      setSubmitted(true);

    } catch (err) {

      toast.error(
        err.message ||
        err.error ||
        "Unable to send reset link."
      );

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">Reset Password</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Enter your registered email address to receive password recovery instructions
        </p>
      </div>

      {submitted ? (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 space-y-3">
          <p className="text-sm font-bold">Check your inbox!</p>
          <p className="text-xs text-slate-700 dark:text-slate-300">
            We have sent password recovery instructions to <strong>{email}</strong>.
          </p>
          <NavLink to="/login" className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline">
            <ArrowLeft className="w-4 h-4" /> Return to Login
          </NavLink>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            icon={Mail}
            placeholder="alex@cryptoarena.io"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={loading} icon={Send}>
            Send Reset Instructions
          </Button>

          <div className="text-center pt-2">
            <NavLink to="/login" className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 font-medium">
              <ArrowLeft className="w-4 h-4" /> Back to Sign In
            </NavLink>
          </div>
        </form>
      )}
    </div>
  );
};
