# PL/SQL Learning Game - Technical Specifications

## 1. Project Overview and Purpose

### 1.1 Purpose
The PL/SQL Learning Game is an interactive web application designed to teach PL/SQL (Procedural Language/Structured Query Language) concepts through gamification. The application provides a fun, engaging way for users to learn PL/SQL syntax, procedural programming constructs, and database concepts through quizzes, coding challenges, and practice exercises.

### 1.2 Target Audience
- Database developers and administrators
- Students learning database programming
- Professionals transitioning to Oracle database development
- Anyone interested in learning PL/SQL fundamentals

### 1.3 Learning Objectives
- Understand PL/SQL syntax and structure
- Master procedural constructs (loops, conditionals, cursors)
- Learn to write stored procedures, functions, and triggers
- Practice error handling and exception management
- Understand PL/SQL data types and collections
- Apply best practices in PL/SQL development

## 2. System Architecture

### 2.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Client Browser                        │
│                    (Next.js Frontend App)                     │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP/HTTPS
                           │ REST API
┌──────────────────────────▼──────────────────────────────────┐
│                    Backend API Server                         │
│              (Node.js/Express or Python/FastAPI)              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │   Auth       │  │   Game       │  │   Code       │       │
│  │   Service    │  │   Logic      │  │   Executor   │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           │ SQL Queries
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                    PostgreSQL Database                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │   Users      │  │   Game       │  │   PL/SQL     │       │
│  │   Data       │  │   Progress   │  │   Examples   │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 Component Architecture

#### Frontend (Next.js)
- **Pages**: Game levels, quizzes, leaderboard, user dashboard
- **Components**: Code editor, quiz interface, progress tracker
- **State Management**: React Context API or Zustand
- **API Client**: Axios or Fetch API for backend communication

#### Backend API
- **Authentication Service**: JWT-based user authentication
- **Game Logic Service**: Manages game progression, scoring, achievements
- **Code Execution Service**: Validates and executes PL/SQL code (simulated or via Oracle connection)
- **Leaderboard Service**: Tracks and ranks user performance

#### Database (PostgreSQL)
- **User Management**: User accounts, authentication data
- **Game Data**: Challenges, questions, solutions
- **Progress Tracking**: User progress, scores, achievements
- **PL/SQL Examples**: Code snippets, templates, reference materials

