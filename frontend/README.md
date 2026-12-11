# RouteIQ frontend

React + Vite app with three areas:

- `/dispatcher`: orders, map, route panel, KPIs
- `/driver`: mobile-friendly route screen (large buttons)
- `/track/:token`: public customer tracking page

```
npm install
npm run dev
```

The dev server proxies `/api` and `/ws` to the Spring Boot backend on port 8080.

Next steps: login page and JWT (phase 1), order form and CSV import (phase 2),
optimize page and route lines (phase 4), live driver marker with `useSocket` (phase 5).
