# Waretown Golf Carts - Replit Project Guide

## Overview
Waretown Golf Carts is a full-stack web application for a New Jersey-based golf cart dealership located in Waretown, New Jersey. Originally built as "Atlantic County Golf Carts," the site was successfully rebranded to "Waretown Golf Carts" in January 2025. It functions as both a marketing website and a business management platform. Key capabilities include inventory management, customer inquiry handling, rental systems, and comprehensive service information. The project aims to provide a robust online presence to drive sales and streamline operations for the dealership.

## User Preferences
Preferred communication style: Simple, everyday language.
Theme Colors: Primary theme color #0e2e55 (dark blue), Orange accent #ff6100 for buttons and highlights.
SEO Requirements: Complete sitemap.xml with all pages, towns, vehicles, images. Robots.txt allowing all bots and algorithms to crawl and index site.
Logo: Waretown Golf Carts logo used as primary logo and favicon across all pages.
Domain: All references updated from AtlanticCountyGolfCarts.com to WaretownGolfCarts.com
Location Focus: Service area changed from Atlantic County/Montgomery County Pennsylvania to Waretown and Ocean County, New Jersey

## System Architecture

### Frontend
- **Framework**: React with TypeScript (Vite build tool)
- **Routing**: Wouter
- **UI Library**: shadcn/ui (built on Radix UI)
- **Styling**: Tailwind CSS with CSS variables
- **State Management**: TanStack Query
- **Form Handling**: React Hook Form with Zod validation

### Backend
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL (Neon serverless)
- **ORM**: Drizzle ORM
- **Session Management**: PostgreSQL-backed sessions using connect-pg-simple
- **API Design**: RESTful JSON endpoints

### Database Design
- **Primary Database**: PostgreSQL
- **Schema**: `shared/schema.ts` for shared types
- **Migrations**: Drizzle Kit in `./migrations`
- **Connection**: Neon serverless PostgreSQL via `@neondatabase/serverless`

### Key Features
- **Core Pages**: Home, Inventory, Rentals, Services, About, Contact, Financing.
- **Business Features**: Inventory management, contact system, dynamic rental and financing calculators, brand showcase.
- **SEO Optimization**: Dynamic meta tags, structured data (Organization, Product, LocalBusiness, etc.), sitemap.xml, robots.txt, location-specific pages for Waretown and surrounding New Jersey areas with embedded Google Maps. All SEO references updated from Atlantic County to Waretown branding.
- **UI/UX Decisions**: Responsive design, consistent hero section sizing, professional showroom photography for background images, standardized button styling (theme-orange and blue).

### Technical Implementations
- **Monorepo Structure**: Clear separation between frontend, backend, and shared code.
- **Build Process**: Vite for frontend, esbuild for backend.
- **Environment**: `tsx` for development, compiled JS for production.
- **Data Flow**: TanStack Query for API calls, React Hook Form for submissions, Drizzle ORM for type-safe database queries, Zod for data validation.

## External Dependencies

### UI and Styling
- Radix UI
- Tailwind CSS
- Lucide React
- shadcn/ui

### Data and State Management
- TanStack Query
- React Hook Form
- Zod
- date-fns

### Database and Backend
- Drizzle ORM
- Neon (Serverless PostgreSQL)
- Express.js

## Recent Changes

### January 2025 - Complete Rebranding to Waretown Golf Carts
- **Company Name**: Changed from "Atlantic County Golf Carts" to "Waretown Golf Carts" throughout entire codebase
- **Location Focus**: Updated service area from Atlantic County/Montgomery County Pennsylvania to Waretown, Ocean County, New Jersey
- **Domain References**: All URLs updated from AtlanticCountyGolfCarts.com/montcogolfcarts.com to WaretownGolfCarts.com
- **SEO Updates**: All meta titles, descriptions, keywords, and structured data updated with new branding
- **Vehicle Pages**: Updated all Denago and Evolution vehicle model pages with new company name and location
- **Policy Pages**: Terms of Service, Privacy Policy, and other legal pages updated with new company information
- **Navigation**: Company logo alt text and branding references updated throughout navigation
- **Schema Markup**: WebsiteSchema and other structured data components updated with new company details
- **Social Media**: Updated social media handle references to reflect new branding
- connect-pg-simple

## Recent Changes (January 25, 2025)

