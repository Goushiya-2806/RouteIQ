# API list

| Method | Endpoint | Purpose | Role | Status in starter |
|---|---|---|---|---|
| POST | /api/auth/login | Login | All | todo |
| POST | /api/auth/refresh | Refresh token | All | todo |
| GET, POST | /api/orders | List, create | Dispatcher | done |
| GET | /api/orders/{id} | Get one | Dispatcher | done |
| POST | /api/orders/{id}/status | Change status | Driver, dispatcher | done |
| POST | /api/orders/import | CSV import | Dispatcher | todo |
| GET, POST | /api/vehicles | Vehicles | Admin | todo |
| GET, POST | /api/drivers | Drivers | Admin | todo |
| POST | /api/optimization/runs | Start optimization | Dispatcher | todo |
| GET | /api/optimization/runs/{id} | Result | Dispatcher | todo |
| GET | /api/routes?date= | Routes of a day | Dispatcher | todo |
| GET | /api/routes/my | Driver's route | Driver | todo |
| POST | /api/routes/{id}/insert-order | Dynamic insertion | Dispatcher | todo |
| POST | /api/tracking/ping | Driver location | Driver | todo |
| GET | /api/track/{token} | Public tracking | Public | todo |
| POST | /api/orders/{id}/proof | Proof of delivery | Driver | todo |
| GET | /api/analytics/summary | KPIs | Dispatcher | todo |
| GET | /actuator/health | Health | Public | done |

STOMP topics: /topic/driver-location, /topic/order-status, /topic/route-updated,
/topic/optimization-done, /topic/eta-updated. App prefix: /app.
