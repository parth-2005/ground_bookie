# Ground Booking System - MERN Upgrade Plan

## Phase 1: Project Initialization & Infrastructure
- [ ] Initialize GitHub repository with `/frontend` and `/backend` directories.
- [ ] Setup Node.js/Express environment in `/backend`.
- [ ] Initialize React + Vite environment in `/frontend` with Tailwind CSS.
- [ ] Configure ESLint and Prettier for both directories.
- [ ] Setup Docker Compose for local development (Node, React, MongoDB, Redis).

## Phase 2: Backend Core & Database Design
- [ ] Connect Express to MongoDB using Mongoose.
- [ ] Define Mongoose Schemas:
  - `User` (email, googleId, role, name)
  - `Ground` (name, type, imageUrl, status)
  - `Booking` (user_id, ground_id, startTime, endTime, status, QR_hash)
- [ ] Implement Authentication routes:
  - Google OAuth integration.
  - JWT generation and verification middleware.
  - Role-Based Access Control (RBAC) middleware for admin routes.
- [ ] Build CRUD API endpoints for Grounds and Bookings.

## Phase 3: Frontend Core & User Dashboard
- [ ] Setup routing using React Router.
- [ ] Build authentication context/state management to store JWT.
- [ ] Create layout components (Navbar, Footer, Sidebar for Admin).
- [ ] Build Public UI:
  - Home page listing available grounds (fetching from API).
  - Booking form (Date picker, Time selection, Ground selection).
- [ ] Build User Dashboard (view pending/accepted bookings).

## Phase 4: Admin Features & Real-Time Functionality
- [ ] Build Admin Dashboard:
  - Table of pending requests with Accept/Reject buttons.
  - Form to add/delete Grounds.
- [ ] Integrate Socket.io:
  - Emit events when a new booking is requested.
  - Live refresh of the admin dashboard without page reload.
  - Update public availability calendar in real-time.

## Phase 5: Advanced Engineering (Caching & Queues)
- [ ] Implement Redis Caching:
  - Cache the list of Grounds (invalidate only when admin adds/removes a ground).
  - Cache daily availability slots to prevent heavy DB queries during date selection.
- [ ] Implement BullMQ (Redis-backed message queue):
  - Offload email sending (confirmations/rejections) to a background worker to keep API responses fast.

## Phase 6: DevOps, Testing & Deployment
- [ ] Write basic unit tests for critical API routes using Jest/Supertest.
- [ ] Create a GitHub Actions CI/CD pipeline (linting, testing, Docker image building).
- [ ] Deploy the application optimizing for a strict budget of under 1,000 INR/month:
  - **Frontend:** Vercel or Netlify (Free Tier).
  - **Backend:** Render web service or Railway (Free/Hobby Tier).
  - **Database:** MongoDB Atlas (M0 Free Cluster).
  - **Redis:** Upstash or Render Redis (Free/Hobby Tier).