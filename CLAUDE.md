# Claude AI Agent Documentation - Product Showcase Kiosk Template

## Quick Reference
> **Note**: Update this section when app purpose, key files, or routes change significantly.

**Current App Description**: Interactive product showcase kiosk template for automotive dealerships and retail environments with touch-optimized UI, video backgrounds, and visual editor integration

**Key Files**:
- `src/App.tsx` - Router with inactivity timer (60s) + ResponsiveContainer wrapper
- `src/pages/HomePage.tsx` - Landing page with hero video
- `src/pages/ProductDetailPage.tsx` - Product details with gallery + trim selector
- `src/components/Home/HeroVideo.tsx` - Auto-playing video background
- `src/components/Home/ProductCard.tsx` - Product specs display
- `src/components/ProductDetail/ImageGallery.tsx` - Swipeable image carousel
- `src/components/ProductDetail/TrimSelector.tsx` - Expandable configuration options
- `src/components/Layout/Header.tsx` - Branding + clock
- `src/hooks/useInactivityTimer.tsx` - Auto-return home timer
- `.optidev/` - Visual editor plugins (inject-source.js, visual-editor-loader.js)

**Current Routes**:
- `/` - Home page (HeroVideo + ProductCard)
- `/product/:id` - Product detail page (ImageGallery + TrimSelector)

## Business Background

### Purpose & Use Cases
- **Interactive Product Showcases**: Template designed for automotive dealerships, showrooms, and retail environments requiring touch-optimized kiosks
- **Customer Engagement**: Self-service product exploration with immersive video, image galleries, and interactive configuration options
- **Brand Flexibility**: Currently configured for automotive (Nexus Motors/Mercedes) but adaptable for any product showcase needs

### Target Deployment Environments
- **Physical Kiosks**: 1920x1080 landscape or 1080x1920 portrait touchscreen displays in dealership showrooms
- **Tablet Stations**: iPad or Android tablets mounted in retail locations for product exploration
- **Interactive Displays**: Large format touchscreens in trade shows, exhibitions, or corporate lobbies

## Project Structure

### Core Application Files
- **`/src/App.tsx`**: Main router with inactivity timer (60-second default) and responsive container wrapper
- **`/src/main.tsx`**: Application entry point mounting to #root element
- **`/vite.config.ts`**: Build configuration with SWC React plugin, Lightning CSS, and optimized chunking strategy
- **`/public/iframe-adapter.js`**: Visual editor DOM adapter (740 lines) enabling WYSIWYG editing via parent-iframe postMessage when running in OptiDev Power Mode

### Component Organization
- **`/src/pages/`**: Page-level components (HomePage.tsx, ProductDetailPage.tsx) representing full screen views
- **`/src/components/Home/`**: Home screen components (HeroVideo.tsx for background, ProductCard.tsx for product info)
- **`/src/components/ProductDetail/`**: Detail page components (ImageGallery.tsx for swipeable images, TrimSelector.tsx for configuration)
- **`/src/components/Layout/`**: Shared layout (Header.tsx with branding/clock, ResponsiveContainer.tsx for orientation handling)

### Custom Hooks & Utilities
- **`/src/hooks/useInactivityTimer.tsx`**: Monitors user activity and triggers navigation to home after timeout
- **`/src/hooks/useOrientation.tsx`**: Detects device orientation changes for responsive layout adjustments
- **`/src/index.css`**: Tailwind CSS with custom automotive theme colors and kiosk-specific styles

## Key Template Features

### Kiosk-Specific Functionality
- **Auto-Return Home**: Inactivity timer automatically returns to home screen after 60 seconds of no interaction
- **Touch Optimization**: 44px minimum touch targets, disabled text selection, and gesture-friendly navigation
- **Orientation Awareness**: Automatic layout adaptation between landscape (1920x1080) and portrait (1080x1920) modes

### Interactive Elements
- **Video Backgrounds**: Auto-playing, muted, looping video on home screen with gradient overlay for text readability
- **Swipeable Galleries**: Touch-gesture image navigation with indicators and smooth transitions using Framer Motion
- **Expandable Configurations**: Trim selector with collapsible feature lists and real-time price calculations

