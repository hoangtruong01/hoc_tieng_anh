# Hoc Tieng Anh - English Learning Platform

A modern, full-stack English learning application built with Angular 18 and NestJS 10.

## 🚀 Technology Stack

### Backend
- **Framework**: NestJS 10
- **Database**: PostgreSQL 16
- **ORM**: Prisma 5
- **Security**: JWT Authentication, bcrypt password hashing
- **Validation**: class-validator, class-transformer
- **Documentation**: Swagger OpenAPI 3.0
- **Tools**: Docker Compose

### Frontend
- **Framework**: Angular 18 (Standalone components)
- **Styling**: Vanilla SCSS with custom design system
- **State Management**: Angular Signals
- **Networking**: HttpClient with Interceptors
- **Icons**: Emoji & Custom SVG

## 🛠️ Installation & Setup

### 1. Prerequisites
- Node.js 20 LTS
- Docker & Docker Compose

### 2. Database Setup
```bash
# Start PostgreSQL & pgAdmin
docker-compose up -d
```

### 3. Backend Setup
```bash
cd backend
npm install
cp .env.example .env

# Generate Prisma Client & Run Migration
npx prisma generate
npx prisma migrate dev --name init

# Seed Sample Data
npm run prisma:seed

# Start Server
npm run start:dev
```

### 4. Frontend Setup
```bash
cd frontend
npm install
npm run start
```

## 🔑 Default Accounts
- **Admin**: `admin@example.com` / `Admin@123`
- **User**: `john@example.com` / `User@123`

## 🌟 Key Features
- **Authentication**: Secure register/login flow with JWT.
- **Curriculum**: Multiple lessons per course with video content.
- **Study Tools**:
  - Interactive Vocabulary List with pronunciations.
  - Flashcards training mode.
  - Knowledge testing Quizzes after each lesson.
- **Progress Tracking**: Automatic tracking of completed lessons and quiz scores.
- **Admin Panel**: Dashboard stats and user management.
- **Modern UI**: Dark mode design with Indigo & Cyan gradient aesthetic, fully responsive.
# hoc_tieng_anh