### 2.3 Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Docker Compose                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │  Frontend    │  │   Backend    │  │  PostgreSQL  │       │
│  │  Container   │  │  Container   │  │  Container   │       │
│  │  (Next.js)   │  │  (Node.js)   │  │  (Database)  │       │
│  │  Port: 3000  │  │  Port: 5000  │  │  Port: 5432  │       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
```

## 3. Tech Stack

### 3.1 Frontend
- **Framework**: Next.js 14+ (React 18+)
- **Language**: TypeScript
- **Styling**: Tailwind CSS or CSS Modules
- **Code Editor**: Monaco Editor (VS Code editor component)
- **State Management**: React Context API / Zustand
- **HTTP Client**: Axios
- **Form Handling**: React Hook Form
- **UI Components**: shadcn/ui or Material-UI
- **Build Tool**: Next.js built-in (Webpack/Turbopack)

### 3.2 Backend
- **Runtime**: Node.js 18+ or Python 3.11+
- **Framework**: Express.js (Node.js) or FastAPI (Python)
- **Language**: TypeScript (Node.js) or Python
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: Joi or Zod (Node.js) / Pydantic (Python)
- **Database ORM**: Prisma (Node.js) or SQLAlchemy (Python)
- **Code Execution**: Custom PL/SQL parser/validator or Oracle connection pool

### 3.3 Database
- **Database**: PostgreSQL 15+
- **Migration Tool**: Prisma Migrate or Alembic
- **Connection Pooling**: pgBouncer (optional)

### 3.4 DevOps & Containerization
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **CI/CD**: GitHub Actions (optional)
- **Environment Management**: .env files

### 3.5 Additional Tools
- **Code Syntax Highlighting**: Prism.js or highlight.js
- **Testing**: Jest (frontend), Vitest (backend), Playwright (E2E)
- **Linting**: ESLint, Prettier
- **Version Control**: Git

## 4. Folder Structure

```
sql-game/
├── frontend/
│   ├── .next/                    # Next.js build output
│   ├── public/                   # Static assets
│   │   ├── images/
│   │   └── icons/
│   ├── src/
│   │   ├── app/                  # Next.js App Router
│   │   │   ├── (auth)/
│   │   │   │   ├── login/
│   │   │   │   └── register/
│   │   │   ├── (dashboard)/
│   │   │   │   ├── dashboard/
│   │   │   │   ├── levels/
│   │   │   │   ├── challenges/
│   │   │   │   ├── leaderboard/
│   │   │   │   └── profile/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── components/
│   │   │   ├── ui/               # Reusable UI components
│   │   │   ├── game/
│   │   │   │   ├── CodeEditor.tsx
│   │   │   │   ├── QuizInterface.tsx
│   │   │   │   ├── ChallengeCard.tsx
│   │   │   │   └── ProgressBar.tsx
│   │   │   ├── layout/
│   │   │   │   ├── Header.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   └── Footer.tsx
│   │   │   └── leaderboard/
│   │   │       └── LeaderboardTable.tsx
│   │   ├── lib/
│   │   │   ├── api/              # API client functions
│   │   │   │   ├── auth.ts
│   │   │   │   ├── challenges.ts
│   │   │   │   └── users.ts
│   │   │   ├── utils/
│   │   │   │   └── helpers.ts
│   │   │   └── constants.ts
│   │   ├── hooks/
│   │   │   ├── useAuth.ts
│   │   │   ├── useGame.ts
│   │   │   └── useLocalStorage.ts
│   │   ├── context/
│   │   │   ├── AuthContext.tsx
│   │   │   └── GameContext.tsx
│   │   ├── types/
│   │   │   ├── user.ts
│   │   │   ├── game.ts
│   │   │   └── api.ts
│   │   └── styles/
│   │       └── globals.css
│   ├── .env.local
│   ├── .eslintrc.json
│   ├── .gitignore
│   ├── next.config.js
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
│
├── backend/
│   ├── src/
│   │   ├── controllers/          # Request handlers
│   │   │   ├── auth.controller.ts
│   │   │   ├── challenge.controller.ts
│   │   │   ├── game.controller.ts
│   │   │   └── user.controller.ts
│   │   ├── services/             # Business logic
│   │   │   ├── auth.service.ts
│   │   │   ├── challenge.service.ts
│   │   │   ├── code-executor.service.ts
│   │   │   ├── game.service.ts
│   │   │   └── leaderboard.service.ts
│   │   ├── models/               # Database models
│   │   │   ├── User.ts
│   │   │   ├── Challenge.ts
│   │   │   ├── GameProgress.ts
│   │   │   └── Leaderboard.ts
│   │   ├── routes/               # API routes
│   │   │   ├── auth.routes.ts
│   │   │   ├── challenges.routes.ts
│   │   │   ├── game.routes.ts
│   │   │   └── users.routes.ts
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts
│   │   │   ├── error.middleware.ts
│   │   │   └── validation.middleware.ts
│   │   ├── utils/
│   │   │   ├── database.ts
│   │   │   ├── jwt.ts
│   │   │   ├── plsql-validator.ts
│   │   │   └── logger.ts
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── config/
│   │   │   ├── database.config.ts
│   │   │   └── app.config.ts
│   │   └── app.ts                # Express app setup
│   ├── prisma/                   # Prisma schema and migrations
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── tests/
│   │   ├── unit/
│   │   └── integration/
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
│
├── database/
│   ├── init/                     # Database initialization scripts
│   │   ├── 01-init.sql
│   │   └── 02-seed-data.sql
│   └── migrations/               # SQL migrations (if not using ORM)
│
├── docker-compose.yml
├── .gitignore
├── README.md
└── TECHNICAL_SPECIFICATIONS.md   # This file
```

## 5. API Endpoints

### 5.1 Authentication Endpoints

#### POST `/api/auth/register`
Register a new user account.

**Request Body:**
```json
{
  "username": "string",
  "email": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "userId": "uuid",
    "username": "string",
    "email": "string"
  }
}
```

#### POST `/api/auth/login`
Authenticate user and return JWT token.

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "jwt-token",
    "user": {
      "id": "uuid",
      "username": "string",
      "email": "string"
    }
  }
}
```

