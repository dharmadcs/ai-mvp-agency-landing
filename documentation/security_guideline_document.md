# Security Guidelines for ai-mvp-agency-landing

This document provides a comprehensive set of security best practices specifically tailored for the **ai-mvp-agency-landing** Next.js application. It draws on core security principles—Security by Design, Least Privilege, Defense in Depth, and Fail Securely—to ensure this starter template remains robust, maintainable, and resilient against common threats.

---

## 1. Secure Design & Architecture

- **Security by Design**: Integrate security at every phase. When adding new components (HeroSection, ServicesSection, PricingSection, ContactForm, etc.), evaluate and document potential threats (e.g., XSS, injection) before implementation.
- **Least Privilege**: Run your Next.js server, database connection, and deployment pipelines with only the permissions they need. For example:
  - The SQLite file used for contact submissions should be owned by an unprivileged application user.
  - API routes (`/api/contact`) should only have write access to the specific table schema, not to the entire filesystem or other tables.
- **Defense in Depth**: Layer security controls:
  - At the application layer (input validation, output encoding).
  - At the transport layer (HTTPS/TLS).
  - At the infrastructure layer (firewalls, VPC rules, deployment environment restrictions).

---

## 2. Authentication & Access Control

Although initial landing pages are public, the codebase includes Better Auth and a dashboard scaffold. If you re-enable or extend these features:

- Enforce strong password policies (minimum length, complexity) and use **Argon2** or **bcrypt** with unique salts.
- Securely store session tokens in cookies with `HttpOnly`, `Secure`, and `SameSite=Strict` attributes. Regenerate cookies after privilege changes to prevent fixation.
- If you adopt JWTs in future client portals:
  - Use strong signing algorithms (RS256 or HS512—avoid `none`).
  - Validate `exp`, `iat`, and audience (`aud`) claims.
  - Rotate signing keys and store them in a secrets manager (e.g., AWS Secrets Manager).
- Implement Role-Based Access Control (RBAC) on the server side for routes like `/app/dashboard`. Never trust client-side role checks alone.
- For high-value operations, consider adding Multi-Factor Authentication (MFA) via TOTP or SMS-based one-time codes.

---

## 3. Input Validation & Output Encoding

### Contact Form & API Route
- **Server-Side Validation**: Use a schema validation library such as **Zod** or **Yup** in `/app/api/contact/route.ts`. Validate all incoming fields (`name`, `email`, `message`) to enforce:
  - Expected data types (strings).
  - Length constraints (e.g., `name` ≤ 100 chars, `message` ≤ 1000 chars).
  - Email format.
- **Output Encoding**: If you ever echo back user input (e.g., confirmation pages), apply context-aware HTML encoding to prevent XSS.

### Preventing Injection
- **Drizzle ORM**: Continue to rely on Drizzle’s parameterized queries to eliminate SQL injection risks. Do not construct raw SQL strings with user data.
- **No Shell/Command Execution**: Avoid `child_process` or other server-side shell invocations with user-supplied data.

### Cross-Site Scripting (XSS)
- Sanitize any rich text from users with a library like **DOMPurify** before rendering in React (if applicable).
- Define a strict **Content Security Policy (CSP)** header to disallow inline scripts/styles and only load trusted sources:
  ```
  Content-Security-Policy: 
    default-src 'self';
    script-src 'self';
    style-src 'self' 'nonce-<random>' https://cdn.tailwindcss.com;
    img-src 'self' data: https://your-3d-cdn.com;
    frame-ancestors 'none';
  ```

---

## 4. Data Protection & Privacy

- **Encryption In Transit**: Serve the site and all API endpoints over HTTPS (TLS 1.2+). Redirect HTTP to HTTPS at the CDN/load balancer level.
- **Encryption At Rest**: While SQLite encrypts the database file only via OS-level disk encryption, consider:
  - Storing the database on encrypted volumes (e.g., AWS EBS with KMS keys).
  - For more sensitive data, migrating to a managed database offering built-in encryption (e.g., AWS RDS).
- **Secrets Management**:
  - Do **not** commit `.env` files to source control. Use environment variable injection in your deployment platform (Vercel, Netlify).
  - For API keys and database credentials, integrate with a dedicated secrets store (e.g., Azure Key Vault, AWS Secrets Manager).
