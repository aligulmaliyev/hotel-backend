# QR Inn — Backend API

REST API for **QR Inn**, a hotel management system built around QR codes: every room gets a QR
code, guests scan it to open an in-room menu and order food or services, and hotel staff manage
rooms, stays, orders and employees from a web panel.

This repository is the backend shared by three frontends:

| App | Repository | Who uses it |
|-----|------------|-------------|
| Hotel panel | [`hotel-fe`](https://github.com/aligulmaliyev/hotel-fe) | Hotel staff (admin, receptionist, waiter) |
| Guest menu | [`menu-fe`](https://github.com/aligulmaliyev/menu-fe) | Guests, after scanning a room QR code |
| Platform admin | [`admin-fe`](https://github.com/aligulmaliyev/admin-fe) | Platform super admins (hotels and users) |

## Features

- **Hotels and users** – multi-hotel setup; platform admins manage hotels and their users.
- **Authentication and roles** – JWT login with role-based access (`SUPER_ADMIN`, `ADMIN`,
  `RECEPTIONIST`, `WAITER`, `CUSTOMER`).
- **Rooms and QR codes** – rooms per hotel, each with a QR code linking to the guest menu.
- **Stays (room usage)** – check-in, reservations, check-out, current guests, closed stays, and
  extras charged to a stay.
- **Menu** – categories and products with images (stored on Cloudinary).
- **Orders** – guests order from their room; staff track and update orders.
- **Staff** – employees and waiters, with shift, position and availability; orders and rooms can be
  assigned to waiters.
- **Customers** – guest records.
- **Reports** – room occupancy and sales reports.
- **Booking.com integration** – per-hotel channel configuration and reservation import (OTA XML).
- **API docs** – Swagger UI at `/docs` (disabled when `MODE=PROD`).

## Tech stack

- [NestJS 11](https://nestjs.com/), TypeScript
- PostgreSQL with [TypeORM](https://typeorm.io/) (migrations in `src/migrations`)
- Passport JWT, bcrypt, class-validator
- Cloudinary for image uploads
- Swagger (OpenAPI)

## Getting started

### With Docker Compose

```bash
cp .env.example .env        # then fill in JWT_SECRET (and Cloudinary keys for image uploads)
docker compose up --build
```

This starts PostgreSQL and the API, runs the database migrations, and serves the API at
`http://localhost:8080/v1/api` (Swagger: `http://localhost:8080/docs`).

### Locally with Node.js

Requirements: Node.js 20+, Yarn 1, PostgreSQL.

```bash
cp .env.example .env
docker compose up -d postgres   # or point POSTGRES_* at your own database
yarn install
yarn migration:run
yarn start:dev
```

### First user

The migrations create an empty database. Create a platform admin directly in the database, with a
bcrypt-hashed password:

```bash
node -e "console.log(require('bcryptjs').hashSync('your-password', 10))"
```

```sql
INSERT INTO admin_user (username, email, password, name, roles)
VALUES ('admin', 'admin@example.com', '<hash from above>', 'Admin', '{SUPER_ADMIN}');
```

Then sign in to [`admin-fe`](https://github.com/aligulmaliyev/admin-fe) and create a hotel and its users.

## Configuration

All settings come from environment variables; see [`.env.example`](.env.example).

| Variable | Description |
|----------|-------------|
| `MODE` | `DEV`, `TEST` or `PROD`. `PROD` disables Swagger and enables the CSP header. |
| `PORT` | HTTP port. |
| `POSTGRES_*`, `DB_SSL` | Database connection. |
| `JWT_SECRET` | Secret used to sign access tokens. |
| `CORS_ORIGINS` | Comma-separated allowed origins. In `DEV`, `localhost` is always allowed. |
| `CLOUDINARY_*` | Cloudinary credentials for image uploads. |

## Scripts

| Command | Description |
|---------|-------------|
| `yarn start:dev` | Start in watch mode |
| `yarn build` | Compile to `dist/` |
| `yarn test` | Unit tests (Jest) |
| `yarn migration:generate` / `yarn migration:run` / `yarn migration:revert` | TypeORM migrations |

## License

[MIT](LICENSE)