#### POST `/api/auth/logout`
Logout user (invalidate token on client side).

#### GET `/api/auth/me`
Get current authenticated user information.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "username": "string",
    "email": "string",
    "level": "number",
    "totalScore": "number"
  }
}
```

### 5.2 Challenge Endpoints

#### GET `/api/challenges`
Get list of all challenges (paginated).

**Query Parameters:**
- `page`: number (default: 1)
- `limit`: number (default: 10)
- `difficulty`: string (easy, medium, hard)
- `category`: string (loops, procedures, functions, triggers)

**Response:**
```json
{
  "success": true,
  "data": {
    "challenges": [
      {
        "id": "uuid",
        "title": "string",
        "description": "string",
        "difficulty": "string",
        "category": "string",
        "points": "number",
        "isCompleted": "boolean"
      }
    ],
    "pagination": {
      "page": "number",
      "limit": "number",
      "total": "number",
      "totalPages": "number"
    }
  }
}
```

#### GET `/api/challenges/:id`
Get detailed challenge information.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "string",
    "description": "string",
    "instructions": "string",
    "difficulty": "string",
    "category": "string",
    "points": "number",
    "starterCode": "string",
    "testCases": [
      {
        "input": "string",
        "expectedOutput": "string",
        "description": "string"
      }
    ],
    "hints": ["string"]
  }
}
```

#### POST `/api/challenges/:id/submit`
Submit solution for a challenge.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "code": "string",
  "language": "plsql"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "passed": "boolean",
    "testResults": [
      {
        "testCaseId": "uuid",
        "passed": "boolean",
        "output": "string",
        "error": "string | null"
      }
    ],
    "score": "number",
    "message": "string"
  }
}
```

### 5.3 Game Progress Endpoints

#### GET `/api/game/progress`
Get user's game progress and statistics.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "userId": "uuid",
    "currentLevel": "number",
    "totalScore": "number",
    "challengesCompleted": "number",
    "totalChallenges": "number",
    "achievements": [
      {
        "id": "uuid",
        "name": "string",
        "description": "string",
        "unlockedAt": "datetime"
      }
    ],
    "recentActivity": [
      {
        "challengeId": "uuid",
        "challengeTitle": "string",
        "completedAt": "datetime",
        "score": "number"
      }
    ]
  }
}
```

#### POST `/api/game/progress`
Update user's game progress (called after challenge completion).

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "challengeId": "uuid",
  "score": "number",
  "completed": "boolean"
}
```

### 5.4 Leaderboard Endpoints

#### GET `/api/leaderboard`
Get global leaderboard.

**Query Parameters:**
- `limit`: number (default: 100)
- `timeframe`: string (all-time, weekly, monthly)

**Response:**
```json
{
  "success": true,
  "data": {
    "leaderboard": [
      {
        "rank": "number",
        "userId": "uuid",
        "username": "string",
        "totalScore": "number",
        "challengesCompleted": "number",
        "level": "number"
      }
    ],
    "userRank": "number | null"
  }
}
```

#### GET `/api/leaderboard/friends`
Get friends leaderboard (if social features are implemented).

**Headers:** `Authorization: Bearer <token>`

### 5.5 Quiz Endpoints

#### GET `/api/quizzes`
Get list of available quizzes.

**Response:**
```json
{
  "success": true,
  "data": {
    "quizzes": [
      {
        "id": "uuid",
        "title": "string",
        "description": "string",
        "difficulty": "string",
        "questionCount": "number",
        "timeLimit": "number"
      }
    ]
  }
}
```

#### GET `/api/quizzes/:id`
Get quiz questions.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "string",
    "questions": [
      {
        "id": "uuid",
        "question": "string",
        "type": "multiple-choice | code-completion",
        "options": ["string"],
        "correctAnswer": "string | number"
      }
    ]
  }
}
```

