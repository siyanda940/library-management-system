# Library Management System

A full-stack Library Management System built with **React, NestJS, Prisma ORM and PostgreSQL**. The application allows users to browse books, manage reading lists, submit borrowing requests and book library study spaces.

## Live Application

- **Frontend:** https://library-management-client-ten-silk.vercel.app
- **Backend API:** https://library-management-api-ui5k.onrender.com

## Project Features

- User registration and login.
- Role-based access control for PATRON and LIBRARIAN users.
- Browse the book catalogue.
- Search books and filter by genre.
- Paginated book listings.
- Add and remove books from a personal reading list.
- Reading list persistence using localStorage.
- Submit borrowing requests.
- Librarian management of borrowing requests.
- Automatic overdue fine calculation.
- Library study space booking.
- Prevention of overlapping bookings.
- PostgreSQL database integration.

## Technology Stack

### Frontend

- React
- Vite
- JavaScript
- CSS
- React Context API

### Backend

- Node.js
- NestJS
- TypeScript
- Prisma ORM
- JWT Authentication
- Passport
- bcrypt

### Database

- PostgreSQL
- Neon Database

### Deployment

- Vercel – Frontend hosting
- Render – Backend hosting
- Neon – Cloud PostgreSQL database

## Screenshots

## Application Screenshots

### Homepage and Book Catalogue

![Homepage](docs/screenshots/homepage.png)

### Login

![Login](docs/screenshots/login.png)

### Registration

![Registration](docs/screenshots/register.png)

### Reading List

![Reading List](docs/screenshots/reading-list.png)

### Space Booking

![Space Booking](docs/screenshots/space-booking.png)

### Borrowing Requests

![Borrowing Request](docs/screenshots/borrowing-request.png)

### Librarian Management

![Librarian Management](docs/screenshots/librarian-dashboard.png)

## Installation and Setup

### Prerequisites

- Node.js
- npm
- PostgreSQL database
- Git

### 1. Clone the repository

```bash
git clone https://github.com/siyanda940/library-management-system.git
cd library-management-system
```

### 2. Set up the backend

```bash
cd api
npm install
```

Create a `.env` file using `.env.example` as a template.

Configure the following environment variables:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secret_key"
```

### 3. Configure the database

Run Prisma migrations:

```bash
npx prisma migrate dev
```

Generate Prisma Client:

```bash
npx prisma generate
```

Seed the database:

```bash
npm run seed
```

### 4. Start the backend

```bash
npm run start:dev
```

The backend runs locally at:

`http://localhost:3000`

### 5. Set up the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file in the client directory:

```env
VITE_API_URL=http://localhost:3000
```

### 6. Start the frontend

```bash
npm run dev
```

The frontend runs locally at:

`http://localhost:5173`

## Database Design and Schema Decisions

The database uses a relational structure with three original core models: User, Genre and Book. Additional models support borrowing requests and library space bookings.

The Book model references Genre through a `genreId` foreign key instead of storing the genre name directly inside each book.

This design was chosen because:

- It avoids repeating genre information across multiple books.
- It maintains data consistency.
- It allows multiple books to belong to the same genre.
- It uses a one-to-many relationship between Genre and Book.
- It makes it easier to update genre information without modifying every book.

The User model includes a Role enum with two roles: PATRON and LIBRARIAN. This ensures that users are assigned valid roles.

PostgreSQL was selected as the relational database, and Prisma ORM is used to define the schema, manage migrations and interact with the database.

## Seed Data

The database is seeded with:

- 4 genres.
- 16 books distributed across the genres.
- 4 library study spaces.

## Testing

Backend unit tests can be executed using:

```bash
cd api
npm test -- --runInBand
```

Build the backend:

```bash
npm run build
```

Build the frontend:

```bash
cd client
npm run build
```

## Deployment

The frontend is deployed through Vercel, while the NestJS backend is hosted on Render.

The PostgreSQL database is hosted on Neon.

See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment configuration, environment variables and deployment troubleshooting.

## SDG Alignment

This project supports **United Nations Sustainable Development Goal 4: Quality Education**.

The system aims to improve access to educational resources by making it easier for library users to discover books, request borrowing services and reserve study spaces.

## Author

Developed individually by Siyanda Mofokeng as an academic capstone project.
