# Project Requirements Document (PRD)

## 1. Project Overview

We are building a modern, high-impact landing page for an AI MVP agency. This Next.js starter template will be customized into a sleek, single-page site that clearly communicates your AI services, pricing tiers, and invites potential clients to reach out via a contact form. The design will lean on a clean, Linear-inspired aesthetic, with bold typography, ample white space, and smooth animations to keep visitors engaged.

The main purpose is to launch quickly with a polished, professional presence that highlights your agency’s value proposition. Key success criteria include a visually captivating hero section, an immersive 3D-driven services showcase, a dynamic pricing table, and a reliable contact form backed by a lightweight SQLite database. The MVP will exclude user accounts and dashboards, focusing solely on gathering leads and presenting your offerings.

## 2. In-Scope vs. Out-of-Scope

In-Scope (Version 1.0):
- Hero Section with advanced Framer Motion animations and headline copy
- Interactive Services Section powered by React Three Fiber 3D models
- Pricing Section with customizable plan tiers and highlight states
- Contact Form component that submits inquiries to a SQLite database via Drizzle ORM
- Responsive Navbar linking to each page section
- Site Footer with social links and copyright notice
- Styling with Tailwind CSS and headless `shadcn/ui` components
- Next.js App Router structure in TypeScript
- API route at `/api/contact` with server-side validation (using Zod) and data persistence

Out-of-Scope (Planned for Later Phases):
- User authentication or registration flows
- Protected client dashboard or member area
- Advanced marketing integrations (e.g., email drip campaigns)
- CMS or dynamic content editing UI
- Multi-page routing beyond the single landing page sections

## 3. User Flow

When a visitor lands on the agency’s URL, they immediately see the Hero Section: a compelling headline, subheading, and a visually engaging animation that grabs their attention. The top navigation bar remains sticky, allowing them to jump to different sections at any time. As they scroll down, they pass through the 3D-enhanced Services Section where interactive models illustrate key offerings.

Continuing, users encounter the Pricing Section where plan tiers are laid out in a clean, easy-to-compare layout. Each plan highlights features and includes a clear call-to-action. Finally, the user reaches the Contact Form at the bottom. They fill in their name, email, and message, then hit "Submit." Behind the scenes, a POST request goes to the `/api/contact` endpoint, validates the input, stores it in the SQLite database, and displays a success or error message.

## 4. Core Features

- **HeroSection Component**: Full-width banner with headline, subheadline, and motion-based entrance/hover effects (Framer Motion).
- **ServicesSection Component**: Interactive 3D scene using React Three Fiber; models animate on scroll or hover.
- **PricingSection Component**: Responsive pricing cards, highlight popular plan, toggle between monthly/yearly.
- **ContactForm Component**: Text inputs for name, email, message; client-side validation; POST to `/api/contact`.
- **Contact API Route**: `/app/api/contact/route.ts` handles `POST`, uses Zod for validation, inserts into SQLite via Drizzle ORM, returns JSON status.
- **Navbar Component**: Responsive header with links to `#hero`, `#services`, `#pricing`, `#contact`.
- **Footer Component**: Social icons, copyright text, consistent across mobile/desktop.

## 5. Tech Stack & Tools

Frontend:
- Next.js (App Router) with TypeScript
- React & React DOM
- Tailwind CSS for utility-first styling
- shadcn/ui for unstyled, accessible UI primitives
- Framer Motion for animations
- React Three Fiber (`@react-three/fiber`) and drei (`@react-three/drei`) for 3D

Backend & Data:
- Node.js (v18+)
- Drizzle ORM with better-sqlite3 driver for SQLite database
- Zod for request body validation
- Next.js API Routes for serverless functions

Dev Tools & IDE:
- VS Code (or any modern IDE)
- Extensions: ESLint, Prettier, Tailwind CSS IntelliSense
- Optional AI assistant plugin: Windsurf or Cursor

## 6. Non-Functional Requirements

- **Performance**: First Contentful Paint (FCP) under 1.5s on 3G; keep JS bundle < 200 KB gzip
- **Security**: Sanitize and validate all form inputs; no open redirects or injection vectors
- **Reliability**: API route success rate ≥ 99%; handle DB file locks gracefully
- **Accessibility**: WCAG 2.1 AA compliance; keyboard focus states; ARIA labels on form fields
- **Responsiveness**: Layout adapts from 320px to 4K resolutions fluidly
- **Usability**: Clear CTA buttons; form error states and success confirmation

## 7. Constraints & Assumptions

- The site is static-first but uses serverless API routes for contact form
- SQLite is appropriate for low-to-medium traffic; no heavy concurrency expected
- Better-sqlite3 library is compatible with the deployment platform
- Environment variables (e.g., DATABASE_URL) will be set in `.env`
- No third-party auth or user sessions required initially
- 3D assets are optimized and under 1 MB each

## 8. Known Issues & Potential Pitfalls

- **3D Performance**: Large models can slow down rendering on low-end devices. Mitigation: use Draco compression, lazy load with React.lazy or dynamic imports.
- **SQLite Concurrency**: Simultaneous writes can lock the DB. Mitigation: queue writes or switch to a managed DB if scale demands.
- **Form Spam**: Without CAPTCHA, bots could submit junk. Mitigation: add honeypot field or lightweight CAPTCHA later.
- **Bundle Size**: Framer Motion and Three.js can bloat JS. Mitigation: use code splitting and tree shaking.
- **Cross-Browser Animations**: Some CSS or motion APIs vary. Mitigation: test on major browsers and provide fallbacks.

---

This PRD captures all the essentials needed for an AI model to generate subsequent technical documents, ensuring no ambiguity in features, tech choices, or user flows. All future architecture, styling, and dev guidelines can be derived directly from this reference.