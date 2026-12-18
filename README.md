# LocalServ - Final Phase (React + JSON Web Server + Testing)

A marketplace for verified local home services. Built with React, React Router, Context API, Redux Toolkit, a **JSON Web Server (`json-server`)** REST API backend, automatic offline fallback mock data, Light/Dark theme support, and Vitest automated tests.

## Run

```bash
npm install
npm run server     # starts JSON Web Server REST API at http://localhost:3001
npm run dev        # opens http://localhost:5173
npm run dev:full   # runs both JSON server and Vite dev server together
npm test           # runs Vitest unit + integration + UI tests
npm run lint       # checks ESLint rules
npm run build      # production build with code splitting
```

> If the JSON server (`npm run server`) is stopped, the app automatically switches to **Offline Fallback Mode** using the mock data in `src/data/servicesData.js` and `src/data/seedData.js` + `localStorage`.

## Demo accounts (also shown inside the login popup)

| Role     | Email                | Password |
|----------|----------------------|----------|
| User     | user@localserv.in    | user123  |
| User     | priya@localserv.in   | user123  |
| Provider | vikram@localserv.in  | pro123   |
| Provider | neha@localserv.in    | pro123   |

You can also create new accounts with **Login -> Sign Up**.

## Key Features Added in Final Phase

- **JSON Web Server (`db.json`) + REST API (`src/api/localservApi.js`)**:
  - Fetches catalog (`services`, `cities`, `categoryFilters`, `plans`, `combos`), `bookings`, and `reviews` via `fetch` + `async/await` with loading skeletons, error handling, and offline fallback.
  - API-backed authentication (`GET /users?email=...`, `POST /users`, `PATCH /users/:id`) with `localStorage` fallback when server is off.
- **24 Services with Real Cover Photography**: Every service card displays a dedicated local photo in `public/images/services/` with category badge, ETA, rating, and verified tags.
- **Debounced Search (`src/hooks/useDebounce.js`)**: Smooth debounced filtering on both the Landing Hero autocomplete and the Services Directory page.
- **Light & Dark Theme Toggle (`src/context/ThemeContext.jsx`)**: Navbar toggle using `<meta name="color-scheme">` and CSS `light-dark()` / custom properties.
- **Vitest + React Testing Library Suite**: Unit, API, Redux, custom hook, form validation, and UI integration tests.
- **Production Optimizations**: Route-level lazy loading (`React.lazy` + `Suspense`), vendor chunk splitting in `vite.config.js`, and memoization (`useMemo`, `useCallback`).
