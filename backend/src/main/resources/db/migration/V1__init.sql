CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    password_hash VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL,            -- ADMIN, DISPATCHER, DRIVER
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE depots (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    address TEXT,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    location geography(Point, 4326) GENERATED ALWAYS AS
        (ST_SetSRID(ST_MakePoint(longitude, latitude), 4326)::geography) STORED
);

CREATE TABLE vehicles (
    id BIGSERIAL PRIMARY KEY,
    plate_number VARCHAR(30) NOT NULL UNIQUE,
    type VARCHAR(40),
    capacity_kg NUMERIC(10,2) NOT NULL,
    capacity_volume NUMERIC(10,2),
    depot_id BIGINT REFERENCES depots(id),
    shift_start TIME,
    shift_end TIME,
    status VARCHAR(20) NOT NULL DEFAULT 'AVAILABLE'
);

CREATE TABLE drivers (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id),
    vehicle_id BIGINT REFERENCES vehicles(id),
    phone VARCHAR(20),
    status VARCHAR(20) NOT NULL DEFAULT 'OFFLINE'
);

CREATE TABLE customers (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    phone VARCHAR(20),
    email VARCHAR(160)
);

CREATE TABLE orders (
    id BIGSERIAL PRIMARY KEY,
    customer_id BIGINT REFERENCES customers(id),
    delivery_address TEXT NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    location geography(Point, 4326) GENERATED ALWAYS AS
        (ST_SetSRID(ST_MakePoint(longitude, latitude), 4326)::geography) STORED,
    weight_kg NUMERIC(10,2) NOT NULL DEFAULT 0,
    service_time_min INT NOT NULL DEFAULT 5,
    window_start TIMESTAMPTZ,
    window_end TIMESTAMPTZ,
    priority INT NOT NULL DEFAULT 0,
    status VARCHAR(20) NOT NULL DEFAULT 'CREATED',
    tracking_token VARCHAR(64) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE optimization_runs (
    id BIGSERIAL PRIMARY KEY,
    requested_by BIGINT REFERENCES users(id),
    algorithm VARCHAR(40),
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    total_distance_km NUMERIC(12,3),
    total_time_min NUMERIC(12,2),
    baseline_distance_km NUMERIC(12,3),
    runtime_ms BIGINT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE routes (
    id BIGSERIAL PRIMARY KEY,
    run_id BIGINT REFERENCES optimization_runs(id),
    vehicle_id BIGINT NOT NULL REFERENCES vehicles(id),
    planned_date DATE NOT NULL,
    total_distance_km NUMERIC(12,3),
    total_time_min NUMERIC(12,2),
    status VARCHAR(20) NOT NULL DEFAULT 'PLANNED'
);

CREATE TABLE route_stops (
    id BIGSERIAL PRIMARY KEY,
    route_id BIGINT NOT NULL REFERENCES routes(id) ON DELETE CASCADE,
    order_id BIGINT NOT NULL REFERENCES orders(id),
    sequence INT NOT NULL,
    planned_arrival TIMESTAMPTZ,
    actual_arrival TIMESTAMPTZ,
    planned_departure TIMESTAMPTZ
);

CREATE TABLE location_pings (
    id BIGSERIAL PRIMARY KEY,
    driver_id BIGINT NOT NULL REFERENCES drivers(id),
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    location geography(Point, 4326) GENERATED ALWAYS AS
        (ST_SetSRID(ST_MakePoint(longitude, latitude), 4326)::geography) STORED,
    speed DOUBLE PRECISION,
    heading DOUBLE PRECISION,
    recorded_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE order_status_history (
    id BIGSERIAL PRIMARY KEY,
    order_id BIGINT NOT NULL REFERENCES orders(id),
    status VARCHAR(20) NOT NULL,
    changed_by BIGINT REFERENCES users(id),
    note TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE proof_of_delivery (
    id BIGSERIAL PRIMARY KEY,
    order_id BIGINT NOT NULL REFERENCES orders(id),
    type VARCHAR(20) NOT NULL,            -- PHOTO, OTP, SIGNATURE
    file_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE notifications (
    id BIGSERIAL PRIMARY KEY,
    order_id BIGINT REFERENCES orders(id),
    channel VARCHAR(20) NOT NULL,         -- EMAIL, SMS
    payload TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    sent_at TIMESTAMPTZ
);

CREATE TABLE audit_logs (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    action VARCHAR(60) NOT NULL,
    entity VARCHAR(60),
    entity_id BIGINT,
    metadata TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX idx_orders_location ON orders USING GIST (location);
CREATE INDEX idx_orders_status ON orders (status);
CREATE INDEX idx_depots_location ON depots USING GIST (location);
CREATE INDEX idx_pings_location ON location_pings USING GIST (location);
CREATE INDEX idx_pings_driver_time ON location_pings (driver_id, recorded_at);
CREATE INDEX idx_route_stops_route_seq ON route_stops (route_id, sequence);
CREATE INDEX idx_status_history_order ON order_status_history (order_id);
