# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Core Development
- **Start development server**: `npm run dev` (uses Turbopack for faster builds)
- **Build production**: `npm run build` (uses Turbopack)
- **Start production server**: `npm start`
- **Lint code**: `npm run lint` (ESLint with Next.js config)

### Development URLs
- **Local development**: http://localhost:3000

## Project Architecture

### Technology Stack
- **Framework**: Next.js 15.5.5 with App Router
- **React**: v19.1.0 
- **TypeScript**: v5+ with strict mode enabled
- **Styling**: Tailwind CSS v4 with PostCSS integration
- **Build Tool**: Turbopack (Next.js's faster bundler)
- **Fonts**: Geist Sans and Geist Mono from next/font/google

### Project Structure
```
src/
├── app/              # Next.js App Router directory
│   ├── layout.tsx    # Root layout with font configuration
│   ├── page.tsx      # Home page component
│   ├── globals.css   # Global styles with Tailwind and CSS variables
│   └── favicon.ico   # Site favicon
public/               # Static assets (SVG icons)
```

### Key Architecture Patterns

#### App Router Structure
This project uses Next.js 13+ App Router with the `src/app` directory structure:
- `layout.tsx` defines the root HTML structure and applies global fonts
- `page.tsx` files represent route pages
- CSS variables are used for theming with dark mode support

#### Font Management
Uses Next.js font optimization with Geist font family:
- Geist Sans (variable: `--font-geist-sans`)
- Geist Mono (variable: `--font-geist-mono`)
- Fonts are preloaded and configured with CSS custom properties

#### Styling System
- **Tailwind CSS v4** with inline theme configuration in `globals.css`
- CSS custom properties for theme variables (`--background`, `--foreground`)
- Automatic dark mode support via `prefers-color-scheme`
- Responsive design patterns using Tailwind's responsive prefixes

#### TypeScript Configuration
- Strict TypeScript setup with ES2017 target
- Path aliases: `@/*` maps to `./src/*`
- Next.js TypeScript plugin integration
- Incremental compilation enabled

### Development Notes
- Uses Turbopack for both development and production builds (faster than webpack)
- ESLint configured with Next.js core web vitals and TypeScript rules
- No testing framework currently configured
- No additional documentation or coding rules files present