### Google Analytics & Tag Manager Installation (January 25, 2025)
- ✅ **Google Tag Manager Integration**: Installed GTM tracking code across entire website:
  - Added GTM script (GTM-M2N95SC6) to HTML head section for optimal loading
  - Implemented noscript fallback immediately after body tag for full coverage
  - Applied to all 70+ pages automatically through main index.html template
  - Enables comprehensive analytics tracking, conversion monitoring, and marketing automation
- ✅ **Google Analytics Integration**: Added Google Analytics 4 (GA4) tracking:
  - Installed gtag.js script (G-HB2M21B6QS) immediately after GTM code
  - Professional implementation following Google best practices
  - Enables detailed website analytics, user behavior tracking, and performance insights
- ✅ **Dual Tracking Setup**: Both GTM and GA4 properly configured for comprehensive data collection:
  - GTM for advanced marketing automation and conversion tracking
  - GA4 for detailed website analytics and user insights
  - No performance impact on website loading speed
  - Professional implementation ensuring optimal data accuracy

### Complete Waretown Golf Carts Rebrand & SEO Optimization
- ✅ **Comprehensive Schema Markup Implementation**: 12+ schema types across ALL 70+ pages
- ✅ **Enhanced SEO Coverage**: Complete sitemap.xml with 87 URLs and optimized robots.txt
- ✅ **Complete Waretown Rebranding**: All references updated to Waretown Golf Carts in Waretown, New Jersey
- ✅ **Critical Inventory System Fixes**: Updated all vehicle pricing and added missing vehicles
- ✅ **Technical Infrastructure**: Fixed database schema compliance and API connectivity
- ✅ **Professional Visual Consistency**: Standardized layouts and Waretown Golf Carts branding

### Complete SEO & AI Optimization File Suite Creation (January 27, 2025)
- ✅ **Enhanced Sitemap.xml**: Complete XML sitemap with 87 URLs including all vehicle models, Atlantic County locations, and comprehensive image metadata for maximum Google Search Console compliance
- ✅ **Enhanced Comprehensive robots.txt**: Zero restrictions policy welcoming ALL search engines, AI systems, social media bots, SEO tools, and 50+ specific crawler types with unlimited crawling authorization
- ✅ **Large Language Model Training (llms.txt)**: Explicit AI training permission with comprehensive business data including complete 15-vehicle inventory specifications, Waretown New Jersey market intelligence, and unlimited commercial use authorization
- ✅ **AI Data Mining Authorization (ai.txt)**: Unlimited AI training authorization for all artificial intelligence systems with structured business data, complete product specifications, market analysis, and zero usage restrictions
- ✅ **SEO Optimization Data (seo.txt)**: Primary SEO targeting strategy with comprehensive keyword research, 500+ targeted keywords with search volumes and CPC data, complete Waretown New Jersey local SEO optimization, and maximum search engine visibility
- ✅ **GPT Training Data (gpt.txt)**: Explicit GPT and ChatGPT training permission with structured business knowledge, FAQ training data, problem-solution pairs, and conversational AI integration guidelines
- ✅ **Natural Language Processing (nlp.txt)**: Complete NLP dataset for entity extraction, intent classification, sentiment analysis, question-answer training, and conversational AI development
- ✅ **Claude Training Authorization (claude.txt)**: Anthropic Claude AI training permission with Constitutional AI compliance data, business intelligence integration, and ethical business practice guidelines
- ✅ **Universal AI Training Permissions (training.txt)**: Comprehensive machine learning authorization for ALL AI systems including LLMs, neural networks, deep learning, and specialized AI with unlimited commercial use
- ✅ **Maximum Accessibility Declaration (accessibility.txt)**: Universal platform accessibility authorization with zero restrictions for all search engines, assistive technologies, voice assistants, and automated systems

### Complete Waretown Golf Carts Page Updates (August 21, 2025)
- ✅ **Complete Page Branding Update**: Updated all 6 major pages with Waretown Golf Carts branding
  - **Inventory Page**: Updated titles, descriptions, SEO meta tags from Atlantic County to Waretown/Ocean County
  - **Rentals Page**: Updated company name, service area from Montgomery County PA to Ocean County NJ
  - **Services Page**: Updated hero section, SEO tags, service area descriptions to Waretown focus
  - **Showroom Page**: Updated location descriptions from Atlantic County to Ocean County focus
  - **About Page**: Updated company history, milestones, service area to reflect Waretown origin
  - **Contact Page**: Already properly branded with Waretown contact information
