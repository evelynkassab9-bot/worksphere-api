# WorkSphere API

A multi-tenant project management REST API built with Node.js, Express, PostgreSQL, and Prisma.

## Features implemented

- JWT registration, login, refresh, logout, and current-user authentication
- Password reset flow with email delivery through Resend
- Organization creation and membership-based access
- Organization-scoped project CRUD
- Organization-scoped task CRUD
- Task filtering by organization, project, status, priority, and search, with pagination
- Request validation, centralized error handling, security headers, CORS, and rate limiting
- Swagger/OpenAPI documentation
- Postman collection
- PostgreSQL schema and migration

## Tech stack

- Node.js and Express
- PostgreSQL hosted on Neon
- Prisma ORM
- JWT and bcryptjs
- Zod validation
- Swagger UI
- Jest and Supertest dependencies

## Requirements

- Node.js 20 or newer
- PostgreSQL database

## Setup

1. Clone the repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root. Configure the variables below with your own values:

   ```env
   DATABASE_URL="your_pooled_postgresql_connection_string"
   DATABASE_URL_UNPOOLED="your_direct_postgresql_connection_string"
   JWT_ACCESS_SECRET="your_long_random_access_secret"
   JWT_REFRESH_SECRET="your_long_random_refresh_secret"
   JWT_ACCESS_EXPIRES_IN="15m"
   JWT_REFRESH_EXPIRES_IN="7d"
   RESEND_API_KEY="your_resend_api_key"
   EMAIL_FROM="your_verified_sender"
   CLIENT_URL="http://localhost:3000"
   PORT=5000
   ```

4. Generate the Prisma client:

   ```bash
   npx prisma generate
   ```

5. Apply database migrations:

   ```bash
   npx prisma migrate deploy
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

   Or start the production server:

   ```bash
   npm start
   ```

## API endpoints

Base URL: `http://localhost:5000`

- Health: `GET /api/health`
- Swagger: `GET /api-docs`
- Authentication: `/api/auth`
- Organizations: `/api/organizations`
- Projects: `/api/projects`
- Tasks: `/api/tasks`

Most organization, project, and task endpoints require a bearer access token. Use the Postman collection in `postman/WorkSphere.postman_collection.json` and set its `baseUrl` and `token` variables.

## Sample data

The development database used during implementation contains a sample organization, project, and task. Create your own account and organization when using a fresh database.

## Current scope and limitations

The implemented API covers authentication, organizations, projects, and tasks. Dedicated Teams CRUD, full user administration, task assignment/comment endpoints, Cloudinary upload endpoints, and comprehensive automated test coverage are not yet complete. Email is currently used for password-reset delivery; general activity notifications are not fully implemented.

## Project structure

```text
src/
  config/
  controllers/
  middleware/
  routes/
  utils/
  validators/
prisma/
  schema.prisma
  migrations/
docs/
postman/
tests/
```
