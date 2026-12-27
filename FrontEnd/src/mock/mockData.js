/**
 * Mock Dataset & Fallback Data Generator for CryptoArena
 * Provides realistic cryptocurrency market data, historical charts, user portfolio,
 * paper trades, price alerts, notifications, and AI analysis signals.
 */

export const INITIAL_USER = {
  id: 'usr-99201',
  name: 'Alex Vance',
  email: 'alex.vance@cryptoarena.io',
  role: 'ROLE_USER', // or 'ROLE_ADMIN'
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  virtualBalance: 100000.00,
  initialBalance: 100000.00,
  joinedDate: '2024-01-15T08:30:00Z',
};

export const ADMIN_USER = {
  id: 'usr-00001',
  name: 'Sarah Connor',
  email: 'admin@cryptoarena.io',
  role: 'ROLE_ADMIN',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
  virtualBalance: 250000.00,
  initialBalance: 250000.00,
  joinedDate: '2023-11-01T10:00:00Z',
};

export const GLOBAL_MARKET_STATS = {
  totalMarketCap: 2680450000000,
  marketCapChange24h: 3.42,
  volume24h: 94820300000,
  btcDominance: 54.8,
  ethDominance: 16.2,
  fearAndGreedIndex: 72,
  fearAndGreedLabel: 'Greed',
  activeCryptos: 14250,
};

