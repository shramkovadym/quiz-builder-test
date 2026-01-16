# Full-Stack Quiz Builder

A full-stack web application for creating and managing quizzes. Built with **Node.js (Express)** on the backend and **Next.js** on the frontend.

## 🛠 Tech Stack

### Backend

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** SQLite (for easy local setup)
- **ORM:** Prisma
- **Language:** TypeScript

### Frontend

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Forms:** React Hook Form
- **HTTP Client:** Axios
- **Language:** TypeScript

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Backend Setup

The backend runs on port `3001`.

```bash
# Navigate to the backend folder
cd backend

# Install dependencies
npm install

# Initialize Database (SQLite) and run migrations
npx prisma migrate dev --name init

# Start the server
npm run dev
# OR
npx ts-node src/index.ts
```