#### POST `/api/quizzes/:id/submit`
Submit quiz answers.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "answers": [
    {
      "questionId": "uuid",
      "answer": "string"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "score": "number",
    "totalQuestions": "number",
    "correctAnswers": "number",
    "results": [
      {
        "questionId": "uuid",
        "correct": "boolean",
        "userAnswer": "string",
        "correctAnswer": "string"
      }
    ]
  }
}
```

### 5.6 User Profile Endpoints

#### GET `/api/users/:id`
Get user profile information.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "username": "string",
    "email": "string",
    "level": "number",
    "totalScore": "number",
    "joinedAt": "datetime",
    "achievements": ["string"]
  }
}
```

#### PUT `/api/users/:id`
Update user profile.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "username": "string",
  "bio": "string"
}
```

## 6. Example Game Features

### 6.1 Interactive Coding Challenges

**Feature Description:**
Users are presented with coding challenges that require writing PL/SQL code to solve specific problems. Each challenge includes:
- Problem description and requirements
- Starter code template
- Test cases with expected outputs
- Real-time code validation
- Syntax highlighting and error detection
- Hints system (unlockable with points)

**Example Challenge:**
- **Title**: "Calculate Employee Bonus"
- **Difficulty**: Medium
- **Description**: "Write a PL/SQL procedure that calculates a bonus for employees based on their salary and performance rating."
- **Requirements**:
  - Create a procedure named `calculate_bonus`
  - Accept employee_id and performance_rating as parameters
  - Calculate bonus as: salary * (performance_rating / 10) * 0.1
  - Handle exceptions for invalid employee_id
- **Points**: 50

### 6.2 Quiz System

**Feature Description:**
Multiple-choice and code-completion quizzes to test theoretical knowledge of PL/SQL concepts.

**Quiz Categories:**
- PL/SQL Basics (variables, data types, blocks)
- Control Structures (IF-THEN-ELSE, loops)
- Cursors and Records
- Procedures and Functions
- Packages
- Triggers
- Exception Handling
- Collections (VARRAY, Nested Tables, Associative Arrays)

**Example Quiz Question:**
```
Question: What is the correct syntax for declaring a cursor in PL/SQL?

A) DECLARE CURSOR c1 IS SELECT * FROM employees;
B) CURSOR c1 IS SELECT * FROM employees;
C) CREATE CURSOR c1 AS SELECT * FROM employees;
D) VAR c1 CURSOR = SELECT * FROM employees;