export const MOCK_COINS = [
  {
    id: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    icon: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
    price: 94250.00,
    change24h: 3.85,
    high24h: 95100.00,
    low24h: 91400.00,
    volume24h: 38450100000,
    marketCap: 1850400000000,
    rank: 1,
    category: 'Layer 1',
    ath: 99800.00,
    circulatingSupply: 19780000,
    maxSupply: 21000000,
    sparkline: [91200, 91800, 91400, 92500, 93100, 92800, 94250],
    description: 'Bitcoin is the first decentralized digital currency, enabling peer-to-peer transfers across a cryptographic global network.',
  },
  {
    id: 'ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    icon: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
    price: 3480.50,
    change24h: 5.12,
    high24h: 3520.00,
    low24h: 3310.00,
    volume24h: 21500200000,
    marketCap: 418500000000,
    rank: 2,
    category: 'DeFi',
    ath: 4878.26,
    circulatingSupply: 120280000,
    maxSupply: null,
    sparkline: [3290, 3320, 3310, 3390, 3420, 3450, 3480.5],
    description: 'Ethereum is a decentralized, open-source blockchain with smart contract functionality powering thousands of decentralized applications.',
  },
  {
    id: 'solana',
    symbol: 'SOL',
    name: 'Solana',
    icon: 'https://assets.coingecko.com/coins/images/4128/large/solana.png',
    price: 198.40,
    change24h: -1.45,
    high24h: 204.50,
    low24h: 193.10,
    volume24h: 8900400000,
    marketCap: 92400000000,
    rank: 3,
    category: 'Layer 1',
    ath: 259.96,
    circulatingSupply: 468000000,
    maxSupply: null,
    sparkline: [205, 202, 199, 201, 196, 195, 198.4],
    description: 'Solana is a high-performance blockchain supporting builders around the world to create crypto apps that scale today.',
  },
  {
    id: 'binancecoin',
    symbol: 'BNB',
    name: 'BNB',
    icon: 'https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png',
    price: 645.20,
    change24h: 2.15,
    high24h: 652.00,
    low24h: 630.50,
    volume24h: 1850000000,
    marketCap: 94200000000,
    rank: 4,
    category: 'Layer 1',
    ath: 717.48,
    circulatingSupply: 147500000,
    maxSupply: 200000000,
    sparkline: [628, 631, 635, 639, 642, 641, 645.2],
    description: 'BNB powers the BNB Chain ecosystem, including BNB Smart Chain and BNB Greenfield storage solution.',
  },
  {
    id: 'ripple',
    symbol: 'XRP',
    name: 'XRP',
    icon: 'https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png',
    price: 2.45,
    change24h: 12.80,
    high24h: 2.58,
    low24h: 2.12,
    volume24h: 12400500000,
    marketCap: 139000000000,
    rank: 5,
    category: 'Payment',
    ath: 3.84,
    circulatingSupply: 56800000000,
    maxSupply: 100000000000,
    sparkline: [2.10, 2.15, 2.22, 2.30, 2.28, 2.38, 2.45],
    description: 'XRP is a fast, energy-efficient digital asset native to the XRP Ledger designed for global cross-border payments.',
  },
  {
    id: 'cardano',
    symbol: 'ADA',
    name: 'Cardano',
    icon: 'https://assets.coingecko.com/coins/images/975/large/cardano.png',
    price: 0.88,
    change24h: -3.20,
    high24h: 0.94,
    low24h: 0.85,
    volume24h: 1450000000,
    marketCap: 31200000000,
    rank: 6,
    category: 'Layer 1',
    ath: 3.09,
    circulatingSupply: 35700000000,
    maxSupply: 45000000000,
    sparkline: [0.92, 0.91, 0.89, 0.90, 0.86, 0.87, 0.88],
    description: 'Cardano is a proof-of-stake blockchain platform built on peer-reviewed research and evidence-based development.',
  },
  {
    id: 'dogecoin',
    symbol: 'DOGE',
    name: 'Dogecoin',
    icon: 'https://assets.coingecko.com/coins/images/5/large/dogecoin.png',
    price: 0.38,
    change24h: 6.75,
    high24h: 0.41,
    low24h: 0.35,
    volume24h: 6800300000,
    marketCap: 55800000000,
    rank: 7,
    category: 'Meme',
    ath: 0.73,
    circulatingSupply: 146800000000,
    maxSupply: null,
    sparkline: [0.34, 0.35, 0.36, 0.35, 0.37, 0.36, 0.38],
    description: 'Dogecoin is an open-source peer-to-peer cryptocurrency featuring a Shiba Inu dog logo based on a popular internet meme.',
  },
  {
    id: 'render',
    symbol: 'RENDER',
    name: 'Render Network',
    icon: 'https://assets.coingecko.com/coins/images/11636/large/rndr.png',
    price: 8.95,
    change24h: 14.50,
    high24h: 9.20,
    low24h: 7.80,
    volume24h: 1120000000,
    marketCap: 4680000000,
    rank: 8,
    category: 'AI Coins',
    ath: 13.53,
    circulatingSupply: 518000000,
    maxSupply: 536000000,
    sparkline: [7.6, 7.8, 8.1, 8.3, 8.5, 8.7, 8.95],
    description: 'Render Network is the leading provider of decentralized GPU based rendering solutions, revolutionizing the AI and digital creation process.',
  },
  {
    id: 'chainlink',
    symbol: 'LINK',
    name: 'Chainlink',
    icon: 'https://assets.coingecko.com/coins/images/877/large/chainlink-new-logo.png',
    price: 18.60,
    change24h: 4.30,
    high24h: 19.10,
    low24h: 17.80,
    volume24h: 980000000,
    marketCap: 11200000000,
    rank: 9,
    category: 'DeFi',
    ath: 52.70,
    circulatingSupply: 608000000,
    maxSupply: 1000000000,
    sparkline: [17.5, 17.8, 18.0, 18.2, 18.1, 18.4, 18.6],
    description: 'Chainlink is the industry-standard Web3 services platform connecting real-world data and off-chain computation to blockchains.',
  },
  {
    id: 'fetch-ai',
    symbol: 'FET',
    name: 'Artificial Superintelligence',
    icon: 'https://assets.coingecko.com/coins/images/5681/large/Fetch.jpg',
    price: 1.65,
    change24h: 8.90,
    high24h: 1.72,
    low24h: 1.48,
    volume24h: 840000000,
    marketCap: 4200000000,
    rank: 10,
    category: 'AI Coins',
    ath: 3.45,
    circulatingSupply: 2520000000,
    maxSupply: 2710000000,
    sparkline: [1.45, 1.49, 1.52, 1.55, 1.58, 1.61, 1.65],
    description: 'ASI Alliance (Fetch.ai) connects AI services and autonomous economic agents into a decentralized global artificial intelligence network.',
  }
];

