# Project instructions

## Project

This is a Vite, React 19, TypeScript, and Tailwind reminder application.

- Server state uses TanStack Query.
- Routes are React Router route components under `src/screens/`.
- API modules live under `src/services/`.
- Shared domain types live in `src/types/index.ts`.
- Reusable UI components live in `src/components/ui/`.
- HTTP behavior and authentication are handled by `src/lib/request.ts`.

## Development conventions

- Keep changes focused and follow existing component and service patterns.
- Use the existing UI components before creating replacements.
- Put API calls in `src/services/` and shared types in `src/types/`.
- Never expose secrets or model API keys in Vite environment variables or React code.
- Use structured API responses and existing error handling helpers.
- Add or update focused tests when the project gains a test setup.

## Validation

After substantive changes, run:

```powershell
npm run build
npm run lint
```

Do not start broad refactors unless they are necessary for the requested change.
