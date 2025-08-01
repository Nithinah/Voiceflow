# Voice Flow - Conversational AI Platform

## Overview

Voice Flow is a modern conversational AI platform built for managing and delivering voice campaigns. The application enables businesses to create, deploy, and analyze voice-based customer engagement campaigns through an intuitive web interface.

The platform consists of a React-based frontend with shadcn/ui components, an Express.js backend API, and PostgreSQL database integration using Drizzle ORM. The application focuses on campaign management, contact handling, newsletter subscriptions, and demo requests with a clean, responsive user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack React Query for server state management
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Animations**: Framer Motion for smooth UI animations and interactions

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Design**: RESTful API endpoints for contact forms, newsletter subscriptions, and demo requests
- **Validation**: Zod schemas for request validation and type inference
- **Error Handling**: Centralized error middleware with structured error responses
- **Development**: Hot module replacement via Vite integration in development mode

### Data Storage Solutions
- **Database**: PostgreSQL configured via Drizzle ORM
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Connection**: Neon Database serverless PostgreSQL for production deployment
- **Fallback Storage**: In-memory storage implementation for development/testing scenarios
- **Data Models**: Users, contacts, newsletter subscriptions, and demo requests with UUID primary keys

### Build and Development
- **Build Tool**: Vite for fast development server and optimized production builds
- **Bundling**: ESBuild for server-side bundling with external package handling
- **Asset Management**: Vite handles client-side assets with path aliases for clean imports
- **Development Server**: Integrated Vite middleware for seamless full-stack development

## External Dependencies

### Core Infrastructure
- **Database Provider**: Neon Database (@neondatabase/serverless) for serverless PostgreSQL
- **Database ORM**: Drizzle ORM for type-safe database operations and migrations
- **Session Management**: PostgreSQL session store (connect-pg-simple) for user sessions

### UI and Styling
- **Component Library**: Radix UI primitives for accessible, unstyled components
- **CSS Framework**: Tailwind CSS for utility-first styling approach
- **Icons**: Lucide React for consistent iconography
- **Animations**: Framer Motion for declarative animations

### Development Tools
- **Type System**: TypeScript for static type checking across the stack
- **Form Handling**: React Hook Form with Hookform/resolvers for form state management
- **Validation**: Zod for runtime type validation and schema inference
- **Date Utilities**: date-fns for date manipulation and formatting

### Build and Deployment
- **Development**: Vite with React plugin for fast development experience
- **Production**: ESBuild for optimized server bundling
- **Deployment Platform**: Replit-optimized with specific plugins for development environment