// Timeframe chart generator helper
export const generateChartData = (coinPrice = 94250, points = 24) => {
  const data = [];
  let basePrice = coinPrice * 0.95;
  const now = new Date();
  
  for (let i = points; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 3600 * 1000);
    const fluctuation = (Math.random() - 0.48) * (coinPrice * 0.015);
    basePrice = Math.max(basePrice + fluctuation, coinPrice * 0.85);
    
    data.push({
      time: timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: timestamp.toLocaleDateString([], { month: 'short', day: 'numeric' }),
      price: Number(basePrice.toFixed(2)),
      volume: Math.floor(Math.random() * 50000000) + 10000000,
      ma7: Number((basePrice * (1 + (Math.random() - 0.5) * 0.01)).toFixed(2)),
    });
  }
  return data;
};

// Initial User Portfolio Holdings
export const INITIAL_HOLDINGS = [
  {
    id: 'hold-1',
    coinId: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    icon: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
    amount: 0.65,
    avgBuyPrice: 88500.00,
    currentPrice: 94250.00,
    totalValue: 61262.50,
    pnl: 3737.50,
    pnlPercent: 6.50,
  },
  {
    id: 'hold-2',
    coinId: 'ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    icon: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
    amount: 5.20,
    avgBuyPrice: 3150.00,
    currentPrice: 3480.50,
    totalValue: 18098.60,
    pnl: 1718.60,
    pnlPercent: 10.49,
  },
  {
    id: 'hold-3',
    coinId: 'solana',
    symbol: 'SOL',
    name: 'Solana',
    icon: 'https://assets.coingecko.com/coins/images/4128/large/solana.png',
    amount: 45.00,
    avgBuyPrice: 175.00,
    currentPrice: 198.40,
    totalValue: 8928.00,
    pnl: 1053.00,
    pnlPercent: 13.37,
  },
  {
    id: 'hold-4',
    coinId: 'render',
    symbol: 'RENDER',
    name: 'Render Network',
    icon: 'https://assets.coingecko.com/coins/images/11636/large/rndr.png',
    amount: 400.00,
    avgBuyPrice: 7.20,
    currentPrice: 8.95,
    totalValue: 3580.00,
    pnl: 700.00,
    pnlPercent: 24.31,
  }
];

// Initial Paper Trade Order History
export const INITIAL_TRADES = [
  {
    id: 'trd-101',
    symbol: 'BTC',
    name: 'Bitcoin',
    type: 'BUY',
    orderType: 'MARKET',
    amount: 0.25,
    price: 91400.00,
    total: 22850.00,
    timestamp: '2026-08-01T14:20:00Z',
    status: 'COMPLETED',
  },
  {
    id: 'trd-102',
    symbol: 'ETH',
    name: 'Ethereum',
    type: 'BUY',
    orderType: 'LIMIT',
    amount: 2.50,
    price: 3310.00,
    total: 8275.00,
    timestamp: '2026-07-31T09:15:00Z',
    status: 'COMPLETED',
  },
  {
    id: 'trd-103',
    symbol: 'SOL',
    name: 'Solana',
    type: 'SELL',
    orderType: 'MARKET',
    amount: 15.00,
    price: 202.50,
    total: 3037.50,
    timestamp: '2026-07-30T18:45:00Z',
    status: 'COMPLETED',
  },
];

// Initial Price Alerts
export const INITIAL_ALERTS = [
  {
    id: 'alt-1',
    coinId: 'bitcoin',
    symbol: 'BTC',
    name: 'Bitcoin',
    targetPrice: 98000.00,
    condition: 'ABOVE',
    status: 'ACTIVE',
    createdAt: '2026-08-01T10:00:00Z',
    channel: 'In-App + Email',
  },
  {
    id: 'alt-2',
    coinId: 'ethereum',
    symbol: 'ETH',
    name: 'Ethereum',
    targetPrice: 3200.00,
    condition: 'BELOW',
    status: 'ACTIVE',
    createdAt: '2026-07-28T16:30:00Z',
    channel: 'In-App',
  },
  {
    id: 'alt-3',
    coinId: 'solana',
    symbol: 'SOL',
    name: 'Solana',
    targetPrice: 220.00,
    condition: 'ABOVE',
    status: 'TRIGGERED',
    createdAt: '2026-07-25T11:15:00Z',
    channel: 'In-App + Push',
  }
];

