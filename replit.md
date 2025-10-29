# La Roue de l'Apéro

## Overview

La Roue de l'Apéro is a festive party game web application designed for French-speaking audiences. The app provides an interactive spinning wheel experience where users select different game modes (friends, family, couple, or custom) and receive fun challenges to complete during social gatherings. The application features a vibrant orange-to-red gradient design theme with a mobile-first approach, emphasizing immediate engagement and playful user experience.

**Recent Major Update (October 2025)**: Premium mode now includes a complete party management system with 200+ exclusive challenges, player tracking, drink statistics, and special bonus wheel mechanics.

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
- **Framer Motion** for fluid animations and micro-interactions throughout the app

**Design System**
- Custom color system using CSS variables (HSL format) for theme flexibility
- Orange-to-red gradient theme as primary visual identity
- Typography: Quicksand (headings) and Poppins (body text) from Google Fonts
- Mobile-first responsive design with breakpoints managed through Tailwind
- Custom spacing primitives based on Tailwind's 4px unit system
- Uniform micro-interactions: all buttons use hover:scale-105, hover:shadow-2xl, active:scale-95

**State Management**
- **TanStack Query (React Query)** for server state management and data fetching
- Custom query client configuration with infinite stale time and disabled refetching
- Local component state using React hooks for UI interactions
- Premium state and party state managed through API calls with query invalidation

**Routing Structure**
- `/` - Home page with game mode selection (4 modes: friends, family, couple, custom premium)
- `/wheel/:mode` - Interactive wheel spinning page with support for partyId query param
- `/result/:mode/:challenge` - Challenge result display with player drink tracking (premium)
- `/premium` - Premium feature unlock page
- `/party-setup` - Premium party creation with player name input (2-10 players)
- `/stats` - Party statistics dashboard showing drinks per player and challenge history
- Catch-all 404 page for unmatched routes

### Backend Architecture

**Server Framework**
- **Express.js** server with TypeScript
- ESM module system throughout the application
- Development and production modes with environment-based configuration
- Custom logging middleware for API request tracking

**API Design**
- RESTful API endpoints under `/api` prefix
- Premium state endpoints:
  - `GET /api/premium` - Retrieve premium state
  - `POST /api/premium` - Update premium state
- Party management endpoints:
  - `POST /api/party` - Create a new game party with players
  - `GET /api/party/:id` - Retrieve party details
  - `PATCH /api/party/:id` - Update party state
  - `DELETE /api/party/:id` - Delete a party
  - `POST /api/party/:id/player/:playerId/drinks` - Update player drink count
  - `POST /api/party/:id/player/:playerId/challenge` - Add challenge to player history
  - `POST /api/party/:id/bonus` - Mark bonus wheel as used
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
- Stores premium state, game parties, player data, and statistics
- Storage abstraction through `IStorage` interface for future extensibility

**Storage Capabilities**
- Premium state management (boolean flag)
- Game party lifecycle (create, read, update, delete)
- Player statistics tracking (drinks count, challenges completed)
- Bonus wheel usage tracking (one-time special spin per party)

**Database Infrastructure Ready**
- **Drizzle ORM** configured for PostgreSQL
- **@neondatabase/serverless** driver installed
- Database schema defined in `/shared/schema.ts`
- Migration system ready via `drizzle-kit`
- Environment variable `DATABASE_URL` expected but storage not yet implemented
- Future migration path: replace MemStorage with database-backed storage

**Data Architecture Decision**
- Game challenges stored as static data in shared schema (not database-backed)
- Challenges organized by game mode: 
  - Friends: 10 social/party challenges
  - Family: 10 family-friendly challenges
  - Couple: 10 romantic challenges
  - Custom (Premium): 200+ varied and creative challenges
- Bonus challenges: 2 special types (double gage, exchange challenge)
- Party data stored in-memory during active sessions
- Future database usage anticipated for persistent party history and analytics

### Premium Features System

**Premium Mode Overview**
Premium unlocks a complete party management experience with enhanced gameplay:
- **200+ Exclusive Challenges**: Diverse, creative challenges covering social scenarios, physical activities, storytelling, and more
- **Party System**: Create parties with 2-10 named players
- **Drink Tracking**: Track drinks consumed per player with one-tap increment
- **Challenge History**: Record completed challenges for each player
- **Bonus Wheel**: One-time special wheel per party offering "Double Gage" or "Exchange Challenge"
- **Statistics Dashboard**: Real-time stats showing totals, champion leaderboard, and per-player breakdown

