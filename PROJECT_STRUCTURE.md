# Project Structure Overview

This document provides a quick reference for the project folder structure.

## Root Directory

```
sql-game/
├── frontend/              # Next.js frontend application
├── backend/               # Node.js/Express backend API
├── database/              # Database initialization scripts
├── docker-compose.yml     # Docker orchestration configuration
├── .gitignore            # Git ignore rules
├── README.md             # Project overview and quick start
├── TECHNICAL_SPECIFICATIONS.md  # Complete technical documentation
└── PROJECT_STRUCTURE.md  # This file
```

## Frontend Structure

```
frontend/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── (auth)/       # Authentication routes
│   │   ├── (dashboard)/  # Protected dashboard routes
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Home page
│   ├── components/       # React components
│   │   ├── ui/          # Reusable UI components
│   │   ├── game/        # Game-specific components
│   │   ├── layout/      # Layout components
│   │   └── leaderboard/ # Leaderboard components
│   ├── lib/             # Utility libraries
│   │   ├── api/         # API client functions
│   │   └── utils/       # Helper functions
│   ├── hooks/           # Custom React hooks
│   ├── context/         # React Context providers
│   ├── types/           # TypeScript type definitions
│   └── styles/          # Global styles
├── public/              # Static assets
├── .env.local           # Environment variables (not in git)
├── .env.local.example   # Example environment file
├── Dockerfile           # Frontend Docker configuration
├── next.config.js       # Next.js configuration
├── package.json         # Dependencies and scripts
└── tsconfig.json        # TypeScript configuration
```

## Backend Structure

```
backend/
├── src/
│   ├── controllers/     # Request handlers
│   ├── services/        # Business logic
│   ├── models/          # Database models
│   ├── routes/          # API route definitions
│   ├── middleware/      # Express middleware
│   ├── utils/           # Utility functions
│   ├── types/           # TypeScript types
│   ├── config/          # Configuration files
│   └── app.ts           # Express app entry point
├── prisma/              # Prisma ORM (if used)
│   ├── schema.prisma    # Database schema
│   └── migrations/      # Database migrations
├── tests/               # Test files
│   ├── unit/            # Unit tests
│   └── integration/     # Integration tests
├── .env                 # Environment variables (not in git)
├── .env.example         # Example environment file
├── Dockerfile           # Backend Docker configuration
├── package.json         # Dependencies and scripts
└── tsconfig.json        # TypeScript configuration
```

## Database Structure

```
database/
├── init/                # Initialization scripts
│   ├── 01-init.sql      # Schema creation
│   └── 02-seed-data.sql # Initial data seeding
└── migrations/          # SQL migrations (if not using ORM)
```

## Key Files

### Configuration Files
- `docker-compose.yml`: Orchestrates all services (frontend, backend, database)
- `frontend/Dockerfile`: Frontend container configuration
- `backend/Dockerfile`: Backend container configuration
- `.gitignore`: Files and directories to exclude from version control

### Documentation
- `README.md`: Quick start guide and overview
- `TECHNICAL_SPECIFICATIONS.md`: Complete technical documentation
- `PROJECT_STRUCTURE.md`: This file

### Environment Files
- `backend/.env.example`: Backend environment variable template
- `frontend/.env.local.example`: Frontend environment variable template

## Development Workflow

1. **Setup**: Copy `.env.example` files and configure environment variables
2. **Development**: Use `docker-compose up` for full stack or run services individually
3. **Database**: Migrations run automatically on container startup
4. **Testing**: Run tests in respective frontend/backend directories

For detailed information, see [TECHNICAL_SPECIFICATIONS.md](./TECHNICAL_SPECIFICATIONS.md).
