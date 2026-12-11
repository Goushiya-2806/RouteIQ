# Database design

Tables: users, depots, vehicles, drivers, customers, orders, optimization_runs, routes,
route_stops, location_pings, order_status_history, proof_of_delivery, notifications, audit_logs.

The full DDL is in `backend/src/main/resources/db/migration/V1__init.sql`.

Indexes: GiST on geography columns, B-tree on orders(status), orders(tracking_token),
route_stops(route_id, sequence), location_pings(driver_id, recorded_at).

Later: partition location_pings by date.
