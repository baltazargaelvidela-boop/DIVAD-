# Overview

DIVAD is a next-generation AI-powered social networking platform designed for young adults who value authentic connections. The platform uses advanced artificial intelligence to create personality-based matches while maintaining anonymity until users choose to reveal themselves. With a futuristic, professional design that rivals major social networks, DIVAD combines cutting-edge technology with meaningful social interaction to revolutionize how young people connect online.

# User Preferences

Preferred communication style: Simple, everyday language.
Multi-language support: Application must be available in English, Spanish, and Portuguese.
Design requirements: Professional, futuristic design targeting young adults with AI-powered features.
Brand name: DIVAD (replacing ConnectMind throughout the application).

# System Architecture

## Frontend Architecture

The client is built as a React single-page application using:
- **React 18** with TypeScript for type safety
- **Wouter** for lightweight client-side routing
- **TanStack Query** for server state management and caching
- **shadcn/ui components** built on Radix UI primitives for consistent design
- **Tailwind CSS** with custom CSS variables for theming
- **Vite** as the build tool and development server
- **i18next & react-i18next** for internationalization with English, Spanish, and Portuguese support

The application follows a page-based routing structure with protected routes that require authentication. Key pages include landing, home dashboard, personality quiz, matches discovery, and real-time chat. All pages support multi-language functionality with dynamic language switching.

## Backend Architecture

The server uses a Node.js Express framework with:
- **Express.js** as the web framework
- **TypeScript** for type safety across the full stack
- **Drizzle ORM** for database operations with PostgreSQL
- **WebSocket** integration for real-time chat functionality
- **Session-based authentication** using connect-pg-simple for PostgreSQL session storage

The backend follows a modular structure with separated concerns for routing, data storage, authentication, and real-time communication.

## Database Design

Uses **PostgreSQL** as the primary database with Drizzle ORM for schema management:
- **Users table** with both authenticated identity and anonymous profile data
- **Matches table** tracking compatibility scores and mutual interest status
- **Messages table** for chat history linked to matches
- **Reports and Blocks tables** for safety and moderation features
- **Sessions table** for authentication state management

The schema supports anonymous profiles with personality data stored as JSON, interests as text arrays, and referential integrity between related entities.

## Authentication System

Implements **Replit's OpenID Connect (OIDC)** authentication:
- OAuth2/OIDC flow for secure user authentication
- Session management with PostgreSQL-backed storage
- Middleware for protecting authenticated routes
- Integration with Replit's identity system for seamless user onboarding

## Real-time Communication

**WebSocket implementation** for instant messaging:
- Server-side WebSocket handling with connection management
- Real-time message delivery between matched users
- Client-side WebSocket integration with React state management
- Message persistence in PostgreSQL for chat history

## Matching Algorithm

**Compatibility scoring system** based on:
- Shared interests calculation using set intersection
- Personality trait analysis from quiz responses
- Values and lifestyle compatibility assessment
- Algorithmic scoring to present most compatible users first

## Safety Features

**User protection mechanisms** include:
- Anonymous profiles to protect user privacy
- Reporting system for inappropriate behavior
- Blocking functionality to prevent unwanted contact
- Photo reveal system requiring mutual consent
- Content moderation capabilities

# External Dependencies

## Database Service
- **Neon PostgreSQL** - Serverless PostgreSQL database hosting
- Connection managed through environment variable DATABASE_URL
- Used for all persistent data storage including users, matches, messages, and sessions

## Authentication Provider
- **Replit OIDC** - OpenID Connect authentication service
- Handles user identity verification and OAuth2 flow
- Requires ISSUER_URL and REPL_ID environment variables
- Integrates with Replit's user management system

## UI Component Library
- **shadcn/ui** - Pre-built React components based on Radix UI
- **Radix UI** - Unstyled, accessible UI primitives
- **Tailwind CSS** - Utility-first CSS framework for styling
- Configured with custom design tokens and theming

## Internationalization
- **i18next** - Internationalization framework for JavaScript
- **react-i18next** - React integration for i18next
- **i18next-browser-languagedetector** - Automatic language detection from browser settings
- Translation files support English, Spanish, and Portuguese
- Dynamic language switching with local storage persistence

## Form and Validation
- **React Hook Form** - Form state management and validation
- **Zod** - Schema validation for form inputs and API payloads
- **@hookform/resolvers** - Integration between React Hook Form and Zod

## Development Tools
- **Vite** - Fast development server and build tool
- **TypeScript** - Static type checking across frontend and backend
- **ESBuild** - Fast JavaScript bundler for production builds
- **Replit-specific plugins** - Development environment integration