### Performance Optimizations
- **Fast Build System**: Vite with SWC for ~1 second production builds and instant HMR in development
- **Code Splitting**: Separate vendor chunks (react-vendor, ui-vendor, utils) for optimal caching
- **Modern Tooling**: pnpm package manager, Lightning CSS, Biome linter for efficient development

## Visual Editor Integration

### Overview
Template integrates with **OptiDev Visual Editor** - a TypeScript-based WYSIWYG editing system for OptiDev Power Mode. Enables non-technical users to visually edit components without writing code through click-to-select interface, drag & drop, resize handles, and property panels.

### Architecture
- **Runtime Library**: TypeScript visual editor (`@optidev/visual-editor`) loaded from CDN or local dev server
- **Build-time Plugins**: Located in `.optidev/` folder (inject-source.js, visual-editor-loader.js)
- **Automatic Loading**: visualEditorLoader plugin injects script only when running in iframe
- **Environment Configuration**: CDN URL configurable via `VITE_VISUAL_EDITOR_CDN` in `.env` file

### Build-time Plugins (`.optidev/` folder)
- **inject-source.js**: Injects `data-source` (file:line:column) and `data-bind` (data path) attributes during build
- **visual-editor-loader.js**: Automatically loads visual editor script when template runs in iframe
- **Type Definitions**: Includes `.d.ts` files for TypeScript support
- **See**: Visual editor monorepo at `/optidev-visual-editor/` for detailed documentation

### Data Source Attributes
- **Source Injection Plugin**: Enabled in development mode via injectSourcePlugin in vite.config.ts
- **Format**: `<div data-source="/src/components/Hero.tsx:12:4" data-bind="product.name">` links DOM elements to source code
- **Purpose**: Enables backend AST transformations for component add/update/delete operations
- **Data Binding**: Tracks nested properties and array indices (e.g., `items[index].name`)

### Environment Configuration
Template uses `.env` file for visual editor configuration:

```bash
# Default: Local development server
VITE_VISUAL_EDITOR_CDN=http://localhost:7500/index.js

# Production/Staging: CDN URL
# VITE_VISUAL_EDITOR_CDN=https://cdn.optidev.com/visual-editor/latest/index.js
```

### Legacy Files (Not Used)
The `/public/` directory contains old visual-editor-client JavaScript files (kept as backup):
- visual-editor-client.js and modular files (component, dragdrop, layers, etc.)
- iframe-adapter.js
- **Note**: These files are NOT loaded by the new system. The new TypeScript visual editor loads via visualEditorLoader plugin.

**CRITICAL**: Do not remove `.optidev/` folder or vite.config.ts plugin configuration - required for Visual Editor integration.

## Visual Editor Development Workflow

### Prerequisites
To develop with visual editor integration, you need both the template and visual editor running simultaneously.

### Setup Instructions

**1. Start Visual Editor Dev Server** (Terminal 1)
```bash
cd /path/to/optidev-visual-editor/packages/visual-editor
pnpm dev
```
This starts the visual editor on `http://localhost:7500/index.js`

**2. Start Template Dev Server** (Terminal 2)
```bash
cd /path/to/optidev-product-showcases-1-template
pnpm dev
```
Template dev server runs on `http://localhost:5173`

**3. Environment Configuration**
Template's `.env` file is already configured to load visual editor from local dev server:
```bash
VITE_VISUAL_EDITOR_CDN=http://localhost:7500/index.js
```

### Testing in OptiDev Power Mode

**Access Template in Iframe**:
- Load template in OptiDev Power Mode (parent application)
- Template detects iframe environment via `window.self !== window.parent`
- Visual editor automatically loads from configured CDN URL
- Enable selection mode to interact with elements

**Visual Editor Features**:
- **Selection**: Click elements to select, view properties
- **Drag & Drop**: Reorder elements with 4-way positioning (top/bottom/left/right)
- **Resize**: Custom resize handles for width/height adjustments
- **Inline Edit**: Double-click text elements to edit content
- **Component CRUD**: Add, update, delete components
- **Undo/Redo**: Complete operation history support

