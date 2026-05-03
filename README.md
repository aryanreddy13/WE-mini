# FinTrack

Personal finance tracker — React frontend + Express/MongoDB Atlas backend.

## Project Structure

```
FinTrack/
├── frontend/          ← React + Vite app
│   ├── src/
│   │   ├── pages/          (Login, Signup, Dashboard, Expenses, Budgets, Goals, Settings)
│   │   ├── components/     (Sidebar, LineChart, Modal)
│   │   ├── services/
│   │   │   └── api.js      (fetch wrapper — all API calls go here)
│   │   └── data/
│   │       └── mockData.js (translations, categories)
│   ├── public/
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── backend/           ← Express + Mongoose REST API
    ├── models/        (User, Transaction, Budget, Goal)
    ├── routes/        (authRoutes, transactionRoutes, budgetRoutes, goalRoutes)
    ├── middleware/    (auth.js — JWT guard)
    ├── db.js          (MongoDB Atlas connection)
    ├── index.js       (Express entry point)
    └── package.json
```

## Getting Started

### 1. Configure the Backend

Edit `backend/.env` and paste your **MongoDB Atlas** connection string:

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/fintrack?retryWrites=true&w=majority
JWT_SECRET=fintrack_super_secret_key_2026
```

### 2. Start the Backend

```bash
cd backend
npm run dev
```

Expected output:
```
🚀 Server running on http://localhost:5000
✅ MongoDB Atlas connected: cluster0.xxxxx.mongodb.net
```

### 3. Start the Frontend

Open a **second terminal**:

```bash
cd frontend
npm run dev
```

Open: **http://localhost:5173**

> The Vite dev server proxies all `/api/*` requests to `http://localhost:5000` automatically.

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | ❌ | Register new user |
| POST | `/api/auth/login` | ❌ | Login + get JWT |
| PUT | `/api/auth/profile` | ✅ | Update income/currency/language |
| GET | `/api/transactions` | ✅ | Get all transactions |
| POST | `/api/transactions` | ✅ | Add transaction |
| DELETE | `/api/transactions/:id` | ✅ | Delete transaction |
| GET | `/api/budgets` | ✅ | Get all budgets |
| POST | `/api/budgets` | ✅ | Add budget |
| PUT | `/api/budgets/:id` | ✅ | Update budget |
| DELETE | `/api/budgets/:id` | ✅ | Delete budget |
| GET | `/api/goals` | ✅ | Get all goals |
| POST | `/api/goals` | ✅ | Add goal |
| PUT | `/api/goals/:id` | ✅ | Update goal |
| DELETE | `/api/goals/:id` | ✅ | Delete goal |
| GET | `/api/health` | ❌ | Health check |
