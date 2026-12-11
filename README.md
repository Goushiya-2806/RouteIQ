# RouteIQ: Concurrent Multi-Vehicle Delivery Routing Engine

Last-mile delivery optimization platform.

**Stack:** Java 17, Spring Boot 3, PostgreSQL + PostGIS, Redis, React (Vite), Leaflet, OSRM, Docker, GitHub Actions.

## Project layout

```
routeiq/
├── backend/      Spring Boot API + optimization engine (Java)
├── frontend/     React app: dispatcher dashboard, driver PWA, customer tracking
├── docs/         Architecture, database design, API list, roadmap
├── benchmarks/   Solver benchmarks (Solomon VRPTW instances)
├── docker-compose.yml
└── .github/workflows/ci.yml
```

## Run locally

1. Copy `.env.example` to `.env` and edit the values.
2. Start the database and Redis: `docker compose up -d db redis`
3. Backend: `cd backend && mvn spring-boot:run` (API at http://localhost:8080, Swagger UI at /swagger-ui.html)
4. Frontend: `cd frontend && npm install && npm run dev` (http://localhost:5173)

## What is already included

- Flyway schema with all core tables and PostGIS
- Orders module: create, list, get, validated status transitions
- Optimizer package (no Spring dependency): min-heap, graph, Dijkstra, A*, 2-opt, with unit tests
- STOMP WebSocket configuration
- React skeleton with three role-based pages and a map component
- Docker Compose and CI pipeline

## What you build next

Follow `docs/roadmap.md`. Start with phase 1 (JWT security, remaining CRUD modules), then the VRP solver.

## Note

This is a starter. Security is set to permit-all for development until you add the JWT filter in phase 1.
