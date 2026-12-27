/**
 * Utility functions for formatting numbers, currency, dates, and percentages
 */

// Format numbers as INR currency
export const formatCurrency = (value, decimals = 2) => {
  if (value === undefined || value === null || isNaN(value)) return "₹0.00";

  const numericValue = Number(value);

  // For very small crypto prices
  if (numericValue > 0 && numericValue < 0.01) {
    return "₹" + numericValue.toFixed(6);
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(numericValue);
};

// Format large currency values (₹12.5Cr, ₹3.2L, etc.)
export const formatCompactCurrency = (value) => {
  if (value === undefined || value === null || isNaN(value)) return "₹0";

  const numericValue = Number(value);

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(numericValue);
};

// Format raw numbers
export const formatNumber = (value, decimals = 2) => {
  if (value === undefined || value === null || isNaN(value)) return "0";

  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number(value));
};

// Format percentage
export const formatPercent = (value, decimals = 2) => {
  if (value === undefined || value === null || isNaN(value)) return "0.00%";

  const num = Number(value);

  const prefix = num > 0 ? "+" : "";

  return `${prefix}${num.toFixed(decimals)}%`;
};

// Format date
export const formatDate = (dateString, options = {}) => {
  if (!dateString) return "";

  const date = new Date(dateString);

  const defaultOptions = {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    ...options,
  };

  return new Intl.DateTimeFormat("en-IN", defaultOptions).format(date);
};

// Format relative time
export const formatRelativeTime = (dateString) => {
  if (!dateString) return "";

  const now = new Date();
  const past = new Date(dateString);

  const diffInSeconds = Math.floor((now - past) / 1000);

  if (diffInSeconds < 60) return "Just now";
  if (diffInSeconds < 3600)
    return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400)
    return `${Math.floor(diffInSeconds / 3600)}h ago`;

  return `${Math.floor(diffInSeconds / 86400)}d ago`;
};

// Truncate wallet address
export const truncateAddress = (
  address,
  startChars = 6,
  endChars = 4
) => {
  if (!address) return "";

  if (address.length <= startChars + endChars)
    return address;

  return `${address.substring(
    0,
    startChars
  )}...${address.substring(address.length - endChars)}`;
};