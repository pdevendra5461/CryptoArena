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

## System Architecture

```mermaid
flowchart TD
    U["User / Web Browser"] --> UI["React.js Frontend"]
    UI --> GW["Spring Cloud API Gateway"]

    GW --> CORE["Core Backend Service"]
    GW --> MARKET["Market Service"]
    GW --> AI["AI Assistant Service"]

    GW -.-> DISC["Eureka Discovery Server"]
    CORE -.-> DISC
    MARKET -.-> DISC
    AI -.-> DISC

    CORE --> AUTH["Spring Security + JWT"]
    CORE --> TRADE["Paper Trading & Portfolio"]
    CORE --> ALERT["Watchlist & Price Alerts"]
    CORE --> PAY["Subscription & Payments"]

    CORE --> DB[("MySQL Database")]
    MARKET --> DB

    MARKET --> CG["CoinGecko API"]
    AI --> GEM["Google Gemini API"]
    PAY --> RP["Razorpay API"]

    classDef frontend fill:#0891b2,color:#fff,stroke:#155e75
    classDef gateway fill:#7c3aed,color:#fff,stroke:#5b21b6
    classDef service fill:#15803d,color:#fff,stroke:#166534
    classDef module fill:#1e40af,color:#fff,stroke:#1e3a8a
    classDef external fill:#c2410c,color:#fff,stroke:#9a3412
    classDef database fill:#475569,color:#fff,stroke:#334155

    class U,UI frontend
    class GW,DISC gateway
    class CORE,MARKET,AI service
    class AUTH,TRADE,ALERT,PAY module
    class CG,GEM,RP external
    class DB database
```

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
