# La Roue de l'Apéro

## Overview

La Roue de l'Apéro is a festive web application designed for French-speaking audiences, offering an interactive spinning wheel game for social gatherings. Users can select various game modes (friends, family, couple, or custom) to receive fun challenges. The application features a vibrant orange-to-red gradient design, a mobile-first approach, and focuses on immediate engagement and a playful user experience. Its premium mode includes a comprehensive party management system with over 200 exclusive challenges, player tracking, drink statistics, and customizable challenge targets, aiming to enhance social interactions and party dynamics.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built with **React 18** and **TypeScript**, using **Vite** for building. **Wouter** handles client-side routing. UI components are developed using **shadcn/ui** (New York style) and **Radix UI** primitives, styled with **Tailwind CSS**. **Framer Motion** is integrated for fluid animations. The design system uses custom CSS variables for colors, Google Fonts (Quicksand, Poppins), and a mobile-first responsive approach. State management leverages **TanStack Query** for server state and React hooks for local component state.

### Backend Architecture
The backend uses **Express.js** with **TypeScript** and an ESM module system. It provides a RESTful API under the `/api` prefix for managing premium state and game parties, with **Zod** for validation and robust error handling. The server integrates with Vite for HMR during development and serves static assets in production.

### Data Storage Solutions
Currently, **in-memory storage** (`MemStorage` class) is used for premium state, game parties, and player data. This includes tracking premium status, party lifecycle, player statistics (drinks, challenges), challenge targets, and bonus wheel usage. The architecture is prepared for future database integration using **Drizzle ORM** for PostgreSQL, with schema defined in `/shared/schema.ts` and `drizzle-kit` for migrations. Game challenges are stored as static data within the shared schema, organized by game mode, including 200+ exclusive challenges for premium users.

### Premium Features System
Premium mode unlocks:
- **200+ Exclusive Challenges**: Diverse challenges for various social scenarios.
- **Party System**: Create parties with 2-10 named players and customizable challenge targets (10, 20, 50, or unlimited).
- **Progress & Drink Tracking**: Real-time "X / Y défis" indicator, one-tap drink increment for players, and a "Tout le monde" button for multi-player selection.
- **Challenge History**: Records completed challenges per player.
- **Bonus Wheel**: A one-time special wheel per party for "Double Gage" or "Exchange Challenge."
- **Statistics Dashboard**: Displays real-time stats, including total drinks, champion leaderboard, and per-player breakdowns.
- **Auto-Navigation**: Automatically returns to the wheel after confirming challenges/drinks.

## External Dependencies

### Third-Party UI Libraries
- **Radix UI**: Accessible component primitives.
- **class-variance-authority**: Type-safe variant management.
- **cmdk**: Command palette.
- **embla-carousel-react**: Carousel functionality.
- **lucide-react**: Icon library.
- **Framer Motion**: Animation library.

### Form & Validation
- **react-hook-form**: Form state management.
- **@hookform/resolvers**: Validation resolvers.
- **zod**: Schema validation.

### Database & ORM
- **Drizzle ORM**: Type-safe ORM for PostgreSQL.
- **@neondatabase/serverless**: Serverless PostgreSQL driver.

### Utilities
- **date-fns**: Date manipulation.
- **clsx** + **tailwind-merge**: Conditional className utilities.
- **nanoid**: Unique ID generation.

### Development Tools
- **@replit/vite-plugin-runtime-error-modal**, **@replit/vite-plugin-cartographer**, **@replit/vite-plugin-dev-banner**: Replit-specific development plugins.