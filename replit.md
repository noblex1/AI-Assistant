# Chat Application with AI Integration

## Overview

A full-stack chat application built with React, Express, and AI integration using OpenAI's GPT model. The application features a modern UI built with shadcn/ui components and Tailwind CSS, with real-time messaging capabilities and AI-powered responses. The backend uses Express.js with Drizzle ORM for database operations and includes session-based message management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API with session-based message management
- **Database Layer**: Drizzle ORM configured for PostgreSQL
- **Storage**: In-memory storage implementation with interface for future database integration
- **Error Handling**: Centralized error handling middleware
- **Development**: Hot module replacement with Vite integration

### Data Storage
- **Database**: PostgreSQL (configured via Drizzle)
- **ORM**: Drizzle ORM with type-safe queries
- **Schema**: Messages table with fields for content, role, session ID, and timestamps
- **Migration**: Drizzle Kit for schema migrations

### Authentication & Session Management
- **Sessions**: UUID-based session identifiers for message grouping
- **Storage Interface**: Abstracted storage interface allowing for multiple implementations
- **Current Implementation**: In-memory storage for development

### AI Integration
- **Provider**: OpenAI API integration
- **Model**: GPT-5 (latest model as of implementation)
- **Message Flow**: User messages trigger AI responses with conversation history context
- **Response Handling**: Asynchronous AI response generation with error handling

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL client for Neon database
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: CLI tools for database schema management and migrations

### Frontend Dependencies
- **@tanstack/react-query**: Server state management and caching
- **@radix-ui/react-***: Headless UI components for accessibility
- **class-variance-authority**: Utility for managing component variants
- **tailwindcss**: Utility-first CSS framework
- **wouter**: Lightweight routing library

### Backend Dependencies
- **express**: Web framework for Node.js
- **openai**: Official OpenAI API client
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **tsx**: TypeScript execution environment for development

### Development Dependencies
- **vite**: Build tool and development server
- **@replit/vite-plugin-***: Replit-specific development plugins
- **esbuild**: Fast JavaScript bundler for production builds