**Premium User Journey**
1. User unlocks premium from PremiumPage
2. Redirected to PartySetupPage to create a party
3. Adds 2-10 player names (validated for uniqueness)
4. Party created with unique ID, stored in backend
5. Redirected to WheelPage with partyId query parameter
6. Can spin normal wheel or bonus wheel (once per party)
7. ResultPage displays challenge and allows selecting which players drank
8. Players confirmed → drinks and challenge recorded to backend
9. StatsPage accessible anytime during party to view statistics
10. Can return to wheel to continue playing

**Data Model**
```typescript
interface Player {
  id: string;
  name: string;
  drinksCount: number;
  challengesCompleted: string[];
}

interface GameParty {
  id: string;
  players: Player[];
  bonusUsed: boolean;
  currentPlayerIndex: number;
  createdAt: Date;
}

interface BonusChallenge {
  type: 'double' | 'exchange';
  description: string;
}
```

### External Dependencies

**Third-Party UI Libraries**
- **Radix UI** - Complete set of accessible component primitives (accordion, dialog, dropdown, etc.)
- **class-variance-authority** - Type-safe variant management for components
- **cmdk** - Command palette component
- **embla-carousel-react** - Carousel/slider functionality
- **lucide-react** - Icon library (no emoji usage, icons only)
- **react-day-picker** - Date picker component
- **recharts** - Charting library (installed but not actively used)
- **vaul** - Drawer component for mobile interfaces
- **Framer Motion** - Animation library for smooth transitions and micro-interactions

**Form & Validation**
- **react-hook-form** - Form state management
- **@hookform/resolvers** - Validation resolvers
- **zod** - Schema validation for API requests and forms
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
- **nanoid** - Unique ID generation (used for player and party IDs)

**Fonts & Assets**
- Google Fonts integration for Quicksand and Poppins
- Custom wheel image asset stored in `/attached_assets/generated_images/`

**Build & Deployment**
- Production build outputs to `/dist` directory
- Client builds to `/dist/public` for static serving
- Node.js 18+ runtime required (ESM modules)

## Recent Changes (October 2025)

### Premium Features Expansion
- Added 200+ premium challenges replacing the 5 placeholder custom challenges
- Implemented complete party management system with player tracking
- Created bonus wheel mechanic with special challenge types
- Built statistics dashboard with real-time drink and challenge tracking
- Added player selection UI in ResultPage for drink attribution
- Integrated partyId flow throughout WheelPage, ResultPage, and StatsPage

### New Pages
- **PartySetupPage** (`/party-setup`): Player name input with validation, 2-10 players
- **StatsPage** (`/stats`): Party statistics with totals, champion display, per-player breakdown

### Enhanced Pages
- **HomePage**: Now detects premium state and adjusts Custom button behavior
- **PremiumPage**: Redirects to party setup after unlock instead of wheel
- **WheelPage**: Supports partyId param, bonus wheel button, stats access
- **ResultPage**: Player selection for drink tracking, challenge history recording

### Backend Additions
- 7 new API endpoints for party and player management
- In-memory storage extended with party and player data structures
- Zod schemas for player and party validation

### UX Improvements
- Consistent Framer Motion animations across all pages
- Staggered entrance animations for lists and buttons
- Uniform micro-interactions (hover scale, shadow, active states)
- Smooth page transitions and loading states
- Real-time optimistic updates via TanStack Query

## Design Constraints & Best Practices

- **No Emoji Usage**: Application uses lucide-react icons only, no emoji anywhere
- **Shadcn Components**: Always use built-in Button, Card, Badge components without custom size overrides
- **Micro-Interactions**: All buttons must have hover:scale-105, hover:shadow-2xl, active:scale-95
- **Data-TestID**: All interactive elements have data-testid attributes for testing
- **Navigation Pattern**: All redirects use useEffect hooks, never in render path
- **Premium Protection**: Custom mode routes verify premium state and redirect if unauthorized
- **Non-Regression**: Premium features do not modify or interfere with friends/family/couple modes
