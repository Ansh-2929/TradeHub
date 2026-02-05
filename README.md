# TradeHub Trading Platform Clone

A full-stack web application that replicates the core functionality of TradeHub, India's largest stock brokerage platform. This project demonstrates a modern trading dashboard with portfolio management, order placement, and real-time stock tracking capabilities.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Frontend Applications](#frontend-applications)
- [Development Notes](#development-notes)
- [Future Enhancements](#future-enhancements)

## 🎯 Project Overview

This project is a comprehensive trading platform clone built with a three-tier architecture:

1. **Frontend (Landing Pages)**: Marketing website with information about the platform
2. **Dashboard (Trading Interface)**: Interactive trading dashboard for portfolio management
3. **Backend (API Server)**: RESTful API server with MongoDB database

The application allows users to:
- View and manage their stock holdings
- Track positions and orders
- Monitor watchlists with real-time price updates
- Place buy/sell orders
- View portfolio analytics and charts
- Access account information and funds

## 🏗️ Architecture

The project follows a **three-tier architecture**:

```
┌─────────────────┐
│   Frontend      │  Landing pages (Marketing site)
│   (Port 3000)   │
└─────────────────┘

┌─────────────────┐
│   Dashboard     │  Trading interface (User dashboard)
│   (Port 3001)   │
└─────────────────┘
        │
        │ HTTP Requests
        ▼
┌─────────────────┐
│   Backend API   │  Express.js server
│   (Port 3002)   │
└─────────────────┘
        │
        │ MongoDB Connection
        ▼
┌─────────────────┐
│   MongoDB       │  Database
│   (Cloud/Local) │
└─────────────────┘
```

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Passport.js** - Authentication middleware (configured but not fully implemented)
- **CORS** - Cross-origin resource sharing
- **Body-parser** - Request body parsing
- **dotenv** - Environment variable management
- **Nodemon** - Development server with auto-reload

### Frontend (Landing Pages)
- **React 18.2.0** - UI library
- **React Router DOM** - Client-side routing
- **React Scripts** - Build tooling

### Dashboard
- **React 18.2.0** - UI library
- **React Router DOM** - Client-side routing
- **Material-UI (MUI)** - Component library
- **Chart.js** - Data visualization
- **React-Chartjs-2** - React wrapper for Chart.js
- **Axios** - HTTP client for API calls
- **Emotion** - CSS-in-JS styling (used by MUI)

## 📁 Project Structure

```
TradeHub-main/
│
├── backend/                    # Backend API server
│   ├── index.js               # Main server file
│   ├── package.json           # Backend dependencies
│   ├── model/                 # Mongoose models
│   │   ├── HoldingsModel.js
│   │   ├── PositionsModel.js
│   │   └── OrdersModel.js
│   └── schemas/               # MongoDB schemas
│       ├── HoldingsSchema.js
│       ├── PositionsSchema.js
│       └── OrdersSchema.js
│
├── frontend/                   # Landing pages application
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── index.js           # Entry point
│   │   ├── landing_page/
│   │   │   ├── home/          # Home page components
│   │   │   ├── about/         # About page components
│   │   │   ├── products/      # Products page components
│   │   │   ├── pricing/       # Pricing page components
│   │   │   ├── support/       # Support page components
│   │   │   ├── signup/        # Signup page
│   │   │   ├── Navbar.js      # Navigation component
│   │   │   ├── Footer.js      # Footer component
│   │   │   └── NotFound.js    # 404 page
│   │   └── index.css
│   └── package.json
│
├── dashboard/                  # Trading dashboard application
│   ├── public/
│   │   ├── index.html
│   │   └── logo.png
│   ├── src/
│   │   ├── index.js           # Entry point
│   │   ├── components/
│   │   │   ├── Dashboard.js   # Main dashboard container
│   │   │   ├── Home.js        # Home wrapper component
│   │   │   ├── TopBar.js      # Top navigation bar
│   │   │   ├── Menu.js        # Side menu navigation
│   │   │   ├── Summary.js     # Portfolio summary
│   │   │   ├── Holdings.js    # Holdings management
│   │   │   ├── Positions.js   # Positions tracking
│   │   │   ├── Orders.js      # Orders management
│   │   │   ├── WatchList.js   # Stock watchlist
│   │   │   ├── Funds.js       # Funds management
│   │   │   ├── Apps.js        # Apps section
│   │   │   ├── BuyActionWindow.js  # Buy order modal
│   │   │   ├── VerticalGraph.js    # Chart component
│   │   │   ├── DoughnoutChart.js   # Doughnut chart
│   │   │   └── GeneralContext.js   # React context for state
│   │   ├── data/
│   │   │   └── data.js        # Mock data
│   │   └── index.css
│   └── package.json
│
└── README.md                   # This file
```

## ✨ Features

### Landing Pages (Frontend)
- **Home Page**: Hero section, awards, statistics, pricing overview, and educational content
- **About Page**: Company information and team details
- **Products Page**: Platform features and product offerings
- **Pricing Page**: Brokerage plans and pricing details
- **Support Page**: Customer support and ticket creation
- **Signup Page**: User registration interface
- **Responsive Navigation**: Navbar and footer across all pages

### Trading Dashboard
- **Portfolio Summary**: Overview of equity, margins, and holdings
- **Holdings Management**: 
  - View all stock holdings with quantity, average cost, LTP (Last Traded Price)
  - Calculate current value and P&L (Profit & Loss)
  - Display net change and day change percentages
  - Visual charts for holdings data
- **Positions Tracking**: Monitor open positions with product type, quantity, and P&L
- **Orders Management**: View and manage trading orders
- **Watchlist**: 
  - Track favorite stocks with real-time price updates
  - Search functionality for stocks
  - Quick actions (Buy, Sell, Analytics, More)
  - Visual representation with doughnut charts
- **Funds Management**: View available funds and margins
- **Interactive Charts**: 
  - Vertical bar charts for holdings
  - Doughnut charts for watchlist distribution
- **Buy/Sell Interface**: Modal window for placing orders

### Backend API
- **RESTful API** endpoints for:
  - Fetching all holdings
  - Fetching all positions
  - Creating new orders
- **MongoDB Integration**: Persistent data storage
- **CORS Enabled**: Cross-origin requests support
- **Authentication Ready**: Passport.js configured (not fully implemented)

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **MongoDB** - Either:
  - MongoDB Atlas account (cloud) - [Sign up](https://www.mongodb.com/cloud/atlas)
  - MongoDB Community Edition (local) - [Download](https://www.mongodb.com/try/download/community)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd TradeHub-main
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### 4. Install Dashboard Dependencies

```bash
cd ../dashboard
npm install
```

### 5. Environment Variables Setup

Create a `.env` file in the `backend` directory:

```bash
cd ../backend
touch .env
```

Add the following environment variables to `.env`:

```env
PORT=3002
MONGO_URL=mongodb://localhost:27017/tradehub
# OR for MongoDB Atlas:
# MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/tradehub?retryWrites=true&w=majority
```

**Note**: Replace the MongoDB connection string with your actual MongoDB URI.

## 🔧 Running the Application

You need to run all three applications simultaneously. Open three separate terminal windows/tabs.

### Terminal 1: Backend Server

```bash
cd backend
npm start
```

The backend server will start on `http://localhost:3002`

### Terminal 2: Frontend (Landing Pages)

```bash
cd frontend
npm start
```

The frontend will start on `http://localhost:3000`

### Terminal 3: Dashboard

```bash
cd dashboard
npm start
```

The dashboard will start on `http://localhost:3001` (or the next available port)

## 📡 API Endpoints

### Base URL: `http://localhost:3002`

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| GET | `/allHoldings` | Get all holdings | - | Array of holdings objects |
| GET | `/allPositions` | Get all positions | - | Array of positions objects |
| POST | `/newOrder` | Create a new order | `{ name, qty, price, mode }` | Success message |

### Example API Calls

**Get All Holdings:**
```bash
curl http://localhost:3002/allHoldings
```

**Get All Positions:**
```bash
curl http://localhost:3002/allPositions
```

**Create New Order:**
```bash
curl -X POST http://localhost:3002/newOrder \
  -H "Content-Type: application/json" \
  -d '{
    "name": "INFY",
    "qty": 10,
    "price": 1555.45,
    "mode": "BUY"
  }'
```

## 🗄️ Database Schema

### Holdings Schema
```javascript
{
  name: String,      // Stock symbol (e.g., "INFY", "TCS")
  qty: Number,       // Quantity of shares
  avg: Number,       // Average purchase price
  price: Number,     // Last traded price (LTP)
  net: String,       // Net change percentage (e.g., "+5.20%")
  day: String        // Day change percentage (e.g., "-1.60%")
}
```

### Positions Schema
```javascript
{
  product: String,   // Product type (e.g., "CNC", "MIS")
  name: String,      // Stock symbol
  qty: Number,       // Quantity
  avg: Number,       // Average price
  price: Number,     // Last traded price
  net: String,       // Net change percentage
  day: String,       // Day change percentage
  isLoss: Boolean    // Whether position is at a loss
}
```

### Orders Schema
```javascript
{
  name: String,      // Stock symbol
  qty: Number,       // Order quantity
  price: Number,     // Order price
  mode: String       // Order mode (e.g., "BUY", "SELL")
}
```

## 🎨 Frontend Applications

### Landing Pages (Frontend)
- **Purpose**: Marketing and informational website
- **Routes**:
  - `/` - Home page
  - `/about` - About page
  - `/product` - Products page
  - `/pricing` - Pricing page
  - `/support` - Support page
  - `/signup` - Signup page
  - `*` - 404 Not Found page

### Trading Dashboard
- **Purpose**: Main trading interface for users
- **Routes**:
  - `/` - Summary/Home
  - `/orders` - Orders page
  - `/holdings` - Holdings page
  - `/positions` - Positions page
  - `/funds` - Funds page
  - `/apps` - Apps page

## 📝 Development Notes

### Data Flow
1. Dashboard makes API calls to backend using Axios
2. Backend processes requests and queries MongoDB
3. Data is returned as JSON
4. Dashboard components update UI with received data

### State Management
- **React Context API**: Used in `GeneralContext.js` for managing global state (e.g., buy window visibility)
- **Local State**: Components use `useState` hooks for local state management
- **Data Fetching**: `useEffect` hooks handle API calls on component mount

### Styling
- **CSS Modules**: Custom CSS files for component styling
- **Material-UI**: Pre-built components and icons from MUI library
- **Inline Styles**: Some components use inline styles

### Mock Data
- The dashboard includes mock data in `src/data/data.js` for development
- Some components (like Positions) still use mock data instead of API calls

## 🔮 Future Enhancements

### Recommended Improvements

1. **Authentication & Authorization**
   - Implement full Passport.js authentication
   - User registration and login
   - Session management
   - Protected routes

2. **Real-time Data**
   - WebSocket integration for live price updates
   - Real-time order status updates
   - Live market data feed

3. **Additional Features**
   - Order history and filtering
   - Advanced charting (candlestick charts, technical indicators)
   - Portfolio analytics and insights
   - Risk management tools
   - Alerts and notifications

4. **Backend Improvements**
   - Input validation and sanitization
   - Error handling middleware
   - API rate limiting
   - Logging and monitoring
   - Unit and integration tests

5. **Frontend Improvements**
   - Responsive design optimization
   - Loading states and error handling
   - Form validation
   - Accessibility improvements
   - Performance optimization

6. **Database Enhancements**
   - User model and authentication
   - Transaction history
   - Portfolio snapshots
   - Indexes for better query performance

7. **DevOps**
   - Docker containerization
   - CI/CD pipeline
   - Environment-specific configurations
   - Production deployment guides

## 📄 License

This project appears to be an educational project. Please check with the repository owner for specific licensing information.

## 🤝 Contributing

This appears to be a learning/educational project. If you're contributing:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For issues and questions, please refer to the support page in the frontend application or create an issue in the repository.

---

**Note**: This is a clone/educational project and is not affiliated with TradeHub. It's intended for learning purposes to understand full-stack development with React and Node.js.
