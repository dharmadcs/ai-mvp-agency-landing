# Frontend Guidelines for AI MVP Agency Landing

This document outlines the frontend setup, design principles, and technologies for your AI MVP agency landing page. By following these guidelines, anyone on the team—regardless of technical background—can understand how the frontend is structured, styled, and maintained.

## 1. Frontend Architecture

**Framework and Languages**
- We use **Next.js** with the **App Router**, powered by **TypeScript**. Next.js handles page routing, server-side rendering, and static site generation under the hood. TypeScript adds type safety to catch errors early.

**Key Libraries**
- **Tailwind CSS**: A utility-first styling framework that keeps our styles consistent and easy to manage.
- **shadcn/ui**: A headless component library (buttons, inputs, menus) styled via Tailwind. It gives us building blocks without forcing a look-and-feel.
- **Drizzle ORM**: A type-safe interface for database interactions, adapted here for SQLite. It ensures data you store matches your schema.
- **Better Auth**: Built-in authentication scaffolding (optional for the landing page) for future client portals.
- **Framer Motion** and **React Three Fiber** (to be added): For advanced animations and 3D content, respectively.

**Scalability, Maintainability, Performance**
- Pages, components, and database logic are separated into `/app`, `/components`, and `/db` folders. This clean structure makes it easy to add or remove features without breaking existing code.
- Next.js’s code splitting and server-side rendering help keep load times fast, even as the site grows.
- Tailwind’s utility classes and headless components reduce CSS bloat and duplication.

## 2. Design Principles

**Usability**
- Simple, clear navigation (a responsive navbar linking to page sections).
- Readable text sizes and clear call-to-action buttons.

**Accessibility**
- Follow WCAG standards: high-contrast text, meaningful alt text on images, keyboard navigation.
- Use ARIA roles and properties where necessary (for dropdowns, modals).

**Responsiveness**
- Mobile-first approach: layouts adapt from small screens up to desktop.
- Flexbox and CSS Grid (via Tailwind utilities) ensure components resize gracefully.

**Consistency**
- A unified style guide (colors, typography, spacing) keeps the look-and-feel cohesive across all sections.

## 3. Styling and Theming

**Styling Approach**
- We follow a **utility-first** approach using **Tailwind CSS**. Instead of writing long CSS files, we apply small, reusable classes directly in our JSX.
- No additional CSS frameworks or preprocessors are needed.

**Theming**
- **Light and Dark Modes**: Managed by a `ThemeProvider` with Tailwind’s dark mode classes (`dark:` prefix). Users can toggle between themes, and components adapt automatically.

**Visual Style**
- Overall style: **Modern flat design** with subtle gradients, minimal shadows, and clean lines—similar to Linear’s aesthetic.

**Color Palette**
- Primary: #4F46E5 (Indigo)
- Secondary: #2563EB (Blue)
- Accent: #9333EA (Purple)
- Neutral Light: #F9FAFB (Off-white)
- Neutral Dark: #111827 (Dark gray)
- Success: #10B981 (Green)
- Error: #EF4444 (Red)
- Warning: #F59E0B (Amber)

**Typography**
- Font: **Inter**, a clean and versatile typeface.
- We use system font fallbacks for performance and broad support.

## 4. Component Structure

**Organization**
- `/components/ui/`: Reusable building blocks from shadcn/ui (Buttons, Inputs, Menus).
- `/components/site-header.tsx`: The responsive navbar.
- `/components/hero-section.tsx`, `services-section.tsx`, `pricing-section.tsx`, `contact-form.tsx`, `site-footer.tsx`: Feature sections you will build and customize.

**Reusability**
- Each component lives in its own file and accepts props for configuration (e.g., headings, images, button text).
- Shared utilities (colors, font sizes) come from Tailwind’s `tailwind.config.js` theme settings.

**Benefits of Component-Based Architecture**
- Encapsulation: Each piece of UI manages its own layout, style, and behavior.
- Easy updates: Change a button style in one place and it updates everywhere.
- Better collaboration: Designers and developers can work on individual components independently.

## 5. State Management

**Local State**
- Use React’s built-in `useState` and `useEffect` for form inputs, animations, and small interactions.

**Global State & Context**
- A React **Context** is used for theme (light/dark) toggling.
- No heavy state library needed for this landing page; context and local state cover our needs.

**Data Fetching and Persistence**
- Contact form submits data via a POST request to an API route (`/app/api/contact/route.ts`) that uses Drizzle ORM to save records.
- We rely on Next.js’s built-in API routes rather than an external server.

## 6. Routing and Navigation

**Next.js App Router**
- File-based routing means any file in `/app` (like `page.tsx` or nested folders) becomes a route.
- Link between sections with anchor tags (`<a href="#services">`) or Next.js’s `<Link>` for internal navigation.

**Layout**
- The `layout.tsx` file wraps all pages with shared elements (header, footer, metadata).
- Consistent layout ensures the navbar and footer appear on every page.

## 7. Performance Optimization

**Built-In Optimizations**
- **Server-Side Rendering (SSR)**: Delivers fully rendered pages to the browser, improving first paint.
- **Code Splitting**: Next.js splits your code automatically so users download only what they need.

**Lazy Loading and Dynamic Imports**
- Load heavy components (e.g., 3D scenes with React Three Fiber) only when they scroll into view using dynamic imports (`next/dynamic`).

**Image and Asset Optimization**
- Use Next.js’s `<Image>` component for automatic resizing and format selection.
- Compress 3D models (e.g., Draco compression) before including them.

**Caching and CDN**
- Deploy static assets (JS, CSS, images) to a CDN for faster global delivery.
- Set appropriate cache headers for images and other static files.

## 8. Testing and Quality Assurance

**Unit Tests**
- **Jest** + **React Testing Library** for testing individual components and hooks (e.g., form validation, button clicks).

**Integration Tests**
- Combine multiple components (e.g., `ContactForm` + API route) to ensure they work together.

**End-to-End (E2E) Tests**
- **Playwright** or **Cypress** to simulate real user flows (filling out the form, clicking navigation links).

**Linting and Formatting**
- **ESLint** (with the Next.js and TypeScript presets) enforces code quality.
- **Prettier** ensures consistent formatting across the codebase.

**Continuous Integration (CI)**
- Run tests, linting, and type checks on every pull request using GitHub Actions or a similar CI service.

## 9. Conclusion and Overall Frontend Summary

This frontend setup provides a modern, scalable foundation for your AI agency landing page. By leveraging Next.js, Tailwind CSS, and shadcn/ui, you get a clean code structure, fast performance, and pixel-perfect control over design. Simple state management and built-in API routes make data handling straightforward, while testing tools keep the code reliable. Finally, future enhancements—like advanced animations with Framer Motion and immersive 3D scenes with React Three Fiber—fit naturally into this architecture.

With these guidelines, your team can confidently build and maintain a high-quality, visually engaging landing page that aligns with your project goals and delivers an excellent user experience.