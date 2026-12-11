# Deployment Guide

This document describes how the Library Management System was deployed.

## Application Architecture

The application uses three hosted services:

| Component | Technology | Hosting |
|---|---|---|
| Frontend | React + Vite | Vercel |
| Backend | NestJS + Prisma | Render |
| Database | PostgreSQL | Neon |

## 1. Database Deployment – Neon

1. Created a PostgreSQL project using Neon.
2. Created the `library_db` database.
3. Obtained the PostgreSQL connection string.
4. Configured the database connection through the backend environment variables.
5. Applied Prisma migrations using `npx prisma migrate deploy`.
6. Verified that the deployed API could retrieve book records.

## 2. Backend Deployment – Render

1. Connected the GitHub repository to Render.
2. Created a Node.js Web Service.
3. Selected the `main` branch.
4. Set the Root Directory to `api`.
5. Configured the build command:

   `npm install --include=dev && npx prisma generate && npx prisma migrate deploy && npm run build`

6. Configured the start command:

   `npm run start:prod`

7. Added the following environment variables:
   - `DATABASE_URL`
   - `JWT_SECRET`
   - `NODE_ENV=production`
   - `NODE_VERSION=24.22.0`

8. Resolved deployment issues involving an incorrectly formatted database URL and missing NestJS CLI development dependencies.
9. Successfully deployed the backend.

**Live backend URL:**

https://library-management-api-ui5k.onrender.com

## 3. Frontend Deployment – Vercel

1. Connected the GitHub repository to Vercel.
2. Imported the `client` directory as a standalone Vite project.
3. Configured the Root Directory as `client`.
4. Set the build command to `npm run build`.
5. Set the output directory to `dist`.
6. Configured the environment variable:
   - `VITE_API_URL` – the deployed Render backend URL.
7. Successfully built and deployed the frontend.

**Live frontend URL:**

https://library-management-client-ten-silk.vercel.app

## 4. Deployment Verification

After deployment, the following checks were performed:

- Confirmed that the frontend loaded successfully.
- Confirmed that the backend API returned book records.
- Verified that the backend communicated with the Neon PostgreSQL database.
- Confirmed that the catalogue displayed seeded book records.
- Tested the main application features through the deployed frontend.

## 5. Deployment Challenges and Solutions

### Database connection configuration

**Issue:** Prisma returned a P1012 schema validation error because the database URL was not formatted correctly.

**Solution:** Corrected the Render `DATABASE_URL` environment variable to use a valid PostgreSQL connection string without surrounding quotation marks.

### Missing NestJS CLI

**Issue:** Render returned `nest: not found` during the build process.

**Solution:** Updated the build command to install development dependencies using `npm install --include=dev` before generating Prisma Client and building the application.

### Frontend and backend configuration

**Issue:** The frontend needed to communicate with the separately deployed backend.

**Solution:** Configured `VITE_API_URL` in Vercel to point to the live Render backend.

## 6. Production Environment and Security

- Database credentials are stored in hosting environment variables.
- JWT secrets are configured outside the source code.
- `.env` files are excluded from Git using `.gitignore`.
- `.env.example` provides a template for local configuration.