Correct Answer: B
```

### 6.3 Progressive Learning Path

**Feature Description:**
Structured learning path with levels that unlock as users progress.

**Level Structure:**
1. **Level 1 - PL/SQL Basics** (Unlocked by default)
   - Variables and Constants
   - Data Types
   - Basic Blocks
   - Output Statements

2. **Level 2 - Control Structures** (Unlocks at 100 points)
   - IF-THEN-ELSE Statements
   - CASE Statements
   - Loops (FOR, WHILE, LOOP)

3. **Level 3 - Cursors** (Unlocks at 250 points)
   - Implicit Cursors
   - Explicit Cursors
   - Cursor FOR Loops
   - Parameterized Cursors

4. **Level 4 - Procedures & Functions** (Unlocks at 500 points)
   - Creating Procedures
   - Creating Functions
   - Parameters (IN, OUT, IN OUT)
   - Function Return Types

5. **Level 5 - Advanced Topics** (Unlocks at 1000 points)
   - Packages
   - Triggers
   - Exception Handling
   - Collections

### 6.4 Leaderboard System

**Feature Description:**
Global and category-specific leaderboards to encourage competition and engagement.

**Leaderboard Types:**
- **Global Leaderboard**: Overall top performers
- **Weekly Leaderboard**: Top performers for the current week
- **Category Leaderboards**: Top performers in specific categories (Procedures, Functions, Triggers, etc.)
- **Friends Leaderboard**: Compare with friends (if social features added)

**Scoring System:**
- Challenge completion: Base points (varies by difficulty)
- Speed bonus: Additional points for quick completion
- Perfect score bonus: Extra points for passing all test cases
- Streak bonus: Bonus for consecutive daily completions

### 6.5 Achievement System

**Feature Description:**
Gamification through achievements and badges.

**Example Achievements:**
- 🎯 **First Steps**: Complete your first challenge (10 points)
- 🔥 **On Fire**: Complete 5 challenges in a row (50 points)
- 📚 **Scholar**: Complete all quizzes in a category (100 points)
- ⚡ **Speed Demon**: Complete a challenge in under 5 minutes (25 points)
- 🏆 **Master**: Reach level 5 (200 points)
- 💯 **Perfect Score**: Pass all test cases on first try (30 points)
- 📖 **Bookworm**: Read all tutorial articles (75 points)
- 🌟 **Star Student**: Maintain a 7-day completion streak (150 points)

### 6.6 Code Playground

**Feature Description:**
A sandbox environment where users can write and test PL/SQL code without specific challenges.

**Features:**
- Syntax highlighting
- Code autocomplete
- Error detection and suggestions
- Execution results display
- Save and load code snippets
- Share code with other users

### 6.7 Tutorial System

**Feature Description:**
Interactive tutorials with step-by-step guidance.

**Tutorial Structure:**
- Concept explanation
- Code examples with explanations
- Interactive exercises
- Practice problems
- Knowledge check quiz

**Example Tutorial Topics:**
- "Introduction to PL/SQL Blocks"
- "Working with Variables and Constants"
- "Mastering Loops in PL/SQL"
- "Understanding Cursors"
- "Creating Your First Procedure"
- "Exception Handling Best Practices"

### 6.8 Progress Tracking

**Feature Description:**
Comprehensive dashboard showing user progress and statistics.

**Dashboard Components:**
- Current level and XP progress bar
- Total score and rank
- Challenges completed vs. total
- Category-wise progress (pie chart or progress bars)
- Recent activity timeline
- Achievement showcase
- Learning streak calendar
- Performance analytics (time spent, accuracy rate)

### 6.9 Hint System

**Feature Description:**
Progressive hint system to help users when stuck.

**Hint Levels:**
1. **General Hint** (Free): Broad guidance about the approach
2. **Specific Hint** (Costs 10 points): More detailed guidance
3. **Code Snippet** (Costs 25 points): Partial code example
4. **Full Solution** (Costs 50 points): Complete solution with explanation

### 6.10 Daily Challenges

**Feature Description:**
Special challenges available for 24 hours with bonus rewards.

**Features:**
- One daily challenge per day
- Bonus points (2x multiplier)
- Unique achievement for completing 7 daily challenges
- Difficulty varies daily
- Leaderboard for daily challenge completion time

## 7. Database Schema

### 7.1 Core Tables

#### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    level INTEGER DEFAULT 1,
    total_score INTEGER DEFAULT 0,
    current_streak INTEGER DEFAULT 0,
    longest_streak INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Challenges Table
```sql
CREATE TABLE challenges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    instructions TEXT NOT NULL,
    difficulty VARCHAR(20) NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
    category VARCHAR(50) NOT NULL,
    points INTEGER NOT NULL,
    starter_code TEXT,
    solution_code TEXT NOT NULL,
    test_cases JSONB NOT NULL,
    hints JSONB,
    level_required INTEGER DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### User_Challenges Table (Progress Tracking)
