# Tech Stack Document for AI MVP Agency Landing

This document explains, in everyday language, the main technology choices behind your AI Agency landing page starter template. It shows what tools are used, why they were picked, and how they work together to give you a fast, flexible, and modern web experience.

## Frontend Technologies

These are the tools that build everything you see and interact with on the page:

- **Next.js (App Router)**
  • A framework on top of React that handles page routing and server-side rendering.  
  • Benefits: Fast page loads, built-in routing, and easy setup for both small landing pages and larger apps.

- **TypeScript**
  • A superset of JavaScript that adds type safety.  
  • Benefits: Catches errors early, improves code readability, and makes long-term maintenance easier.

- **Tailwind CSS**
  • A utility-first styling library that lets you apply design directly in your components.  
  • Benefits: Rapid styling, consistent design system, and full control over your look-and-feel (perfect for a ‘Linear-like’ aesthetic).

- **shadcn/ui**
  • A headless component library built for Tailwind.  
  • Benefits: Provides basic, unstyled building blocks (buttons, inputs, dialogs) so you can craft your own custom styles without fighting pre-made themes.

- **Framer Motion**
  • A library for creating smooth, professional animations in React.  
  • Benefits: Easy-to-use API for hero section transitions, button hover effects, and more—no need to write complex CSS keyframes by hand.

- **React Three Fiber & @react-three/drei**
  • A React renderer for Three.js plus useful helpers.  
  • Benefits: Allows you to integrate interactive 3D models and scenes into your Services section, giving your page a cutting-edge feel.

## Backend Technologies

These tools work behind the scenes to handle data, storage, and any server logic:

- **Next.js API Routes**
  • Built-in way to create server endpoints in the same codebase as your frontend.  
  • Benefits: Handle form submissions, run database queries, and keep server code organized.

- **Drizzle ORM**
  • A lightweight, type-safe way to interact with your database.  
  • Benefits: Define your tables in code, get compile-time checks, and avoid common database mistakes.

- **SQLite (via better-sqlite3 driver)**
  • A file-based database perfect for small-to-medium projects.  
  • Benefits: Easy setup (no separate database server), fast reads/writes for landing-page form submissions, and low maintenance.

- **Zod (recommended)**
  • A schema validation library for TypeScript.  
  • Benefits: Ensures incoming form data matches expected formats before saving to the database.

- **Better Auth (optional)**
  • A pre-built authentication system included in the starter.  
  • Benefits: Secure user registration and login if you choose to expand the project into a client portal later.

## Infrastructure and Deployment

How the project is hosted, tracked, and updated:

- **Git & GitHub (or similar)**
  • Version control and code collaboration platform.  
  • Benefits: Keeps track of every change, allows multiple developers to work together, and maintains a history you can roll back to.

- **Vercel (recommended)**
  • The platform created by the Next.js team for hosting your app with zero configuration.  
  • Benefits: Automatic deployments on every push, built-in SSL, and global CDN for fast load times.

- **CI/CD Pipeline (e.g., GitHub Actions)**
  • Automates testing and deployment whenever you push new code.  
  • Benefits: Catches broken builds early, ensures only tested code goes live, and accelerates release cycles.

- **Environment Variables (.env file)**
  • Stores sensitive data (like database paths or API keys) outside your code.  
  • Benefits: Keeps secrets safe and lets you switch settings between development and production easily.

## Third-Party Integrations

Additional services that plug into your project:

- **Better Auth**
  • Handles user signup, login, and session management.  
  • Benefit: Ready-made security layer if you need users to sign in.

- **Potential Analytics (future)**
  • You can add services like Google Analytics or Plausible to track visitor behavior.  
  • Benefit: Data-driven insights into how users interact with your landing page.

## Security and Performance Considerations

How we keep data safe and the page running smoothly:

- **Authentication & Data Protection**
  • Use secure cookies/sessions from Better Auth (if enabled).  
  • Keep API routes private unless explicitly made public.  
  • Store credentials and secrets in environment variables, not in Git.

- **Input Validation with Zod**
  • Validates form submissions on the server before they reach the database.  
  • Prevents malformed or malicious data from being stored.

- **Type Safety (TypeScript & Drizzle)**
  • Reduces runtime errors by catching issues at compile time.  
  • Ensures database operations match your schema exactly.

- **Performance Optimizations**
  • Lazy-load heavy 3D components so they only load when a user scrolls to that section.  
  • Compress 3D models (e.g., Draco compression) to reduce download size.  
  • Leverage Next.js image optimization for any photos or graphics.

## Conclusion and Overall Tech Stack Summary

Your AI MVP Agency Landing page starter uses a modern, well-balanced set of technologies that:

- Prioritize **developer productivity** (Next.js, TypeScript, Tailwind CSS).  
- Ensure **design flexibility** (shadcn/ui, Framer Motion).  
- Provide **interactive 3D experiences** (React Three Fiber).  
- Offer a **simple, reliable backend** (Next.js API routes, Drizzle ORM, SQLite).  
- Make **deployment a breeze** (Vercel, GitHub Actions, environment variables).  
- Keep things **secure and performant** (Zod validation, type safety, lazy loading).

This stack aligns with your goals for a clean, modern landing page with advanced animations, a dynamic services section, a pricing table, and a fully functional contact form. Each choice has been made to save you time on setup, give you maximum flexibility in design, and ensure a seamless experience for both you and your users.