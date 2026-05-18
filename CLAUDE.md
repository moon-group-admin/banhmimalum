## Project
banhmimalum — client site for shop at the Prague Vietnameese market that is called Sapa. 

## Stack
- Vue 3 + <script setup> + Composition API
- TypeScript strict mode
- Vite
- Pinia for state
- Vue Router
- TanStack Query (vue-query) for server state
- Axios for HTTP
- Tailwind CSS
- Vitest + Playwright

## Architecture
- Feature-based folder structure under src/features/
- Each feature owns: components/, composables/, api/, store.ts, types.ts
- Cross-cutting code lives in src/composables, src/services, src/stores
- Path alias: @/ → src/

## Conventions
- <script setup lang="ts"> only — no Options API
- Components: PascalCase filenames, kebab-case in templates
- Composables: use* prefix, return reactive refs
- No `any`. Prefer `unknown` + narrowing.
- Props typed via defineProps<{ ... }>(), emits via defineEmits<{ ... }>()
- No direct axios calls in components — go through features/*/api/
- All API URLs from import.meta.env.VITE_*
- Errors handled in HTTP interceptor + surfaced via toast composable

## Commands
- npm run dev
- npm run build
- npm run preview
- npm run lint
- npm run test
- npm run test:e2e

## Design System
[paste your Claude Design tokens — colors, fonts, spacing, radius]

## API
- Base URL: import.meta.env.VITE_API_BASE_URL
- Auth: [Bearer token / cookie / not yet decided]
- All responses follow shape: { data, error, meta }  [adjust to your API]