# Smart Healthcare System

Hệ thống quản lý bệnh viện gồm React/Vite frontend và Express/TypeScript backend.

## Stack

- Frontend: React, Vite, TypeScript
- Backend: Node.js, Express, TypeScript
- Database: PostgreSQL
- ORM: Prisma
- Authentication: JWT

## Chạy local

Yêu cầu Node.js 18+ và Docker Desktop.

```powershell
npm run install:all
Copy-Item Hospital-Backend/.env.example Hospital-Backend/.env
npm run db:up
npm run db:migrate
npm run db:seed
npm run dev:backend
npm run dev:frontend
```

Mở frontend tại `http://localhost:5173`, backend tại `http://localhost:3000` và health check tại `http://localhost:3000/health`.

Tài khoản local mẫu sau khi seed:

```text
admin@local.test / Password123!
doctor@local.test / Password123!
nurse@local.test / Password123!
patient@local.test / Password123!
```

## Prisma

- Schema: `Hospital-Backend/prisma/schema.prisma`
- Migration: `Hospital-Backend/prisma/migrations`
- Prisma Studio: `npm run db:studio`

Không commit file `.env`; production phải dùng `DATABASE_URL` và `JWT_SECRET` riêng.