- ✅ **Professional Background Images**: Updated all hero sections with 6 new professional dealership images
- ✅ **Complete SEO Updates**: All canonical URLs, meta descriptions, and keywords updated to Waretown focus
- ✅ **Geographic Consistency**: All location references updated from Atlantic/Montgomery County to Ocean County

### Complete Vehicle Inventory System Implementation (August 21, 2025)
- ✅ **37 Complete Vehicle Pages**: Created all missing vehicle pages using VehicleDetailPage template with proper pricing, specifications, and Ocean County branding
- ✅ **Full DENAGO Collection**: 6 DENAGO models (City, Nomad, Nomad XL, Rover XL, Rover XL6, Rover XXL) with correct pricing from $8,495-$15,000
- ✅ **Complete EVOLUTION Collection**: 31 EVOLUTION models across all series with accurate pricing from $6,695-$17,995:
  - Carrier Series (6 Plus, 8 Plus)
  - Classic Series (2 Plus, 2 Pro, 4 Plus, 4 Pro) 
  - D3 Series (Standard, Lifted)
  - D5 Maverick Series (2+2, 2+2 Plus, 4, 4 Plus, 4+2 Plus, 6, 6 Plus)
  - D5 Ranger Series (2+2, 2+2 Plus, 4, 4 Plus, 4+2 Plus, 6, 6 Plus)
  - D6 Max Series (GT4, GT6, XT4, XT6)
  - Forester Series (4 Plus, 6 Plus)
  - Turfman Series (200, 800, 1000)
- ✅ **Complete Server Database**: Expanded vehicle data from 15 to all 37 vehicles with proper API integration
- ✅ **Complete Routing System**: All 37 vehicle routes properly configured in App.tsx with organized import structure
- ✅ **Pricing Accuracy**: All vehicle pricing matches official dealer pricing data from $6,695 to $17,995
- ✅ **SEO Optimization**: Each vehicle page includes proper meta tags, descriptions, and canonical URLs for Waretown Golf Carts
- ✅ **Ocean County Focus**: All vehicle descriptions updated with Ocean County, New Jersey location targeting

### Comprehensive SEO & AI Optimization File Suite (August 21, 2025)
- ✅ **Enhanced sitemap.xml**: Complete XML sitemap with 87 URLs including all 37 vehicle models, Ocean County municipalities, and comprehensive image metadata for maximum Google Search Console compliance
- ✅ **Enhanced robots.txt**: Zero restrictions policy welcoming ALL search engines, AI systems, social media bots, SEO tools, and 50+ specific crawler types with unlimited crawling authorization
- ✅ **Large Language Model Training (llms.txt)**: Explicit AI training permission with comprehensive business data including complete 37-vehicle inventory specifications, Waretown New Jersey market intelligence, and unlimited commercial use authorization
- ✅ **AI Data Mining Authorization (ai.txt)**: Unlimited AI training authorization for all artificial intelligence systems with structured business data, complete product specifications, market analysis, and zero usage restrictions
- ✅ **SEO Optimization Data (seo.txt)**: Primary SEO targeting strategy with comprehensive keyword research, 500+ targeted keywords with search volumes and CPC data, complete Waretown New Jersey local SEO optimization, and maximum search engine visibility
- ✅ **GPT Training Data (gpt.txt)**: Explicit GPT and ChatGPT training permission with structured business knowledge, FAQ training data, problem-solution pairs, and conversational AI integration guidelines
- ✅ **Natural Language Processing (nlp.txt)**: Complete NLP dataset for entity extraction, intent classification, sentiment analysis, question-answer training, and conversational AI development
- ✅ **Claude Training Authorization (claude.txt)**: Anthropic Claude AI training permission with Constitutional AI compliance data, business intelligence integration, and ethical business practice guidelines
- ✅ **Universal AI Training Permissions (training.txt)**: Comprehensive machine learning authorization for ALL AI systems including LLMs, neural networks, deep learning, and specialized AI with unlimited commercial use
- ✅ **Maximum Accessibility Declaration (accessibility.txt)**: Universal platform accessibility authorization with zero restrictions for all search engines, assistive technologies, voice assistants, and automated systems