- **Logging & Monitoring**:
  - Mask or omit PII in logs. e.g., log submission events but never store full email or message content in plaintext logs.
  - Integrate an intrusion detection / application monitoring tool (e.g., Sentry, Datadog) to capture errors without revealing stack traces to the user.

---

## 5. API & Service Security

- **Rate Limiting**: Protect `/api/contact` from spam by implementing per-IP rate limits (e.g., 5 submissions per hour) using middleware (Redis or in-memory store).
- **Throttling & Captcha**: Optionally add a CAPTCHA or honeypot field to mitigate bot submissions.
- **CORS**: Configure CORS only if you plan to consume your own API from a separate domain. Restrict `Access-Control-Allow-Origin` to your landing page domain.
- **HTTP Methods**: Enforce `POST` only on `/api/contact`, reject other verbs with `405 Method Not Allowed`.
- **Versioning**: Although this is a single-purpose endpoint, plan for future API versioning (e.g., `/api/v1/contact`).

---

## 6. Web Application Security Hygiene

- **Anti-CSRF**: For state-changing client requests (if you later integrate login or user dashboards), add a synchronizer token or double-submit cookie pattern.
- **Security Headers**: In `next.config.js` or via middleware, set:
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY` (or use CSP `frame-ancestors`)
  - `Referrer-Policy: strict-origin-when-cross-origin`
- **Secure Cookies**: For any cookies you set (e.g., session), always use `Secure; HttpOnly; SameSite=Strict`.
- **Subresource Integrity (SRI)**: When loading external scripts (e.g., Tailwind CDN), include an integrity hash.
- **Client-Side Storage**: Avoid storing sensitive tokens in `localStorage` or `sessionStorage`.

---

## 7. Infrastructure & Configuration Management

- **Hardened Deployment**:
  - Disable directory listing and unnecessary HTTP methods on your host.
  - Limit open ports to 80/443 only.
  - Disable SSH password authentication; use key pairs or short-lived certificates.
- **Environment Separation**: Maintain distinct dev, staging, and production environments. Use separate databases and secrets.
- **Patch Management**: Keep Next.js, Node.js, Drizzle ORM, Framer Motion, React Three Fiber, and all dependencies up to date. Monitor CVE feeds.
- **Disable Debugging in Production**: Ensure `NODE_ENV=production`. Remove or guard any verbose error pages.
- **File Permissions**: Lock down file permissions so that only the application user can read/write the SQLite database and code files.

---

## 8. Dependency Management

- **Lockfiles**: Commit `package-lock.json` or `yarn.lock` to enforce deterministic builds.
- **SCA Scanning**: Integrate a software composition analysis tool (e.g., GitHub Dependabot, Snyk) to detect vulnerable packages.
- **Minimal Footprint**: Only install necessary libraries. For instance, avoid bundling unused Drizzle drivers or large 3D assets in the initial build.
- **Third-Party Reviews**: Vet animations (Framer Motion), 3D libraries (@react-three/fiber), and UI component packages (shadcn/ui) for active maintenance and known issues.

---

## 9. Actionable Next Steps

1. **Implement Server-Side Validation**: Add Zod schemas in `/app/api/contact/route.ts`.
2. **Configure Secure Headers**: Use Next.js `headers()` API in `next.config.js` or edge middleware.
3. **Rate Limiting**: Introduce Redis-based or in-memory throttling middleware for `/api/contact`.
4. **CSP & SRI**: Define a strict CSP and include SRI on any third-party asset.
5. **Secrets Management**: Move env variables into your cloud provider’s secret store.
6. **SCA Integration**: Enable Dependabot or equivalent to monitor dependencies.
7. **Automated Testing**: Write unit and integration tests for form validation and API error handling—failing securely on invalid input.
8. **Production Hardening**: Validate file permissions and disable debug features before first production release.

---

By following these guidelines, the **ai-mvp-agency-landing** application will adhere to industry-standard security practices, ensuring your AI MVP agency’s landing page—and any future extensions—remain both visually stunning and robustly protected.

*This document should be revisited and updated regularly as new features are added, dependencies change, and threat landscapes evolve.*