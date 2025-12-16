# Design Dreamz Studio Website

## Overview
A professional portfolio website for Design Dreamz Studio, showcasing product design, CAD prototyping, 3D printing services, and CAD training programs. Features an interactive design studio where users can create their own designs.

## Current State
- Frontend prototype complete with all major sections
- Interactive design studio with drawing tools
- Responsive design with dark/light mode support

## Project Architecture

### Frontend (`client/src/`)
- **pages/home.tsx** - Main landing page assembling all sections
- **components/** - Reusable UI components:
  - `Navbar.tsx` - Fixed navigation with mobile menu
  - `HeroSection.tsx` - Full-screen hero with CTA buttons
  - `ServicesSection.tsx` - 5 service cards in grid layout
  - `DesignStudio.tsx` - Interactive canvas with drawing tools
  - `PortfolioSection.tsx` - Filterable project gallery with lightbox
  - `AboutSection.tsx` - Company info with stats
  - `ContactSection.tsx` - Contact form with info panel
  - `Footer.tsx` - Site footer with links
  - `ThemeToggle.tsx` - Dark/light mode toggle

### Assets (`attached_assets/generated_images/`)
- Custom logo design
- Hero background image
- Portfolio showcase images

### Backend (`server/`)
- Express.js setup (ready for API routes)
- In-memory storage interface

## User Preferences
- Brand: Design Dreamz Studio
- Services: Product Design, CAD Prototypes, 3D Printing, Student Projects, CAD Training
- Tagline: "Dreams → Reality through Technology"
- Interactive feature: User can create their own designs

## Recent Changes
- December 16, 2025: Initial frontend prototype created
  - Generated custom logo and portfolio images
  - Built all frontend components
  - Implemented interactive design studio with canvas tools
  - Added dark/light mode support

## Tech Stack
- React + TypeScript
- Tailwind CSS with Shadcn UI
- Wouter for routing
- TanStack Query for data fetching
- Express.js backend
