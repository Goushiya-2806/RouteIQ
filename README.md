# RouteIQ – Delivery Route Optimization System

A full-stack delivery management platform designed to simplify delivery operations, visualize delivery locations, and support efficient route planning.

## Overview

RouteIQ is a web-based delivery management system that helps businesses manage delivery orders and monitor delivery operations through a centralized dashboard.

The platform provides order management, depot management, role-based access, and interactive map visualization. It is designed to support route optimization algorithms to reduce unnecessary travel, improve delivery efficiency, and simplify logistics operations.

## Key Features

- **Authentication and Authorization:** Secure login using JWT authentication and role-based access.
- **Dashboard:** Centralized view of delivery operations and order information.
- **Order Management:** Manage and monitor delivery orders and their statuses.
- **Depot Management:** Maintain depot information and visualize depot locations.
- **Interactive Maps:** Display delivery locations using Leaflet maps.
- **Route Optimization:** Planned integration of Nearest Neighbour and 2-opt algorithms for efficient delivery sequencing.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| Backend | Java 17, Spring Boot |
| Database | PostgreSQL, Supabase |
| Authentication | JWT, Spring Security |
| Maps | Leaflet |
| Build Tool | Maven |
| Deployment | Render, Vercel |

## System Architecture

```text
                 Dispatcher / Admin
                         |
                         v
                 React Frontend
                         |
                    REST APIs
                         |
                         v
                Spring Boot Backend
                         |
             Spring Security + JWT
                         |
                         v
                   PostgreSQL
                         |
                         v
                 Delivery Data
```

## Project Structure

```text
RouteIQ/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vercel.json
│
└── README.md
```

## Getting Started

### Prerequisites

Install the following before running the project:

- Java 17
- Maven
- Node.js and npm
- PostgreSQL database

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd RouteIQ
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Configure the PostgreSQL database connection and required application environment variables.

Start the Spring Boot application:

```bash
mvn spring-boot:run
```

The backend runs at:

```text
http://localhost:8080
```

Check backend health:

```text
http://localhost:8080/actuator/health
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Configure the frontend API URL in the `.env` file:

```env
VITE_API_URL=http://localhost:8080
```

Start the development server:

```bash
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

## Application Workflow

1. Admin or dispatcher logs into the application.
2. Delivery orders are managed through the dashboard.
3. Depot information is maintained in the system.
4. Delivery locations are displayed on an interactive map.
5. Order statuses can be updated as delivery operations progress.
6. Future route optimization functionality will calculate efficient delivery sequences.

## Future Enhancements

- Implement Nearest Neighbour and 2-opt route optimization algorithms.
- Integrate OSRM for road-based distance and travel-time calculations.
- Add vehicle and driver management.
- Introduce vehicle capacity and delivery time-window constraints.
- Implement route visualization with numbered delivery stops.
- Add real-time driver location tracking.
- Develop analytics dashboards for delivery performance.
- Add CSV-based bulk order import.

## Deployment

The application is designed for cloud deployment:

- **Backend:** Render
- **Frontend:** Vercel
- **Database:** Supabase PostgreSQL

## Project Goal

The goal of RouteIQ is to build a practical delivery management and route planning solution that helps logistics businesses organize orders, visualize delivery operations, and reduce transportation inefficiencies.

---

**Project:** RouteIQ – Delivery Route Optimization System  
**Domain:** Full-Stack Development | Logistics Technology  
**Status:** Under Development