### Troubleshooting

**Visual editor not loading:**
- Check console for errors
- Verify visual editor dev server is running on port 7500
- Confirm `.env` has correct `VITE_VISUAL_EDITOR_CDN` URL
- Check network tab for failed script load

**Data source attributes missing:**
- Verify injectSourcePlugin is enabled in vite.config.ts (development mode only)
- Check browser DevTools > Elements for `data-source` and `data-bind` attributes
- Rebuild template if plugin was just enabled

**Port conflicts:**
- Visual editor uses port 7500 (configurable in visual-editor/package.json)
- Template uses port 5173 (configurable in vite.config.ts)

### Production Deployment

For production, update `.env` to use CDN:
```bash
VITE_VISUAL_EDITOR_CDN=https://cdn.optidev.com/visual-editor/latest/index.js
```

Or override at build time:
```bash
VITE_VISUAL_EDITOR_CDN=https://cdn.optidev.com/visual-editor/v1.0.0/index.js pnpm build
```

## How AI Agents Should Use This Template

### Setting Up New Kiosk Applications
- **Clone and Configure**: Start by updating package.json name and dealership branding in Header.tsx
- **Replace Media Assets**: Update video URL in HeroVideo.tsx and image arrays in ImageGallery.tsx with product-specific content
- **Customize Product Data**: Modify ProductCard.tsx specs (acceleration, power, torque) and TrimSelector.tsx configurations

### Common Customization Tasks
- **Branding Updates**: Edit Header.tsx for dealership name/logo, adjust Tailwind config for brand colors
- **Product Information**: Update vehicle/product details in ProductCard.tsx including name, tagline, and specifications
- **Pricing & Features**: Modify TrimSelector.tsx with appropriate trim levels, features, and MSRP values

### Development Workflow
- **Start Development**: Run `pnpm dev` for hot-reload development server on port 5173
- **Build Production**: Execute `pnpm build` for optimized production bundle in dist/ directory
- **Type Checking**: Use `pnpm typecheck` separately (not included in build for speed)
- **Code Quality**: Run `pnpm lint` for Biome linting with auto-fix capabilities

### Deployment Considerations
- **Kiosk Browser Setup**: Configure browser in kiosk/fullscreen mode with disabled navigation UI
- **Touch Calibration**: Ensure touchscreen is properly calibrated for accurate interaction
- **Network Requirements**: Minimal - only needed for initial load and potential API calls

### Important Technical Notes
- **Visual Editor**: Integrated via `.optidev/` plugins, loaded from CDN/local server (TypeScript-based @optidev/visual-editor)
- **Automatic Loading**: visualEditorLoader plugin injects script only in iframe environments (no manual script tags needed)
- **Source Injection**: injectSourcePlugin enabled in development mode, injects `data-source` and `data-bind` attributes for AST mapping
- **Environment Configuration**: Visual editor CDN URL configurable via `VITE_VISUAL_EDITOR_CDN` in `.env` file (defaults to local dev server)
- **Legacy Files**: Old visual-editor-client JavaScript files in `/public/` are NOT used by new system (kept as backup)
- **React 19**: Using latest React with potential breaking changes from React 18
- **TypeScript Strict Mode**: Enabled for type safety but with some relaxed rules in biome.json
- **Environment Variables**: WORKSPACE_HOST and VITE_VISUAL_EDITOR_CDN supported for deployment-specific configuration

## AI Agent Quick Start Guide

### Initial Setup Commands
```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
```

### Key Files to Modify for New Products
1. **Content**: Update product information in ProductCard.tsx and TrimSelector.tsx
2. **Media**: Replace video/image URLs in HeroVideo.tsx and ImageGallery.tsx
3. **Branding**: Customize Header.tsx and tailwind.config.js colors

### Testing Kiosk Features
- **Inactivity Timer**: Wait 60 seconds without interaction to test auto-return
- **Orientation**: Rotate device or resize browser to test responsive layouts
- **Touch Gestures**: Test swipe functionality in image gallery on touch devices

This template provides a production-ready foundation for creating engaging, professional kiosk applications with minimal customization required for different brands and products.
