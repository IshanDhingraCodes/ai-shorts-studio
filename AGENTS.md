<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Agent Coding Conventions & Rules

All AI coding assistants and agents working in this repository MUST strictly follow the rules outlined below as well as the skill guidelines defined in `.agents/`:

1. **Next.js 16 Rules & Conventions:**
   - **Proxy over Middleware:** Use `proxy.ts` (or `proxy.js`) instead of legacy `middleware.ts`. In Next.js 16, request proxying and middleware functionality are handled via `proxy`.
   - **Async APIs:** Always `await` asynchronous APIs including `params`, `searchParams`, `cookies()`, and `headers()`.
   - **Documentation:** Always consult the official docs in `node_modules/next/dist/docs/` before implementing framework-level features or APIs.

2. **Skill Rules Compliance:**
   - Always follow the specialized skill rules and best practices defined in `.agents/skills/` (e.g. `next-best-practices`, `prisma-upgrade-v7`).

3. **Form Validation & Zod Schemas:**
   - Every form in the application MUST use Zod validation schemas.
   - All Zod schemas must be organized in a dedicated validation module/folder (e.g., `lib/validations/` or `validations/`).

4. **React Hook Form & Zod Resolvers:**
   - Always use `@hookform/resolvers/zod` (`zodResolver`) when connecting Zod validation schemas to React Hook Form.

5. **UI Design, Consistency & Aesthetics:**
   - Every interface MUST be professional, modern, sleek, and clean with high aesthetic quality.
   - Maintain strict visual consistency across the entire application by reusing the defined design system, tokens, layout patterns, and typography (`globals.css`).
   - Use components from `shadcn/ui` (`@/components/ui/*`) for all frontend UI elements.
   - Always use `cursor-pointer` for all buttons, interactive elements, and clickable components.

6. **TypeScript Types & Interfaces:**
   - Create separate types or interface files/directories (e.g., `@/types/` or `types.ts`) for all TypeScript definitions instead of declaring complex types inline inside component files.

7. **State Management (Zustand):**
   - Use **Zustand** for all client-side global state management (e.g., active channel selection, dashboard filters, queue progress monitoring, modal states).
   - Organize all Zustand stores inside a dedicated stores directory (e.g., `@/lib/stores/` or `@/stores/`).

8. **Data Optimization & Reactive UI:**
   - Optimize data fetching and state updates to prevent unnecessary re-renders (leverage React Server Components, fine-grained Zustand selectors, and Suspense boundaries).
   - Ensure all data mutations and state transitions accurately reflect changes in real-time across the UI with clear feedback (optimistic updates, skeleton loaders, toasts, and proper revalidation).

9. **Prisma 7.9 ORM Rules:**
   - **No `url` in `schema.prisma`:** The `datasource db` block in `schema.prisma` specifies only `provider` (do NOT add `url` in `schema.prisma`).
   - **`prisma.config.ts`:** Database connection for CLI/migrations is configured via `prisma.config.ts` using `defineConfig` and `env('DATABASE_URL')`.
   - **Driver Adapters:** Use `provider = "prisma-client"` with explicit `output = "../generated/prisma"`. Instantiate `PrismaClient` with `@prisma/adapter-pg` (`PrismaPg`).

10. **User-Friendly Notifications (Sonner Toast):**
    - Always use **Sonner** (`@/components/ui/sonner`) for toast notifications.
    - All success and error messages shown to the user MUST be user-friendly, clear, and non-technical. Never display raw stack traces, technical error objects, or backend error strings directly to the user.
