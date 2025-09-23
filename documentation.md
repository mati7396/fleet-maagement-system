# FleetPro Platform Documentation

## Table of Contents

1. Overview
2. Features
3. User Roles & Permissions
4. Platform Architecture
5. API Endpoints
6. Database Models
7. Security & Compliance
8. UI/UX Principles
9. Deployment & Scaling
10. FAQ

## 1. Overview

FleetPro is a modern, cloud-native Fleet Management System (FMS) for logistics, transportation, and service companies. It provides real-time, role-based fleet operations, built with Next.js 15+, TypeScript, Prisma ORM, Neon.tech PostgreSQL, and NextAuth.js.

## 2. Features

- **Admin Dashboard:**
  - Register/manage drivers, vehicles, and trips
  - Assign vehicles to drivers
  - View and audit all activity logs
  - Real-time analytics and reporting
- **Driver Dashboard:**
  - View assigned vehicles and trips
  - Request new trips
  - Report maintenance issues
  - View trip and maintenance history
- **Authentication & RBAC:**
  - NextAuth.js (JWT, credentials)
  - Role-based access control (admin, driver)
- **Audit Logging:**
  - All critical actions are logged for compliance
- **Validation & Rate Limiting:**
  - Zod validation for all forms and APIs
  - Rate limiting on sensitive endpoints
- **Mobile-First, Accessible UI:**
  - Responsive, professional design
  - ARIA and accessibility best practices

## 3. User Roles & Permissions

### Admin

- Full access to all features
- Can register, edit, and remove drivers and vehicles
- Can assign vehicles to drivers
- Can create, edit, and delete trips
- Can view all logs and analytics

### Driver

- Can view and update own profile
- Can view assigned vehicles and trips
- Can request new trips
- Can report maintenance issues
- Can view trip and maintenance history

## 4. Platform Architecture

- **Frontend:** Next.js 15+ (App Router), React 19, Tailwind CSS
- **Backend:** Next.js API routes, TypeScript, Prisma ORM
- **Database:** Neon.tech PostgreSQL
- **Authentication:** NextAuth.js (credentials, JWT)
- **Validation:** Zod
- **RBAC:** Edge middleware and API guards
- **Audit Logging:** Prisma ActivityLog model

## 5. API Endpoints

- `/api/auth/[...nextauth]` — Authentication (login, session, logout)
- `/api/drivers` — CRUD for drivers (admin only)
- `/api/vehicles` — CRUD for vehicles (admin only)
- `/api/trips` — CRUD for trips (admin, driver)
- `/api/maintenance` — Maintenance reporting (driver)
- `/api/logs` — Activity logs (admin)

All endpoints are protected by RBAC and validation.

## 6. Database Models

- **User:** id, name, email, passwordHash, role, createdAt, updatedAt
- **DriverProfile:** id, userId, licenseNumber, phone, address, licenseExpiry, avatarUrl
- **Vehicle:** id, plateNumber, make, model, year, status, assignedDriverId, vin, lastServiceDate
- **Trip:** id, origin, destination, scheduledAt, startedAt, completedAt, status, driverId, vehicleId, notes
- **Maintenance:** id, vehicleId, description, date, reportedById, createdAt, updatedAt
- **ActivityLog:** id, userId, action, entityType, entityId, metadata, createdAt

## 7. Security & Compliance

- **Authentication:** NextAuth.js with secure JWT and credentials
- **RBAC:** Role-based access enforced at API and UI level
- **Validation:** Zod schemas for all user input and API payloads
- **Audit Logging:** All sensitive actions are logged
- **Rate Limiting:** Prevents abuse of sensitive endpoints
- **Environment Variables:** Secrets and DB URLs managed in `.env`

## 8. UI/UX Principles

- **Mobile-First:** Fully responsive for all devices
- **Accessible:** ARIA labels, keyboard navigation, color contrast
- **Professional Design:** Modern, clean, and intuitive
- **Dynamic Tables & Forms:** All data updates in real-time

## 9. Deployment & Scaling

- **Cloud-Ready:** Deployable to Vercel, AWS, Azure, or any Node.js host
- **Database:** Neon.tech PostgreSQL (serverless, scalable)
- **Stateless Auth:** JWT-based, works with serverless and edge
- **CI/CD:** Integrate with GitHub Actions, Vercel, or your pipeline

## 10. FAQ

**Q: Who is FleetPro for?**
A: Any organization managing vehicles, drivers, or trips.

**Q: Is it secure?**
A: Yes, with modern authentication, RBAC, validation, and audit logging.

**Q: Can I extend it?**
A: Yes, the codebase is modular and well-documented for easy extension.

**Q: How do I get started?**
A: Clone the repo, set up your `.env`, run migrations and seed, then `npm run dev`.

---

*FleetPro: Drive your fleet into the future.*
