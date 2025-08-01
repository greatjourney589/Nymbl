# NYMBL Tech Assessment (Kyle Wang)

A modern React + TypeScript front-end app with Tailwind CSS, AG Grid, React Router v7, React Query, Zustand, and MSW for full CRUD with mocked APIs.

## Features

- React Router v7 with data loaders/actions
- Tailwind CSS for styling
- AG Grid for advanced tables (sorting, filtering, pagination)
- Modal-based CRUD (Create, Read, Update, Delete)
- Mocked API with MSW (in-memory, simulates errors)
- State management with React Query and Zustand
- Strict TypeScript (noImplicitAny, strictNullChecks)
- Storybook for UI components
- Unit tests with Jest + React Testing Library
- CI workflow (lint, type-check, test, coverage)

## Getting Started

### 1. Clone & Install

```sh
npm install
```

### 2. Run the App (with Mock API)

```sh
npm run dev
```

- The MSW mock server starts automatically in development.

### 3. Lint, Type-Check, and Test

```sh
npm run lint
npm run type-check
npm test
```

### 4. Storybook

```sh
npm install -g storybook@7.6.15
npm run storybook
```

### 5. Build for Production

```sh
npm run build
```

## Folder Structure

- `src/features/` — Feature modules (orders, customers, dashboard)
- `src/api/` — API contracts and fetchers
- `src/mocks/` — Mock data and MSW handlers
- `src/state/` — Zustand stores
- `src/layouts/` — Layout components (sidebar)
- `src/pages/` — Route components
- `src/components/` — Shared UI components
- `src/stories/` — Storybook stories

## Mock API

- Uses [MSW](https://mswjs.io/) for intercepting `/api/orders` and `/api/customers` endpoints.
- Data is in-memory and resets on reload.
- Simulates errors for invalid requests.

## TypeScript

- Strict mode enabled: `noImplicitAny`, `strictNullChecks`, etc.
- All API contracts and state are fully typed.

## CI/CD

- See `.github/workflows/ci.yml` for lint, type-check, and test coverage enforcement.

## Author

Kyle Wang

---

For more details, see [STYLE_GUIDE.md](./STYLE_GUIDE.md).
