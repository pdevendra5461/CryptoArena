import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ResetPassword } from "../pages/auth/ResetPassword";
// Layouts
import { DashboardLayout } from '../layouts/DashboardLayout';
import { AuthLayout } from '../layouts/AuthLayout';

// Route Guards
import { ProtectedRoute } from './ProtectedRoute';
import { AdminRoute } from './AdminRoute';

// Public Pages
import { LandingPage } from '../pages/landing/LandingPage';
import { MarketPage } from '../pages/market/MarketPage';
import { CoinDetailsPage } from '../pages/coin/CoinDetailsPage';
import { Login } from '../pages/auth/Login';
import { Register } from '../pages/auth/Register';
import { ForgotPassword } from '../pages/auth/ForgotPassword';

import { PricingPage } from '../pages/pricing/PricingPage';
import { PaymentSuccessPage } from '../pages/pricing/PaymentSuccessPage';
import { PaymentFailedPage } from '../pages/pricing/PaymentFailedPage';

// Protected Pages
import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { PortfolioPage } from '../pages/portfolio/PortfolioPage';
import { PaperTradingPage } from '../pages/trading/PaperTradingPage';
import { WatchlistPage } from '../pages/watchlist/WatchlistPage';
import { PriceAlertsPage } from '../pages/alerts/PriceAlertsPage';
import { NotificationsPage } from '../pages/notifications/NotificationsPage';
import { AIAssistantPage } from '../pages/ai/AIAssistantPage';
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage';
import { NotFoundPage } from '../pages/errors/NotFoundPage';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* 1. Public Landing Page */}
      <Route path="/" element={<LandingPage />} />

      {/* 2. Public Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />}
        />

        <Route
          path="/reset-password"
          element={<ResetPassword />}
        />

      </Route>

      {/* 3. Hybrid Routes (Public viewing in Guest mode, Dashboard layout when logged in) */}
      <Route element={<DashboardLayout />}>
        <Route path="/market" element={<MarketPage />} />
        <Route path="/coin/:id" element={<CoinDetailsPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/payment/success" element={<PaymentSuccessPage />} />
        <Route path="/payment/failed" element={<PaymentFailedPage />} />

        {/* Protected User Dashboard Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/portfolio"
          element={
            <ProtectedRoute>
              <PortfolioPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/trading"
          element={
            <ProtectedRoute>
              <PaperTradingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/watchlist"
          element={
            <ProtectedRoute>
              <WatchlistPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/alerts"
          element={
            <ProtectedRoute>
              <PriceAlertsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <NotificationsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ai-assistant"
          element={
            <ProtectedRoute>
              <AIAssistantPage />
            </ProtectedRoute>
          }
        />

        {/* Protected Admin Route */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboardPage />
            </AdminRoute>
          }
        />
      </Route>

      {/* 4. 404 Fallback */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
