# PL/SQL Learning Game

An interactive web application for learning PL/SQL through gamification, built with Next.js, Node.js, and PostgreSQL.

## 🎯 Overview

The PL/SQL Learning Game transforms database programming education into an engaging, game-like experience. Users learn PL/SQL concepts through interactive coding challenges, quizzes, and progressive learning paths while competing on leaderboards and earning achievements.

## 🚀 Quick Start

### Prerequisites
- **Docker Desktop** installed and running (for easiest setup)
- OR Node.js 18+ and PostgreSQL 15+ (for local development)

### ⚡ Fastest Way to Run (Docker)

1. **Make sure Docker Desktop is running**

2. **Create environment files:**

   **Windows PowerShell:**
   ```powershell
   # Backend .env
   @"
   NODE_ENV=development
   PORT=5000
   DATABASE_URL=postgresql://plsql_user:plsql_password@postgres:5432/plsql_game
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   JWT_EXPIRES_IN=7d
   CORS_ORIGIN=http://localhost:3000
   "@ | Out-File -FilePath backend\.env -Encoding utf8
   
   # Frontend .env.local
   @"
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   "@ | Out-File -FilePath frontend\.env.local -Encoding utf8
   ```

3. **Start all services:**
   ```powershell
   docker-compose up -d --build
   ```

4. **Initialize database (wait ~30 seconds first):**
   ```powershell
   # Option 1: Using Prisma (recommended)
   docker-compose exec backend npx prisma generate
   docker-compose exec backend npx prisma migrate dev --name init
   
   # Option 2: Using SQL scripts
   docker-compose exec postgres psql -U plsql_user -d plsql_game -f /docker-entrypoint-initdb.d/01-init.sql
   docker-compose exec postgres psql -U plsql_user -d plsql_game -f /docker-entrypoint-initdb.d/02-seed-data.sql
   ```

5. **Open your browser:**
   - **Frontend:** http://localhost:3000
   - **Backend API:** http://localhost:5000/health

**That's it!** 🎉 The application should now be running.

> 📖 **For detailed instructions, see [QUICK_START.md](./QUICK_START.md)**

### Local Development

#### Backend Setup
```bash
cd backend
npm install
# Set up .env file (see above)
npx prisma generate
npx prisma migrate dev
npm run dev
```

#### Frontend Setup
```bash
cd frontend
npm install
# Set up .env.local file (see above)
npm run dev
```

## 📁 Project Structure

```
sql-game/
├── frontend/          # Next.js frontend application
├── backend/           # Node.js/Express backend API
├── database/          # Database initialization scripts
├── docker-compose.yml # Docker orchestration
└── README.md          # This file
```

See [TECHNICAL_SPECIFICATIONS.md](./TECHNICAL_SPECIFICATIONS.md) for detailed architecture and API documentation.

## 🛠️ Tech Stack

- **Frontend**: Next.js 14+, React 18+, TypeScript, Tailwind CSS
- **Backend**: Node.js 18+, Express.js, TypeScript
- **Database**: PostgreSQL 15+
- **Containerization**: Docker, Docker Compose

## 📚 Features

- 🎮 Interactive coding challenges
- 📝 Multiple-choice and code-completion quizzes
- 🏆 Leaderboard system
- 🎯 Achievement system
- 📊 Progress tracking
- 💡 Hint system
- 📖 Tutorial system
- 🎨 Code playground

## 📖 Documentation

For complete technical specifications, API documentation, and architecture details, see [TECHNICAL_SPECIFICATIONS.md](./TECHNICAL_SPECIFICATIONS.md).

## 🤝 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting pull requests.

## 📝 License

[Specify your license here]

## 👥 Authors

[Your team/name]

---

For detailed technical information, refer to [TECHNICAL_SPECIFICATIONS.md](./TECHNICAL_SPECIFICATIONS.md).
