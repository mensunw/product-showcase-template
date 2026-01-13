# Product Showcase Template Changelog

## 2025-11-08 - Visual Editor Integration

### Changed
- **New Vite Plugins**: Migrated from local `vite-plugin-inject-source.js` to new `@optidev/vite-plugins` package in `.optidev/` folder
- **Automatic Script Loading**: Removed manual visual-editor-client.js loading from index.html, now handled by visualEditorLoader plugin
- **Environment-Based CDN**: Visual editor CDN URL now configurable via `VITE_VISUAL_EDITOR_CDN` environment variable (defaults to `http://localhost:7500/index.js` for local development)
- **See**: `.optidev/` folder for plugin files, `.env` for configuration

### Added
- **Hidden .optidev Folder**: Contains inject-source.js, inject-source.d.ts, visual-editor-loader.js, visual-editor-loader.d.ts (4 files from @optidev/vite-plugins)
- **.env File**: Default configuration with `VITE_VISUAL_EDITOR_CDN=http://localhost:7500/index.js`

### Removed
- **Manual Script Loading**: Deleted 9 lines of manual visual-editor-client.js loading code from index.html (lines 16-24)
- **Stale Build Artifacts**: Cleaned up compiled .js and .d.ts files from src/ directory that were interfering with builds

## 2025-11-07 - Slim Iframe Adapter (Superseded)

### Changed
- **Modular Architecture**: Refactored from 3,408-line monolithic visual-editor-client.js to 740-line slim iframe-adapter.js
- **Removed Dependencies**: Eliminated 600KB external dependencies (Moveable.js, InteractJS CDN scripts) from index.html
- **Size Reduction**: 78% size reduction in visual editor client code
- **See**: `VISUAL_EDITOR_ARCHITECTURE.md` for architecture details
- **Note**: This approach was superseded by the TypeScript-based visual editor integration on 2025-11-08

## 2025-11-05 - Initial Template

### Added
- **Product Showcase Kiosk**: Interactive automotive dealership template for 1920x1080 landscape touchscreens
- **Auto-Return Home**: 60-second inactivity timer automatically returns to home screen
- **Touch Optimization**: 44px minimum touch targets, disabled text selection, gesture-friendly navigation
- **Swipeable Gallery**: Touch-gesture image navigation with Framer Motion animations
- **Trim Selector**: Expandable configurations with real-time price calculations
- **Orientation Awareness**: Automatic layout adaptation for landscape/portrait modes
- **Video Background**: Auto-playing hero video with gradient overlay
- **See**: `CLAUDE.md` for template documentation

### Tech Stack
- **Build System**: Vite with SWC React plugin (~1 second production builds)
- **UI Framework**: React 19 with TypeScript strict mode
- **Styling**: Tailwind CSS with Lightning CSS for optimization
- **Routing**: React Router v6
- **Animation**: Framer Motion for smooth transitions
- **Package Manager**: pnpm for efficient dependency management
