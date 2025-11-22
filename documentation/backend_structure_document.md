# Backend Structure Document

This document outlines the backend architecture, database setup, API design, hosting, infrastructure, security, and maintenance practices for the **ai-mvp-agency-landing** project. It’s written in everyday language so anyone can understand how the backend works.

## 1. Backend Architecture

Overall Architecture:

- Built on **Next.js** using the App Router and built-in API routes.
- Uses **TypeScript** for type safety and fewer runtime errors.
- Organizes code into three main areas:
  • `/app` for pages and API routes
  • `/components` for UI pieces and shared logic
  • `/db` for database connection and schema definitions

Design Patterns & Frameworks:

- **API Routes**: Next.js functions under `/app/api` handle HTTP requests (for example, the contact form submission).
- **ORM Layer**: Drizzle ORM acts as a middle layer between JavaScript and the database, ensuring queries match your TypeScript definitions.
- **Separation of Concerns**: UI, routing, and data logic are kept in separate folders, making the code easier to understand and extend.

Scalability, Maintainability & Performance:

- **Serverless Functions**: Each API route runs in its own lightweight environment, so traffic spikes can be spread across many instances.
- **Modular Code**: Adding or changing features (like more API routes or new database tables) won’t require reworking unrelated files.
- **Type Safety**: TypeScript and Drizzle ORM reduce bugs and speed up future changes.

## 2. Database Management

Technologies Used:

- **SQLite** (for data storage) via the `better-sqlite3` driver.
- **Drizzle ORM** for defining tables and running queries in a type-safe way.

Data Structure & Access:

- A single table (`contact_submissions`) holds messages from the landing-page contact form.
- The `/db/index.ts` file reads the `DATABASE_URL` environment variable (pointing to a `.sqlite` file) and initializes Drizzle.
- All reads and writes go through Drizzle’s API. This ensures your code always matches the defined schema and prevents SQL mistakes.

Data Management Practices:

- **Environment Variables**: The path to the SQLite file is stored in `.env` (e.g., `DATABASE_URL=./data/db.sqlite`).
- **Type-Safe Queries**: Drizzle’s generated types make sure you don’t accidentally read or write a wrong column.
- **Migration Ready**: If you outgrow SQLite, you can swap in PostgreSQL by changing a few connection settings and keeping the same Drizzle schema.

## 3. Database Schema

Human-Readable Overview:

- Table Name: **contact_submissions**
- Columns:
  • `id`: Unique identifier for each message
  • `name`: Sender’s name
  • `email`: Sender’s email address
  • `message`: The content of the inquiry
  • `created_at`: Timestamp when the message was received

SQL Definition (works in SQLite and PostgreSQL):

```sql
CREATE TABLE contact_submissions (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT    NOT NULL,
  email       TEXT    NOT NULL,
  message     TEXT    NOT NULL,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## 4. API Design and Endpoints

Approach:

- Follows a simple **RESTful** pattern.
- All backend communication happens over JSON.

Key Endpoint:

- **POST /api/contact**
  • Purpose: Receive form submissions from the landing page.
  • Input: JSON body with `name`, `email`, and `message`.
  • Process:
    1. Validate input (using a library like Zod).
    2. Insert a new row into `contact_submissions` via Drizzle.
    3. Return a success or error response.
  • Output: `{ success: true }` or an error description.

Possible Future Endpoints:

- **GET /api/contact**: Retrieve all submissions (protected).
- **GET /api/health**: Simple health check for uptime monitoring.

## 5. Hosting Solutions

Chosen Environment:

- **Vercel** (the platform made by the creators of Next.js)

Benefits:

- **Zero Configuration**: Deploy your Next.js app directly from GitHub with one click.
- **Auto Scaling**: Serverless functions automatically scale to handle traffic spikes.
- **Global Edge Network**: Static assets and responses are cached worldwide for fast page loads.
- **Built-In CI/CD**: Every commit triggers a fresh build and deployment, making updates painless.

Alternative for Production-Grade Database:

- While SQLite is perfect for small projects, you can switch to a managed **PostgreSQL** service (e.g., Vercel Postgres, PlanetScale, or AWS RDS) with minimal code changes.

## 6. Infrastructure Components

Load Balancing & Routing:

- Handled automatically by Vercel’s edge network—no manual configuration needed.

Caching & CDN:

- **Automatic Asset Caching**: CSS, JavaScript bundles, and images live on Vercel’s CDN.
- **ISR (Incremental Static Regeneration)**: Although mainly used for pages, it can be extended to cache API responses if needed.

Local Caching (Optional):

- You could add a Redis or in-memory cache for frequently accessed data (not used in the MVP).

Static File Storage:

- The SQLite file sits on Vercel’s read/write filesystem during each function invocation. For more stable storage, consider using an external database or object store.

## 7. Security Measures

Authentication & Authorization:

- This landing-page MVP doesn’t require user accounts. However, the starter kit includes **Better Auth**, which can be enabled later for protected routes.

Input Validation:

- **Zod** (or a similar schema validation library) ensures only valid data enters your database.

Transport Security:

- All traffic over HTTPS by default on Vercel.

Secrets Management:

- Sensitive data (like the database URL) lives in environment variables—never in source control.

Rate Limiting & Abuse Prevention (Optional):

- Can be added via middleware or third-party services (e.g., Cloudflare Rate Limiting).

Encryption at Rest:

- While SQLite files aren’t encrypted by default, you can move to an encrypted database service if needed.

## 8. Monitoring and Maintenance

Logging & Error Tracking:

- Use `console` logs for basic debugging.
- Integrate with **Sentry** or **LogRocket** for real-time error alerts and performance monitoring.

Health Checks:

- Implement a lightweight `/api/health` endpoint to let uptime services (like UptimeRobot) ping your app.

Automated Backups:

- If you migrate to PostgreSQL, configure daily backups via your database host.

Dependency Updates:

- Use tools like **Dependabot** or **Renovate** to keep libraries—Next.js, Drizzle, and others—up to date.

## 9. Conclusion and Overall Backend Summary

The backend for **ai-mvp-agency-landing** is built on a modern, serverless-friendly stack that balances simplicity and power. Key highlights:

- **Next.js API routes** provide a straightforward way to handle form submissions.
- **Drizzle ORM + SQLite** delivers a type-safe, zero-extra-configuration database experience for MVPs.
- **Vercel hosting** offers global performance, automatic scaling, and seamless deployments.
- **Security and monitoring** practices safeguard data and keep the system healthy.

This setup meets the project’s goals by giving you a reliable contact form backend that’s easy to maintain, extend, and migrate to more robust services as your needs grow.