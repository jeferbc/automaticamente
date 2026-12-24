# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `npm run dev` - Start development server (http://localhost:3001)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint (currently not configured)

## Project Overview

This is a **single-page landing site** for "Automaticamente", a company specializing in n8n automation services for businesses. Built with **Next.js 15**, **React 19**, and **Bootstrap 5**.

**Business Focus**: Eliminating bottlenecks and automating business processes using n8n workflow automation platform.

## Architecture

### Simplified Structure
This project has been streamlined from a multi-layout template to a focused single-page application:

- **Root page** (`/`) - Main landing page showcasing automation services
- **Spanish language** - All content optimized for Spanish-speaking business market
- **Conversion-focused** - Designed for lead generation and service sales

### Key Directories

- `src/app/(MainBody)/page.jsx` - **Main landing page** (root route)
- `src/containers/layouts/sections/automaticamente/` - **Landing page sections**: `banner.js`, `feature.js`, `work.js`, `price.js`, `faq.js`, `subscribe.js` (contact form, opens a mailto), `footer.js`
  - `build.js`, `testimonial.js` and `client.js` are old template sections, not used

- `src/database/layouts/automaticamente/database.js` - **Content data** for components
- `src/constant/menu.js` - **Navigation menu** with anchor links to sections
- `src/containers/common/header.js` - **Simple header** with Spanish navigation

### Navigation Structure

Single-page navigation with smooth scrolling to sections: Servicios (#servicios), Proceso (#proceso), Precios (#precios), Preguntas (#faq), Consulta gratuita (#contacto)

### Content & Copy

**Target Market**: Spanish-speaking businesses looking to automate processes
**Value Propositions**:
- n8n open-source platform (no vendor lock-in)
- 300+ app integrations
- Expert consultation and implementation

**Pricing**: Básico $800, Profesional $2,500 and Enterprise $7,500 per month (`PlanData` in `database.js`)

### Styling

- **Read `STYLE_GUIDE.md` before any visual change.** Theme "Blanco limpio": white, light gray and black
- All styles and design tokens are in `src/styles/site.css`; the Unice template SCSS in `public/assets/scss` is no longer loaded

### Technical Features

- **Static generation** - Fast loading, SEO optimized
- **Client components** - only the header (mobile menu) and contact form
- **Path aliases** - `@/*` maps to `src/*`

### Deployment

Optimized for production deployment:
- Clean build process (`npm run build`)
- Static asset optimization
- Environment configuration support
- Ready for Vercel, Netlify, or similar platforms

## Content Updates

When updating content:
1. **Text/Copy**: Modify `src/database/layouts/automaticamente/database.js`
2. **Navigation**: Update `src/constant/menu.js`
3. **Pricing**: Edit `PlanData` in `src/database/layouts/automaticamente/database.js`
4. **Contact Info**: Update footer and contact sections accordingly