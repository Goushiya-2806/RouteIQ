# Stage 1: Login, roles and the new app shell

**What was added**
- `POST /api/auth/login` returns a JWT; `GET /api/auth/me` returns the logged-in user.
- Every `/api/**` URL now needs `Authorization: Bearer <token>`, except login and `/api/track/**`.
- Roles: ADMIN, DISPATCHER, DRIVER. `GET/POST /api/orders` need ADMIN or DISPATCHER.
- Demo users are created on first start (`SEED_DEMO_USERS=false` turns this off).
- Frontend: login page, protected routes, role-based navigation, dark theme.

**Demo accounts** (password `Password@123`): admin@routeiq.com, dispatcher@routeiq.com, driver@routeiq.com

**Check it works (PowerShell, backend running)**
```powershell
$body = '{"email":"admin@routeiq.com","password":"Password@123"}'
$r = Invoke-RestMethod -Method Post -Uri http://localhost:8080/api/auth/login -ContentType 'application/json' -Body $body
Invoke-RestMethod http://localhost:8080/api/auth/me -Headers @{Authorization="Bearer $($r.token)"}   # shows the admin
Invoke-RestMethod http://localhost:8080/api/orders -Headers @{Authorization="Bearer $($r.token)"}    # 200, list
Invoke-RestMethod http://localhost:8080/api/orders                                                   # 401 Unauthorized
```
Log in as driver@routeiq.com and call `/api/orders`: expect `403 Forbidden`.
