# DPV Transportation Operations Dashboard API

Backend API for the DPV Transportation Operations Dashboard technical assessment. The application manages transportation trips, provides dashboard metrics, and supports role-based access for Admin and Viewer accounts.

## Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express.js
- **Database:** PostgreSQL
- **ORM:** Drizzle ORM
- **Authentication:** JSON Web Tokens (JWT)
- **Password Hashing:** bcrypt
- **Validation:** Zod

## Features

- Create and retrieve transportation trips.
- Filter trips by status.
- Update trip statuses.
- Calculate dashboard metrics, including total trips, completed trips, revenue, operating expenses, and profit.
- Aggregate completed-trip revenue by route for dashboard visualization.
- Authenticate users with JWTs.
- Enforce role-based permissions for Admin and Viewer users.
- Validate request payloads and return structured error responses.

## Prerequisites

Ensure the following are installed:

- Node.js and npm
- PostgreSQL
- Git

## Getting Started

### 1. Clone the repository

```bash
git clone <YOUR_BACKEND_REPOSITORY_URL>
cd <YOUR_BACKEND_DIRECTORY>
```

Replace the placeholders with your repository URL and directory name.

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the backend project root:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/dpv_transportation
PORT=4000
FRONTEND_URL=http://localhost:3000
JWT_SECRET=YOUR_SECRET_KEY
```

Update the database credentials and other values to match your local environment.

**Security:** Do not commit `.env` or real credentials to version control. Use `.env.example` with placeholder values when sharing the project.

### 4. Create the database

Create a PostgreSQL database named `dpv_transportation`.

Using the PostgreSQL command-line tool, run:

```bash
createdb -U postgres dpv_transportation
```

If prompted, enter the password for your PostgreSQL `postgres` user.

Alternatively, open `psql` and execute:

```sql
CREATE DATABASE dpv_transportation;
```

Verify that the database exists by connecting to it:

```bash
psql -U postgres -d dpv_transportation
```

Ensure your `.env` file's `DATABASE_URL` points to this database:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/dpv_transportation
```

Replace `YOUR_PASSWORD` with your actual PostgreSQL password. If you use a different PostgreSQL username, password, host, or port, update the connection string accordingly.


### 5. Generate and run migrations

Generate migration files from the Drizzle schema:

```bash
npm run db:generate
```

Apply the migrations to your database:

```bash
npm run db:migrate
```

### 6. Seed the database

Run both seed scripts:

```bash
npm run db:seed:users
npm run db:seed:trips
```

The user seed creates the Admin and Viewer accounts. The trip seed inserts fictional transportation records for testing.

The seed scripts use conflict handling to avoid duplicating existing seeded records where applicable.

### 7. Start the development server

```bash
npm run dev
```

The API runs on port `4000` by default.

Health check:

`http://localhost:4000/api/health`

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server with automatic reload |
| `npm run build` | Compile TypeScript |
| `npm run db:generate` | Generate Drizzle migration files |
| `npm run db:migrate` | Apply database migrations |
| `npm run db:studio` | Open Drizzle Studio |
| `npm run db:seed:users` | Seed Admin and Viewer accounts |
| `npm run db:seed:trips` | Seed fictional transportation trips |

## Test Accounts

Use these accounts for local assessment testing:

| Role | Email | Password |
|---|---|---|
| Admin | `admin@example.com` | `Admin123!` |
| Viewer | `viewer@example.com` | `Viewer123!` |

These are development-only credentials. Do not use them in production.

## API Endpoints

All endpoints use the `/api` prefix.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Check API and database connectivity |
| `POST` | `/api/auth/login` | Public | Authenticate and receive a JWT |
| `GET` | `/api/trips` | Admin, Viewer | Retrieve trips |
| `GET` | `/api/trips?status=completed` | Admin, Viewer | Filter trips by status |
| `POST` | `/api/trips` | Admin | Create a trip |
| `PATCH` | `/api/trips/:id/status` | Admin | Update a trip's status |
| `GET` | `/api/dashboard` | Admin, Viewer | Retrieve dashboard metrics |

Authenticated endpoints require a bearer token:

```http
Authorization: Bearer <JWT>
```

### Authorization Rules

- **Admin:** Can view the dashboard and trips, create trips, and update trip statuses.
- **Viewer:** Can view the dashboard and trips but cannot create trips or update statuses.
- **Unauthenticated requests:** Protected endpoints return `401 Unauthorized`.
- **Insufficient permissions:** Write operations by Viewer accounts return `403 Forbidden`.

Authorization is enforced by backend middleware, not just by hiding frontend controls.

## Validation and Error Handling

Request payloads are validated before database operations.

Examples of validation rules include:

- Trip dates must use a valid date format.
- Routes and driver names must be valid, non-empty strings.
- Passenger counts must be non-negative integers.
- Revenue and operating costs must be non-negative numbers.
- Trip statuses must be `scheduled`, `completed`, or `cancelled`.

Validation failures return `400 Bad Request` with structured error details. Other expected responses include `401` for unauthenticated requests, `403` for forbidden actions, and `404` for resources that do not exist.

## Dashboard Calculations

The dashboard reports total trips and completed trips.

Revenue, operating expenses, and profit are calculated using completed trips only:

**Profit = Total Revenue − Total Operating Expenses**

Revenue by route is also aggregated for the frontend chart.

## Testing

The application was manually tested for the following behaviors:

- Successful login using Admin and Viewer accounts.
- Access to protected endpoints with valid authentication.
- Rejection of unauthenticated requests.
- Enforcement of Admin and Viewer permissions.
- Trip creation and status updates.
- Trip filtering and persistence after page refresh.
- Validation of invalid input, including negative numeric values and invalid statuses.
- Appropriate error responses for invalid IDs and missing records.
- Dashboard metrics and route-based revenue visualization.

Automated tests are not currently configured. The `npm test` script remains a placeholder.

## AI Assistance Disclosure

**AI tools used:** OpenAI and Claude (Anthropic).

Both AI tools were used as development assistants during the assessment. They provided technical guidance, implementation suggestions, debugging assistance, input-validation review, and documentation support.

AI-generated suggestions were reviewed and tested against the application before being adopted. The tools assisted the development process but did not replace the need to understand, verify, and test the implementation.

### Example of an AI-Assisted Issue and Fix

During frontend development, initializing a date field with `new Date()` caused a React hydration mismatch between server-rendered and client-rendered output.

The issue was resolved by initializing the field with an empty value and setting the date after the component mounted. This prevented the initial server-rendered output from conflicting with the browser-rendered output.

The application was manually tested to verify the fix and confirm that the affected functionality worked as expected.

## Project Notes

- Use fictional trip and user data for assessment and development.
- Keep environment variables and secrets out of version control.
- Run database migrations before seeding data.
- Frontend and backend run as separate applications during local development.
