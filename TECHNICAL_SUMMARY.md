# Technical Summary: DPV Transportation Operations Dashboard

## 1. Architecture

The application uses a separated frontend and backend architecture.

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS, Axios, and Recharts.
- **Backend:** Node.js, Express.js, and TypeScript.
- **Database:** PostgreSQL, accessed through Drizzle ORM.
- **Authentication:** JWT-based authentication with bcrypt password hashing.
- **Validation:** Zod schemas for request validation.

The frontend communicates with the backend through REST API endpoints. Business logic, validation, authentication, and authorization are enforced on the backend.

## 2. Database Design

The database contains two primary tables:

- **Users:** Stores user email addresses, password hashes, and assigned roles.
- **Trips:** Stores trip dates, routes, drivers, passenger counts, revenue, operating costs, statuses, and creation timestamps.

UUIDs are used as record identifiers. Database constraints help prevent invalid numeric values, while application-level validation checks incoming request data.

Trip statuses are restricted to `scheduled`, `completed`, and `cancelled`.

## 3. Authentication and Authorization

Users authenticate through the login endpoint and receive a signed JWT.

Protected endpoints require a valid bearer token. Authorization middleware restricts trip creation and status updates to Admin users.

- **Admin:** Can view dashboard metrics and trips, create trips, and update trip statuses.
- **Viewer:** Can view dashboard metrics and trips but cannot perform write operations.

The frontend conditionally displays controls based on the logged-in user's role. The backend independently enforces permissions to prevent unauthorized API access.

## 4. Dashboard Metrics

The dashboard provides:

- Total trips
- Completed trips
- Total revenue
- Total operating expenses
- Total profit
- Revenue aggregated by route for chart visualization

Revenue, operating expenses, and profit are calculated using completed trips only.

**Profit = Total Revenue − Total Operating Expenses**

## 5. Validation and Error Handling

Zod validates request payloads before database operations. Validation includes trip dates, required text fields, passenger counts, financial amounts, and permitted statuses.

The API returns appropriate HTTP status codes for common outcomes:

- `400 Bad Request` for invalid input
- `401 Unauthorized` for missing or invalid authentication
- `403 Forbidden` for insufficient permissions
- `404 Not Found` for missing records
- `500 Internal Server Error` for unexpected server failures

Error responses avoid exposing stack traces or sensitive configuration details to clients.

## 6. Testing

Manual testing covered authentication, role permissions, trip creation, status updates, filtering, database persistence, input validation, error responses, and dashboard calculations.

Both Admin and Viewer accounts were tested. Viewer write requests and unauthenticated protected requests were verified to be rejected.

The project does not currently have an automated test suite configured.

## 7. Trade-offs and Limitations

- JWTs are stored in browser `sessionStorage` for this assessment. A production deployment should consider HTTP-only cookies and additional security protections.
- Testing is currently manual rather than automated.
- The application is designed as a focused technical assessment rather than a complete production transportation-management system.

## 8. AI Assistance and Development Process

### AI Tools Used

- **OpenAI:** Used for technical guidance, implementation suggestions, debugging, code review, input-validation review, and documentation support.
- **Claude (Anthropic):** Used as an additional AI development assistant for technical guidance and problem-solving during the assessment.

AI-generated suggestions were evaluated against the project's requirements and existing implementation. Suggested changes were tested before being incorporated into the application.

### Example of an AI-Assisted Issue and Fix

During frontend development, initializing a date field with `new Date()` caused a hydration mismatch between server-rendered and client-rendered output in Next.js.

The issue was addressed by initializing the field with an empty value and setting the date after the component mounted. This prevented the initial rendered output from differing between the server and browser.

### Verification

The application was manually tested for authentication, role-based access, trip creation, status updates, filtering, data persistence, input validation, error handling, and dashboard functionality.

AI assistance supported the development process, while implementation decisions and verification remained part of the development workflow.

## 9. Conclusion

The application demonstrates a full-stack transportation dashboard with persistent PostgreSQL data, JWT authentication, role-based authorization, input validation, trip management, and dashboard analytics.

The implementation was manually tested against the core functional and access-control requirements of the assessment.
