# AI Ideation SaaS - Day 1 MVP

This is a production-ready foundation for an AI-powered startup ideation platform.

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18+
- NeonDB Account
- OpenRouter API Key

### 2. Installation
```bash
npm install
```

### 3. Environment Setup
Copy `.env.local.example` to `.env.local` and fill in your credentials:
```bash
cp .env.local.example .env.local
```

Required variables:
- `OPENROUTER_API_KEY`: Get from [OpenRouter](https://openrouter.ai/)
- `DATABASE_URL`: Get from [Neon Console](https://console.neon.tech/)
- `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`

### 4. Database Setup
Run the SQL in `src/db/schema.sql` in your Neon SQL Editor to initialize the tables.

### 5. Run Development Server
```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

## 🛠 Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS (Linear-style UI)
- **Database**: NeonDB (PostgreSQL)
- **Auth**: NextAuth.js
- **AI**: OpenRouter API (Llama 3.1)
- **Language**: TypeScript

## 📁 Project Structure
- `src/app`: Routes and API endpoints
- `src/components`: Reusable UI components
- `src/lib`: Utility functions and wrappers (DB, AI, Auth)
- `src/db`: Database schema and migration scripts
- `src/types`: TypeScript interfaces
