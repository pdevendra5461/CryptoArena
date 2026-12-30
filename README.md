# CryptoArena

CryptoArena is a full-stack cryptocurrency monitoring and paper trading platform developed using a microservices architecture. It allows users to explore cryptocurrency markets, manage virtual portfolios and simulate trading without risking real money.

## Features

- User registration and login
- JWT authentication and role-based authorization
- Real-time cryptocurrency market data using CoinGecko API
- Cryptocurrency watchlist management
- Paper trading with virtual funds
- Portfolio management and transaction history
- Price alert management
- In-app and email notification functionality
- AI chatbot integration using Google Gemini
- Premium subscription and Razorpay integration
- Admin dashboard
- Responsive user interface

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS, Axios, Recharts |
| Backend | Java 21, Spring Boot |
| Microservices | Spring Cloud, Eureka, API Gateway |
| Database | MySQL, Spring Data JPA, Hibernate |
| Security | Spring Security, JWT |
| External APIs | CoinGecko, Google Gemini, Razorpay |
| API Documentation | Swagger |
| Build Tools | Maven, npm |
| Version Control | Git, GitHub |

## System Architecture

![CryptoArena System Architecture](architecture.png)

## Application Screenshots

### Registration
![Registration](screenshots/register.png)

### Login
![Login](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Cryptocurrency Market
![Market](screenshots/market.png)

### Coin Details
![Coin Details](screenshots/coin-details.png)

### Paper Trading
![Paper Trading](screenshots/trading.png)

### Portfolio Analytics
![Portfolio](screenshots/portfolio.png)

### Watchlist
![Watchlist](screenshots/watchlist.png)

### Price Alerts
![Price Alerts](screenshots/alerts.png)

### Eureka Service Discovery
![Eureka](screenshots/eureka-dashboard.png)


## Project Structure

```text
CryptoArena/
├── CryptoArena-AI/
├── CryptoArena-API-Gateway/
├── CryptoArena-Discovery/
├── CryptoArena-Market/
├── spring_boot_backend_template/
├── FrontEnd/
└── wireframe/
```

## Getting Started

### Prerequisites

- Java 21
- Node.js and npm
- MySQL
- Maven
- Spring Tool Suite or IntelliJ IDEA
- Required external API credentials

### Clone the Repository

```bash
git clone https://github.com/pdevendra5461/CryptoArena.git
cd CryptoArena
```

### Backend Setup

Configure the database connection, JWT secret, admin password and required API credentials.

Start the services in the following order:

1. Eureka Discovery Server
2. Market Service
3. AI Service
4. Core Backend Service
5. API Gateway

### Frontend Setup

```bash
cd FrontEnd
npm install
npm run dev
```

Open the application at:

http://localhost:3000

## Security

Sensitive configuration files, passwords and API keys are excluded from the repository. Local configuration is required before running the application.

## Project Status

This project was developed as an academic full-stack application during the C-DAC PGCP-AC program.

Core trading, authentication, watchlist and portfolio workflows have been tested locally. AI connectivity, notification delivery and payment workflows require further testing. Some dashboard statistics currently use mock data.

## Disclaimer

CryptoArena is designed for educational purposes and simulated cryptocurrency trading. It does not execute real cryptocurrency trades.
