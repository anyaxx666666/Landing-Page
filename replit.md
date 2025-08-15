# Overview

GMAT Recipe is a full-stack web application that provides comprehensive GMAT preparation services. The application serves as a landing page and registration platform for students seeking GMAT tutoring and test preparation. Built with a cosmic/space theme, it features user authentication, contact forms, downloadable brochures, and a modern, responsive design.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built using React 18 with TypeScript and follows a modern component-based architecture:

- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, accessible design
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Components**: Extensive use of Radix UI primitives with custom theming

The application follows a single-page application (SPA) pattern with distinct sections (hero, about, features, contact) and implements theme switching with persistent user preferences. The cosmic theme includes animated backgrounds, glassmorphism effects, and space-inspired visual elements.

## Backend Architecture

The backend uses Express.js with TypeScript in an ESM module configuration:

- **Runtime**: Node.js with TypeScript compilation via tsx for development
- **Framework**: Express.js for HTTP server and RESTful API routes
- **Database Layer**: Drizzle ORM configured for PostgreSQL with schema-first approach
- **Data Storage**: Currently uses in-memory storage with interface design for easy database migration
- **Session Management**: Configured for PostgreSQL session storage (connect-pg-simple)
- **Validation**: Zod schemas for request/response validation and type safety

The server implements API endpoints for user registration (`/api/auth/register`), login (`/api/auth/login`), and contact form submissions (`/api/contact`). Error handling includes proper HTTP status codes and validation error responses.

## Data Storage Solutions

The application uses a hybrid approach for data persistence:

- **In-Memory Storage**: Current implementation uses Map-based storage for users and contacts during development
- **PostgreSQL Ready**: Drizzle ORM configuration points to PostgreSQL with connection via Neon Database serverless driver
- **Database Schema**: Defined schema includes `users` table (id, firstName, lastName, email, password, targetScore, createdAt) and `contacts` table (id, name, email, targetScore, message, createdAt)
- **Migration Support**: Drizzle-kit configured for schema migrations with output to `./migrations` directory

## Authentication and Authorization

- **Client-Side Auth**: Custom React context (`AuthProvider`) manages user state with localStorage persistence
- **Password Security**: Prepared for password hashing (currently plain text in development)
- **Session Management**: Infrastructure ready for PostgreSQL-backed sessions
- **Form Validation**: Zod schemas ensure data integrity for registration and login

## Build and Development

- **Development**: Vite dev server with HMR and TypeScript compilation
- **Production Build**: Vite builds client assets, esbuild bundles server for Node.js deployment
- **Path Aliases**: Configured aliases for clean imports (`@/` for client, `@shared/` for shared types)
- **Type Safety**: Strict TypeScript configuration across frontend, backend, and shared code

# External Dependencies

## Core Framework Dependencies
- **React 18**: Frontend framework with hooks and modern patterns
- **Express.js**: Backend web framework for Node.js
- **TypeScript**: Type safety across the entire application stack
- **Vite**: Build tool and development server

## Database and ORM
- **Drizzle ORM**: Type-safe database toolkit for PostgreSQL
- **@neondatabase/serverless**: PostgreSQL connection driver for serverless environments
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Comprehensive set of accessible UI primitives
- **shadcn/ui**: Pre-built component library built on Radix UI
- **Lucide React**: Icon library for consistent iconography

## Form Handling and Validation
- **React Hook Form**: Performant form library with validation
- **Zod**: Schema validation for TypeScript
- **@hookform/resolvers**: Integration between React Hook Form and Zod

## State Management and Data Fetching
- **TanStack Query**: Server state management with caching and synchronization
- **Wouter**: Lightweight routing library for React

## Development Tools
- **tsx**: TypeScript execution for Node.js development
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Replit-specific development tooling

## Additional Utilities
- **date-fns**: Date manipulation and formatting
- **clsx** and **tailwind-merge**: Utility functions for className management
- **class-variance-authority**: Utility for creating variant-based component APIs