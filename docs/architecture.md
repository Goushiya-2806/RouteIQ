# Architecture

```
React apps (Dispatcher Dashboard, Driver PWA, Customer Tracking Page)
          |  REST + STOMP over WebSocket
          v
   Spring Boot API (auth, orders, fleet, routes, tracking, analytics)
      |            |                |
      v            v                v
 PostgreSQL     Redis         ExecutorService pool --> Optimizer (plain Java)
 + PostGIS   (live location,                              |
             matrix cache)                                v
                                                    OSRM (distance matrix)
```

## Flow of one delivery day

1. Dispatcher creates or imports orders. The API validates, geocodes and stores them.
2. Dispatcher clicks Optimize. The API submits a job to a thread pool.
3. The worker fetches a distance matrix from OSRM, runs the solver, saves routes and stops.
4. A STOMP message tells the dashboard the routes are ready.
5. Drivers see their stops and send GPS pings. The server stores the latest position in Redis and broadcasts it.
6. Stop updates change order status, notify the customer and recalculate ETAs.

## OSRM setup (phase 3)

1. Download an OpenStreetMap extract for your region (for example from Geofabrik) as `region.osm.pbf` into `osrm-data/`.
2. Run once: `osrm-extract`, `osrm-partition`, `osrm-customize` using the osrm/osrm-backend image.
3. Uncomment the `osrm` service in docker-compose.yml.
Use a city or state extract, not the whole country, to keep memory use low.
