# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### TrafficIQ — India Traffic Law Lookup (`artifacts/traffic-laws`)
- **Type**: react-vite
- **Preview path**: `/`
- **Purpose**: India-first traffic law lookup app for IIT Madras Hackathon 2026
- **Features**:
  - Geo-fenced law lookup (India, UAE, USA, UK) with national→state→local layered data model
  - Challan Calculator — exact fines by violation type + vehicle type + jurisdiction
  - AI Chatbot — plain-language Q&A with MV Act section citations
  - Offline Mode — localStorage caching with offline banner
  - Violation History Tracker — localStorage CRUD with total fines + CSV export
  - Emergency SOS Panel — fixed bottom bar (Police 112, Accident 1073, Hospital via geolocation)
  - Legal Language Simplifier — "Simplify" button on each law
  - Multi-country support: India, UAE, USA, UK
- **Design**: Dark asphalt theme, yellow (#F5C518) primary, traffic light severity badges
- **Dependencies**: zustand (state management + persist), react-hook-form, zod

### API Server (`artifacts/api-server`)
- **Type**: Express 5 backend
- **Preview path**: `/api`
- **Routes**:
  - `GET /api/jurisdictions/countries` — list supported countries
  - `GET /api/jurisdictions/states?countryCode=` — list states
  - `GET /api/jurisdictions/cities?countryCode=&stateCode=` — list cities
  - `GET /api/laws?countryCode=&stateCode=&category=` — get laws for jurisdiction
  - `POST /api/laws/:lawId/simplify` — simplify law to plain English
  - `GET /api/laws/summary?countryCode=` — jurisdiction summary stats
  - `POST /api/challan/calculate` — calculate fine/challan
  - `GET /api/challan/violations` — list violation types
  - `POST /api/chat` — AI chatbot Q&A
- **Data**: Comprehensive static data covering MV Act 2019 (India), UAE Federal Traffic Law, UK Road Traffic Act, US Vehicle Code
