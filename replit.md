# LIGA STAVOK PRIVATE - Telegram Web App

## Overview

This is a luxury private club web application built as a Telegram Mini App. The app serves as an exclusive members-only platform for "Liga Stavok Private" - a high-end club with tiered membership statuses (SILVER, GOLD, PLATINUM, BLACK, ICON). The application provides members with access to privileges, exclusive events, and a personal concierge chat service.

The project uses a full-stack TypeScript architecture with React frontend, Express backend, PostgreSQL database, and Telegram Bot integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS v4 with custom dark luxury theme (deep graphite with dark green accents)
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Animations**: Framer Motion for smooth transitions
- **Build Tool**: Vite

The frontend is designed as a mobile-first Telegram Mini App with:
- Custom `MobileLayout` component with bottom navigation
- Telegram WebApp SDK integration for native features (fullscreen, theming, haptic feedback)
- Four main pages: Home (status), Privileges, Events, and Concierge (chat)

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Bot Integration**: Grammy library for Telegram Bot API
- **Session Management**: connect-pg-simple for PostgreSQL session storage

Key backend patterns:
- RESTful API routes under `/api/*`
- Storage abstraction layer (`IStorage` interface) for database operations
- Telegram authentication flow using `initDataUnsafe` from WebApp

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` (shared between frontend/backend)
- **Tables**:
  - `users`: Member profiles with Telegram ID, name, username, and status tier
  - `messages`: Concierge chat messages linked to users

### Authentication
- Telegram-based authentication using WebApp `initDataUnsafe`
- Users are automatically created on first access
- No traditional session/password auth - relies on Telegram identity

### Build System
- Development: Vite dev server with HMR
- Production: Custom build script using esbuild for server bundling
- Server dependencies are selectively bundled to optimize cold start times

## External Dependencies

### Third-Party Services
- **Telegram Bot API**: Bot token required via `TELEGRAM_BOT_TOKEN` environment variable
- **Telegram WebApp SDK**: Loaded via CDN in index.html for Mini App functionality

### Database
- **PostgreSQL**: Connection via `DATABASE_URL` environment variable
- Drizzle Kit for schema migrations (`drizzle-kit push`)

### Key NPM Packages
- `grammy`: Telegram Bot framework
- `drizzle-orm` / `drizzle-zod`: Database ORM with Zod validation
- `@tanstack/react-query`: Server state management
- `framer-motion`: Animation library
- Various `@radix-ui/*` packages: Accessible UI primitives
- `wouter`: Lightweight React router

### Fonts
- Google Fonts: Cinzel (display) and Manrope (body text)
- Loaded via Google Fonts CDN