```sql
CREATE TABLE user_challenges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    challenge_id UUID REFERENCES challenges(id) ON DELETE CASCADE,
    completed BOOLEAN DEFAULT FALSE,
    score INTEGER DEFAULT 0,
    attempts INTEGER DEFAULT 0,
    best_time INTEGER, -- in seconds
    code_submitted TEXT,
    completed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, challenge_id)
);
```

#### Quizzes Table
```sql
CREATE TABLE quizzes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    difficulty VARCHAR(20) NOT NULL,
    category VARCHAR(50) NOT NULL,
    time_limit INTEGER, -- in seconds
    points INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Quiz_Questions Table
```sql
CREATE TABLE quiz_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    question_type VARCHAR(50) NOT NULL,
    options JSONB,
    correct_answer TEXT NOT NULL,
    explanation TEXT,
    order_index INTEGER NOT NULL
);
```

#### User_Quiz_Attempts Table
```sql
CREATE TABLE user_quiz_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    quiz_id UUID REFERENCES quizzes(id) ON DELETE CASCADE,
    score INTEGER NOT NULL,
    total_questions INTEGER NOT NULL,
    correct_answers INTEGER NOT NULL,
    answers JSONB NOT NULL,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Achievements Table
```sql
CREATE TABLE achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    icon VARCHAR(100),
    points_reward INTEGER DEFAULT 0,
    criteria JSONB NOT NULL, -- e.g., {"type": "challenges_completed", "value": 10}
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### User_Achievements Table
```sql
CREATE TABLE user_achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    achievement_id UUID REFERENCES achievements(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, achievement_id)
);
```

#### Leaderboard Table (Materialized View)
```sql
CREATE MATERIALIZED VIEW leaderboard AS
SELECT 
    u.id,
    u.username,
    u.total_score,
    u.level,
    COUNT(uc.challenge_id) FILTER (WHERE uc.completed = TRUE) as challenges_completed,
    ROW_NUMBER() OVER (ORDER BY u.total_score DESC, u.level DESC) as rank
FROM users u
LEFT JOIN user_challenges uc ON u.id = uc.user_id
GROUP BY u.id, u.username, u.total_score, u.level;

CREATE UNIQUE INDEX ON leaderboard (id);
```

## 8. PL/SQL Code Execution Strategy

### 8.1 Approach
Since PostgreSQL doesn't natively support PL/SQL (Oracle's procedural language), we have several options:

#### Option 1: PL/SQL Syntax Validator (Recommended for MVP)
- Build a custom parser/validator that checks PL/SQL syntax
- Validate code structure, keywords, and basic logic
- Simulate execution by comparing expected outputs
- Provide detailed error messages for syntax errors

#### Option 2: Oracle Database Connection
- Connect to an Oracle database instance for actual PL/SQL execution
- Requires Oracle database setup (Docker container with Oracle XE)
- More accurate but adds complexity and licensing considerations

#### Option 3: PL/pgSQL Translation
- Translate PL/SQL concepts to PostgreSQL's PL/pgSQL
- Teach PL/SQL concepts through PL/pgSQL examples
- Note: Syntax differences exist but core concepts are similar

### 8.2 Implementation Recommendation
For the initial version, implement **Option 1** (Syntax Validator) with the following features:
- Lexical analysis of PL/SQL code
- Syntax tree parsing
- Semantic validation (variable declarations, procedure definitions)
- Test case execution simulation
- Comprehensive error reporting

## 9. Security Considerations

### 9.1 Authentication & Authorization
- JWT tokens with expiration
- Password hashing using bcrypt (salt rounds: 10)
- Rate limiting on authentication endpoints
- Session management

### 9.2 Code Execution Security
- Sandboxed code execution environment
- Input validation and sanitization
- Timeout limits for code execution
- Resource limits (memory, CPU)
- No direct database access from user code

### 9.3 API Security
- CORS configuration
- Input validation on all endpoints
- SQL injection prevention (parameterized queries)
- XSS prevention
- CSRF protection

### 9.4 Data Protection
- Encrypted sensitive data
- GDPR compliance considerations
- User data privacy controls

## 10. Docker Configuration

### 10.1 Frontend Dockerfile
```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
WORKDIR /app
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY frontend .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app
ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

