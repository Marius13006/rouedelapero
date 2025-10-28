# La Roue de l'Apéro

## Overview

La Roue de l'Apéro is a festive party game web application designed for French-speaking audiences. The app provides an interactive spinning wheel experience where users select different game modes (friends, family, couple, or custom) and receive fun challenges to complete during social gatherings. The application features a vibrant orange-to-red gradient design theme with a mobile-first approach, emphasizing immediate engagement and playful user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, configured with custom aliases for clean imports
- **Wouter** for lightweight client-side routing (no React Router dependency)
- Located in `/client` directory with source files in `/client/src`

**UI Component Strategy**
- **shadcn/ui** component library using the "new-york" style variant
- **Radix UI** primitives for accessible, unstyled component foundations
- **Tailwind CSS** for utility-first styling with custom design tokens
- Components follow a hybrid approach: shadcn provides pre-styled components while allowing full customization
- All UI components located in `/client/src/components/ui`

**Design System**
- Custom color system using CSS variables (HSL format) for theme flexibility
- Orange-to-red gradient theme as primary visual identity
- Typography: Quicksand (headings) and Poppins (body text) from Google Fonts
- Mobile-first responsive design with breakpoints managed through Tailwind
- Custom spacing primitives based on Tailwind's 4px unit system

**State Management**
- **TanStack Query (React Query)** for server state management and data fetching
- Custom query client configuration with infinite stale time and disabled refetching
- Local component state using React hooks for UI interactions
- Premium state managed through API calls with query invalidation

**Routing Structure**
- `/` - Home page with game mode selection
- `/wheel/:mode` - Interactive wheel spinning page for selected mode
- `/result/:mode/:challenge` - Challenge result display page
- `/premium` - Premium feature unlock page
- Catch-all 404 page for unmatched routes

### Backend Architecture

**Server Framework**
- **Express.js** server with TypeScript
- ESM module system throughout the application
- Development and production modes with environment-based configuration
- Custom logging middleware for API request tracking

**API Design**
- RESTful API endpoints under `/api` prefix
- Current endpoints:
  - `GET /api/premium` - Retrieve premium state
  - `POST /api/premium` - Update premium state
- JSON request/response format with Zod validation
- Error handling with appropriate HTTP status codes

**Development Setup**
- Vite middleware mode integration for HMR during development
- Custom runtime error overlay plugin for better developer experience
- Separate build process: Vite for client, esbuild for server
- Single server serves both API and static assets in production

### Data Storage Solutions

**Current Implementation**
- **In-memory storage** using a custom `MemStorage` class
- Premium state persistence only (boolean flag)
- Storage abstraction through `IStorage` interface for future extensibility

**Database Infrastructure Ready**
- **Drizzle ORM** configured for PostgreSQL
- **@neondatabase/serverless** driver installed
- Database schema defined in `/shared/schema.ts`
- Migration system ready via `drizzle-kit`
- Environment variable `DATABASE_URL` expected but storage not yet implemented

**Data Architecture Decision**
- Game challenges stored as static data in shared schema (not database-backed)
- Challenges organized by game mode: friends, family, couple, custom
- Future database usage anticipated for user-generated custom challenges or analytics

### External Dependencies

**Third-Party UI Libraries**
- **Radix UI** - Complete set of accessible component primitives (accordion, dialog, dropdown, etc.)
- **class-variance-authority** - Type-safe variant management for components
- **cmdk** - Command palette component
- **embla-carousel-react** - Carousel/slider functionality
- **lucide-react** - Icon library
- **react-day-picker** - Date picker component
- **recharts** - Charting library (installed but not actively used)
- **vaul** - Drawer component for mobile interfaces

**Form & Validation**
- **react-hook-form** - Form state management
- **@hookform/resolvers** - Validation resolvers
- **zod** - Schema validation
- **drizzle-zod** - Zod schema generation from Drizzle schemas

**Development Tools**
- **@replit/vite-plugin-runtime-error-modal** - Enhanced error reporting
- **@replit/vite-plugin-cartographer** - Development mapping (Replit-specific)
- **@replit/vite-plugin-dev-banner** - Development mode indicator

**Database & ORM**
- **Drizzle ORM** - Type-safe ORM with PostgreSQL dialect
- **@neondatabase/serverless** - Serverless PostgreSQL driver
- **connect-pg-simple** - PostgreSQL session store (installed but sessions not implemented)

**Utilities**
- **date-fns** - Date manipulation and formatting
- **clsx** + **tailwind-merge** - Conditional className utilities
- **nanoid** - Unique ID generation

**Fonts & Assets**
- Google Fonts integration for Quicksand and Poppins
- Custom wheel image asset stored in `/attached_assets/generated_images/`

**Build & Deployment**
- Production build outputs to `/dist` directory
- Client builds to `/dist/public` for static serving
- Node.js 18+ runtime required (ESM modules)