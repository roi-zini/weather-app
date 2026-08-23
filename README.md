# Weather App

A modern, high-performance spatial weather dashboard built with React, TypeScript, and Vite. The application is containerized using enterprise-grade Red Hat Universal Base Images (UBI 10) for deterministic, secure, rootless deployments.

---

## 🛠 Tech Stack & Environment Baseline

The project enforces strict versioning across local development, CI/CD, and containerized runtimes to eliminate version drift and ensure reproducible builds.

| Layer | Technology | Version / Tag |
| :--- | :--- | :--- |
| **Runtime** | Node.js (Active LTS) | `v24.18.0` (`node:24.x`) |
| **Package Manager** | npm | `11.16.0` (`npm:11.x`) |
| **Build Tool** | Vite | `^8.2.2` |
| **Framework** | React + TypeScript | Strict Mode, ESLint |
| **Container Engine** | Podman / Docker | Rootless, Multi-Arch (`amd64`, `arm64`) |
| **Base Images** | Red Hat UBI 10 | `ubi10/nodejs-24` & `ubi10/nginx-126` |

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js `24.x` and npm `11.x`
- [nvm](https://github.com/nvm-sh/nvm) (optional, but recommended)
- [Podman](https://podman.io/) or [Docker](https://www.docker.com/)

### Installation & Development Server

```bash
# 1. Switch to the locked Node version
nvm use

# 2. Install dependencies strictly from the lockfile
npm ci

# 3. Start Vite development server
npm run dev
```

---

## 🐳 Containerization & Production Build

The production pipeline utilizes a rootless, multi-stage Red Hat UBI 10 build:
- **Stage 1 (`builder`):** `ubi10/nodejs-24` compiles the Vite React TypeScript application into static assets.
- **Stage 2 (`server`):** `ubi10/nginx-126` serves the compiled assets via a hardened, rootless Nginx instance on port `8080`.

### Local Container Build & Run with Podman

```bash
# Build the UBI 10 image
podman build -t weather-app .

# Run the container locally (mapped to port 8080)
podman run -d --name weather-app-local -p 8080:8080 localhost/weather-app
```

The application will be accessible at `http://localhost:8080`.

---

## 📁 Project Architecture

The codebase follows a **feature-based architecture** to isolate mapping logic, external data pipelines, and UI presentation:

```text
src/
├── assets/            # Static assets (icons, markers, custom SVGs)
├── components/        # Reusable layout and UI components
│   └── layout/        # AppLayout.tsx (CSS Grid layout orchestrator)
├── features/          # Domain-driven features
│   ├── map/           # OpenLayers modular spatial feature
│   │   ├── hooks/     # Modular map lifecycle & interaction hooks
│   │   │   ├── useMapInstance.ts
│   │   │   ├── useBaseLayers.ts (or useWmtsLayer.ts)
│   │   │   └── useVectorDraw.ts
│   │   ├── MapContainer.tsx # Central map orchestrator component
│   │   └── index.ts       # Public feature exports (barrel file)
│   ├── search/        # Location search and geocoding services
│   ├── analytics/     # (Phase 2) Timeseries & meteorological graphs
│   └── alerts/        # (Phase 2) Polygon-based threshold & alert systems
├── services/          # External API connectors and data streaming
├── store/             # Global state management for cross-feature sharing
├── types/             # Shared TypeScript interfaces (GeoJSON, API models)
├── utils/             # Coordinate transformations and formatters
├── App.tsx            # Root layout orchestrator wiring layout & features
└── main.tsx           # Vite entry point
```

---

## 🗺 Roadmap

### Current Iteration (Core Layout & Spatial Foundation)
- [x] Locked Node 24 / npm 11 LTS development environment.
- [x] Multi-stage Red Hat UBI 10 `Containerfile` with rootless Nginx SPA routing.
- [x] Feature-based folder structure setup.
- [ ] Implement `AppLayout` with top search bar and collapsible sidebar.
- [ ] Integrate core interactive Map viewport.

### Next Iteration (Analytics & Spatial Intelligence)
- [ ] Bottom analytical graphs powered by external meteorological data streams.
- [ ] Interactive polygon drawing and selection tools.
- [ ] Spatial threshold alerts tied to selected polygon boundaries.