// Initial Notifications
export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: '🚀 AI Alert: Bullish Divergence on BTC',
    message: 'CryptoArena AI model detected strong accumulation pattern on 4H chart for Bitcoin above $94,000.',
    category: 'AI Signals',
    timestamp: '2026-08-02T10:15:00Z',
    read: false,
  },
  {
    id: 'notif-2',
    title: '⚡ Paper Trade Executed',
    message: 'Bought 0.25 BTC at $91,400.00. Virtual balance updated.',
    category: 'Trades',
    timestamp: '2026-08-01T14:20:00Z',
    read: true,
  },
  {
    id: 'notif-3',
    title: '🔔 Price Alert Triggered',
    message: 'Solana (SOL) crossed above target price of $200.00.',
    category: 'Alerts',
    timestamp: '2026-07-29T21:05:00Z',
    read: true,
  },
  {
    id: 'notif-4',
    title: '🛡️ Security & System Maintenance',
    message: 'CryptoArena Market Service upgrade complete. Low-latency pricing feed enabled.',
    category: 'System',
    timestamp: '2026-07-27T08:00:00Z',
    read: true,
  }
];

// AI Assistant Initial Prompts & Insights
export const AI_SUGGESTED_PROMPTS = [
  "Analyze Bitcoin short-term technical resistance levels",
  "Evaluate top AI coins with high volume & fundamentals",
  "Construct a low-risk $50,000 crypto paper trading portfolio",
  "Explain Ethereum Dencun upgrade impact on Layer 2 fees",
  "What is current Fear & Greed index indicating for market?",
];

export const MOCK_AI_INSIGHTS = {
  summary: "CryptoArena AI Copilot detects a strong bullish continuation structure across major Layer 1 assets, led by Bitcoin holding firm above $94k and Render leading AI sector momentum.",
  sentiment: "BULLISH",
  score: 78,
  topRecommendations: [
    { symbol: 'BTC', action: 'ACCUMULATE', confidence: '89%', reason: 'Strong institutional ETF inflow & low exchange supply' },
    { symbol: 'ETH', action: 'BUY', confidence: '84%', reason: 'DeFi TVL expansion & staking yield stability' },
    { symbol: 'RENDER', action: 'STRONG BUY', confidence: '92%', reason: 'AI GPU demand surge & high 24h trading volume' },
  ],
};

// Admin Dashboard Mock Stats & Users
export const ADMIN_STATS = {
  totalUsers: 14850,
  activeUsers24h: 3420,
  totalTransactions: 98450,
  totalVolumeUSD: 1420500000,
  activeAlerts: 4120,
  apiServerHealth: 'OPERATIONAL',
  marketServiceHealth: 'OPERATIONAL',
  aiServiceHealth: 'OPERATIONAL',
  eurekaServerHealth: 'OPERATIONAL',
};

export const ADMIN_USERS_LIST = [
  { id: 'usr-1', name: 'Alex Vance', email: 'alex.vance@cryptoarena.io', role: 'ROLE_USER', status: 'ACTIVE', tradesCount: 42, registeredAt: '2024-01-15' },
  { id: 'usr-2', name: 'Sarah Connor', email: 'admin@cryptoarena.io', role: 'ROLE_ADMIN', status: 'ACTIVE', tradesCount: 158, registeredAt: '2023-11-01' },
  { id: 'usr-3', name: 'Marcus Brody', email: 'marcus@gmail.com', role: 'ROLE_USER', status: 'ACTIVE', tradesCount: 19, registeredAt: '2024-02-10' },
  { id: 'usr-4', name: 'Elena Rostova', email: 'elena@web3labs.com', role: 'ROLE_USER', status: 'SUSPENDED', tradesCount: 4, registeredAt: '2024-03-22' },
  { id: 'usr-5', name: 'David Miller', email: 'dmiller@techcorp.io', role: 'ROLE_USER', status: 'ACTIVE', tradesCount: 88, registeredAt: '2024-04-05' },
];
