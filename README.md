<div align="center">

<img src="docs/assets/banner.png" alt="Học Tiếng Anh Banner" width="100%">

# ✨ Học Tiếng Anh - English Learning Platform ✨

[![Angular](https://img.shields.io/badge/Angular-18-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.io/)
[![NestJS](https://img.shields.io/badge/NestJS-10-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

**A premium, full-stack language learning experience designed for modern students.**

[Explore Features](#-key-features) • [Tech Stack](#-technology-stack) • [Installation](#-installation--setup) • [Default Accounts](#-default-accounts)

</div>

---

## 🌟 Overview

**Học Tiếng Anh** is a comprehensive solution for English learners. It combines high-quality course content with interactive tools like flashcards and quizzes, all wrapped in a sleek, responsive UI. Built with scalability and performance in mind using **Angular 18** and **NestJS 10**.

## 🚀 Technology Stack

### 🏗️ Backend (The Engine)
*   **Framework**: [NestJS 10](https://nestjs.com/) - A progressive Node.js framework.
*   **Database**: [PostgreSQL 16](https://www.postgresql.org/) - Robust relational data storage.
*   **ORM**: [Prisma](https://www.prisma.io/) - Next-generation Node.js and TypeScript ORM.
*   **Security**: JWT (JSON Web Tokens) with Passport strategy.
*   **Documentation**: Swagger/OpenAPI for easy API exploration.

### 🎨 Frontend (The Experience)
*   **Framework**: [Angular 18](https://angular.io/) - Standalone components & Signals for reactive state.
*   **Styling**: Vanilla SCSS - Custom-built design system with a premium dark-mode aesthetic.
*   **Visuals**: High-quality SVG icons and smooth micro-animations.

---

## 🌟 Key Features

| Feature | Description |
| :--- | :--- |
| **🔐 Secure Auth** | JWT-based authentication with protected routes and role-based access. |
| **📚 Course Management** | Organized curriculum with structured segments, lessons, and multimedia support. |
| **🗂️ Flashcards** | Spaced repetition-friendly vocabulary training system. |
| **📝 Interactive Quizzes**| Knowledge testing with instant feedback and score tracking. |
| **📈 Progress Engine** | Track your learning journey, completed lessons, and quiz achievements. |
| **🛠️ Admin Panel** | Management suite for courses, users, and platform statistics. |

---

## 🛠️ Installation & Setup

### 1️⃣ Prerequisites
*   [Node.js](https://nodejs.org/) (v20+ LTS recommended)
*   [Docker](https://www.docker.com/) & Docker Compose

### 2️⃣ Database Setup
Spin up the PostgreSQL database using Docker:
```bash
docker-compose up -d
```

### 3️⃣ Backend Strategy
```bash
cd backend
npm install
cp .env.example .env

# Database initialization
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed

# Start development server
npm run start:dev
```

### 4️⃣ Frontend Experience
```bash
cd frontend
npm install
npm run start
```

---

## 🔑 Default Accounts

For development and testing purposes:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@example.com` | `Admin@123` |
| **User** | `john@example.com` | `User@123` |

---

<div align="center">

Made with ❤️ for English Learners

[🔝 Back to Top](#-hoc-tiếng-anh---english-learning-platform-)

</div>