### 10.2 Backend Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY backend/package.json backend/package-lock.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY backend .

# Build TypeScript
RUN npm run build

EXPOSE 5000

CMD ["node", "dist/app.js"]
```

### 10.3 Docker Compose Configuration
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: plsql-game-db
    environment:
      POSTGRES_USER: plsql_user
      POSTGRES_PASSWORD: plsql_password
      POSTGRES_DB: plsql_game
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./database/init:/docker-entrypoint-initdb.d
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U plsql_user"]
      interval: 10s
      timeout: 5s
      retries: 5

  backend:
    build:
      context: .
      dockerfile: backend/Dockerfile
    container_name: plsql-game-backend
    environment:
      NODE_ENV: production
      DATABASE_URL: postgresql://plsql_user:plsql_password@postgres:5432/plsql_game
      JWT_SECRET: ${JWT_SECRET}
      PORT: 5000
    ports:
      - "5000:5000"
    depends_on:
      postgres:
        condition: service_healthy
    volumes:
      - ./backend:/app
      - /app/node_modules

  frontend:
    build:
      context: .
      dockerfile: frontend/Dockerfile
    container_name: plsql-game-frontend
    environment:
      NEXT_PUBLIC_API_URL: http://localhost:5000/api
    ports:
      - "3000:3000"
    depends_on:
      - backend

volumes:
  postgres_data:
```

## 11. Development Workflow

### 11.1 Local Development Setup
1. Clone repository
2. Copy `.env.example` to `.env` in both frontend and backend
3. Run `docker-compose up` to start all services
4. Access frontend at `http://localhost:3000`
5. Access backend API at `http://localhost:5000`

### 11.2 Environment Variables

**Frontend (.env.local):**
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**Backend (.env):**
```
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://plsql_user:plsql_password@localhost:5432/plsql_game
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d
```

### 11.3 Database Migrations
- Use Prisma Migrate or manual SQL migrations
- Run migrations on container startup or manually
- Seed initial data (challenges, quizzes, achievements)

## 12. Testing Strategy

### 12.1 Frontend Testing
- Unit tests for components (Jest + React Testing Library)
- Integration tests for API interactions
- E2E tests for critical user flows (Playwright)

### 12.2 Backend Testing
- Unit tests for services and utilities
- Integration tests for API endpoints
- Database transaction tests

### 12.3 Code Quality
- ESLint for code linting
- Prettier for code formatting
- TypeScript for type safety
- Pre-commit hooks (Husky)

## 13. Future Enhancements

### 13.1 Phase 2 Features
- Social features (friends, messaging, code sharing)
- Advanced code editor with IntelliSense
- Video tutorials integration
- Mobile app (React Native)
- Multiplayer coding challenges
- Code review and peer feedback system

### 13.2 Phase 3 Features
- AI-powered code suggestions
- Personalized learning paths
- Certification system
- Integration with Oracle Learning Platform
- Advanced analytics and reporting

## 14. Deployment Considerations

### 14.1 Production Deployment
- Use cloud services (AWS, Azure, GCP)
- Container orchestration (Kubernetes)
- Load balancing
- Database backups and replication
- CDN for static assets
- Monitoring and logging (Sentry, DataDog)

### 14.2 Scalability
- Horizontal scaling for backend services
- Database connection pooling
- Caching layer (Redis)
- Rate limiting per user/IP

## 15. Conclusion

This technical specification provides a comprehensive blueprint for building a PL/SQL learning game. The architecture is designed to be scalable, maintainable, and user-friendly. The gamification elements will make learning PL/SQL engaging and motivating for users of all skill levels.

The modular structure allows for incremental development, starting with core features (authentication, basic challenges) and gradually adding advanced features (leaderboards, achievements, social features).