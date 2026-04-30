# AffiliateHub — Affiliate Marketing Platform

A production-ready, full-stack affiliate marketing website with a modern responsive UI, scalable backend architecture, and Python-powered analytics and recommendation system.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite, Tailwind CSS, Recharts, React Router |
| **Backend** | Node.js, Express, Mongoose, JWT Authentication |
| **Analytics** | Python, FastAPI, scikit-learn, pandas |
| **Database** | MongoDB |
| **DevOps** | Docker, Docker Compose |

## Features

- **User Authentication** — JWT-based signup/login with role-based access (user, affiliate, admin)
- **Product Catalog** — Category filtering, text search, sorting, pagination
- **Product Pages** — Images, descriptions, affiliate links, ratings & reviews
- **Admin Dashboard** — Manage products/users, view analytics with interactive charts (Recharts)
- **Affiliate Tracking** — Unique referral links, click tracking, conversion tracking
- **Python Analytics** — Performance dashboards, category breakdowns, top products
- **Recommendation Engine** — Rule-based product recommendations (category, price, tags, popularity)
- **Blog Section** — SEO-optimized blog with related products
- **SEO Optimization** — Meta tags, clean URLs (slugs), semantic HTML
- **Security** — Helmet, rate limiting, input validation, bcrypt password hashing

## Project Structure

```
affiliate-marketing-platform/
├── backend/                    # Node.js + Express API
│   ├── src/
│   │   ├── config/            # Database configuration
│   │   ├── controllers/       # Route handlers
│   │   ├── middleware/        # Auth, validation, error handling
│   │   ├── models/            # Mongoose schemas
│   │   ├── routes/            # API routes
│   │   ├── seeds/             # Sample data seeder
│   │   ├── utils/             # Helper utilities
│   │   └── server.js          # Express app entry point
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
├── frontend/                   # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── context/           # React context (Auth)
│   │   ├── pages/             # Page components
│   │   ├── services/          # API client (axios)
│   │   ├── App.jsx            # Main app with routing
│   │   └── main.jsx           # Entry point
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
├── python-service/             # FastAPI analytics service
│   ├── app/
│   │   ├── routers/           # API endpoints
│   │   ├── services/          # Business logic
│   │   ├── models/            # Pydantic schemas
│   │   └── config.py          # Configuration
│   ├── main.py                # FastAPI entry point
│   ├── .env.example
│   ├── Dockerfile
│   └── requirements.txt
├── docs/                       # Documentation
│   └── API.md                 # API reference
├── docker-compose.yml
└── README.md
```

## Quick Start

### Prerequisites

- Node.js 20+ and npm
- Python 3.10+
- MongoDB (local or Docker)
- Docker & Docker Compose (optional)

### Option 1: Docker Compose (Recommended)

```bash
# Clone the repo
git clone <repo-url> && cd affiliate-marketing-platform

# Start all services
docker compose up -d

# Seed sample data
docker compose exec backend node src/seeds/seed.js

# Open the app
open http://localhost:3000
```

### Option 2: Manual Setup

#### 1. Start MongoDB

```bash
# Using Docker
docker run -d -p 27017:27017 --name affiliate-mongo mongo:7

# Or use a local MongoDB installation
```

#### 2. Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run seed   # Load sample data
npm run dev    # Starts on http://localhost:5000
```

#### 3. Python Analytics Service

```bash
cd python-service
cp .env.example .env
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py   # Starts on http://localhost:8000
```

#### 4. Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev   # Starts on http://localhost:3000
```

## Demo Accounts

After running the seeder, these accounts are available:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@example.com | admin123 |
| Affiliate | affiliate@example.com | affiliate123 |
| User | user@example.com | user1234 |

## Database Schema

### User
| Field | Type | Description |
|-------|------|-------------|
| name | String | User's full name |
| email | String | Unique email address |
| password | String | Bcrypt-hashed password |
| role | Enum | user, affiliate, admin |
| affiliateCode | String | Unique code for affiliates |
| totalEarnings | Number | Accumulated commission earnings |

### Product
| Field | Type | Description |
|-------|------|-------------|
| name | String | Product name |
| slug | String | URL-friendly slug |
| description | String | Full description |
| price | Number | Current price |
| comparePrice | Number | Original price (for discounts) |
| category | Enum | Product category |
| images | [String] | Image URLs |
| affiliateUrl | String | External affiliate link |
| merchant | String | Merchant/seller name |
| commissionRate | Number | Affiliate commission % |
| reviews | [Review] | Embedded reviews |
| clicks | Number | Total click count |
| conversions | Number | Total conversions |

### Click (Affiliate Tracking)
| Field | Type | Description |
|-------|------|-------------|
| product | ObjectId | Referenced product |
| affiliateCode | String | Affiliate's referral code |
| converted | Boolean | Whether click converted |
| conversionValue | Number | Purchase amount |
| commission | Number | Earned commission |

### BlogPost
| Field | Type | Description |
|-------|------|-------------|
| title | String | Post title |
| slug | String | URL-friendly slug |
| content | String | Post content |
| author | ObjectId | Author reference |
| category | String | Post category |
| relatedProducts | [ObjectId] | Associated products |

## Environment Variables

See `.env.example` files in each service directory for all available configuration options.

## Security Features

- **Helmet** — HTTP security headers
- **Rate Limiting** — 100 requests per 15 minutes per IP
- **Input Validation** — express-validator on all inputs
- **Password Hashing** — bcrypt with 12 rounds
- **JWT Authentication** — Secure token-based auth
- **CORS** — Configured for frontend origin only
- **XSS Protection** — Input sanitization and output encoding

## License

MIT
