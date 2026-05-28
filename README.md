# AI Flagship Business Operations Suite

A full-stack portfolio project for demonstrating business operations workflows, AI-assisted prioritization, analytics, and modern TypeScript engineering.

## Stack

- React + Vite + TypeScript frontend
- Node + Express + TypeScript backend
- PostgreSQL + Prisma
- Render deployment config

## Local Setup

```bash
npm install
cp .env.example server/.env
npm run prisma:generate
npm run dev:server
npm run dev:client
```

The frontend runs on `http://localhost:5173`.
The API runs on `http://localhost:4000`.

## Project Story

This app is designed as a business operations command center. It shows client health, operational workflows, revenue signals, tasks, and AI-generated recommendations in one polished suite.

The first version uses seed-style in-memory demo data for the API responses, while Prisma and PostgreSQL are already configured for production-grade persistence as the project grows.
