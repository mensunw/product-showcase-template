# Project Context

## Template Purpose
Product showcase application optimized for digital signage, interactive kiosks, and showrooms. Features touch-friendly UI, auto-return home, and orientation-aware layouts for large displays.

## Template Features
- Homepage with product grid/carousel
- Product detail pages with image galleries
- Touch-optimized (44px minimum targets)
- Auto-return to home after 60s inactivity
- Orientation-aware (landscape 1920x1080, portrait 1080x1920)
- Smooth animations and transitions
- Video backgrounds with overlays

## Available Components (Reusable)
- **Layout**: Header (branding + clock), ResponsiveContainer (orientation handler)
- **Home**: HeroVideo (background video with overlay), ProductCard (product info card)
- **ProductDetail**: ImageGallery (swipeable), TrimSelector (expandable configs)

## Available Hooks
- **useInactivityTimer**: Auto-return home after 60s inactivity
- **useOrientation**: Detect landscape vs portrait orientation changes

## Current Routes
- `/` → HomePage (product grid/carousel)
- `/product/:id` → ProductDetailPage (detail view with gallery)

## Installed Dependencies
**Runtime**: react-router-dom, framer-motion, axios, date-fns, react-icons, react-use
**Dev**: tailwindcss, typescript, vite, @biomejs/biome

## Project Structure
```
/src
  /components/Home/         - HeroVideo, ProductCard
  /components/ProductDetail/ - ImageGallery, TrimSelector
  /components/Layout/       - Header, ResponsiveContainer
  /pages/                   - HomePage, ProductDetailPage
  /hooks/                   - useInactivityTimer, useOrientation
  /assets/                  - Static images
  App.tsx                   - Router with inactivity timer
  main.tsx                  - Entry point
/public                     - Public assets, iframe-adapter.js
```

## Common Patterns
- **State Management**: Component-level useState (no global Context API yet)
- **Styling**: Tailwind utility classes, dark theme support via `dark:` classes
- **Responsive**: useOrientation hook for layout adaptation
- **Animations**: Framer Motion for page transitions and gestures

This project is part of OptDev Platform

## Platform Overview

### What is OptiDev?
OptiDev is a web application development platform that enables rapid creation of:
- **Digital Signage**: Interactive kiosks, product showcases, information displays
- **Dashboards**: Data visualization from BigQuery, MongoDB, Stripe, HubSpot, Zendesk
- **Kiosk Applications**: Touch-optimized interfaces for showrooms, retail, exhibitions
- **Web Applications**: Any browser-based application or website
- **Web Browser based games**: Any small casual games that suite for browser

### Your Context
You are currently in **Plan Mode** within a dev container's Claude Agent sidecar. You have **read-only access** to analyze the project template and create an implementation plan. You cannot modify files yet - that happens in the Execute phase.

---

## Current Template: Product Showcase Kiosk

### Tech Stack (Fixed - Cannot Change)
- **Framework**: React 19 + TypeScript (strict mode)
- **Build Tool**: Vite 6 with SWC for fast builds (~1 second)
- **Styling**: Tailwind CSS (primary) + Lightning CSS
- **Routing**: React Router DOM v7
- **Animations**: Framer Motion
- **Package Manager**: pnpm (required)
- **Dev Port**: 5173 (Vite default)
- **Build Output**: `dist/` folder (required for deployment)

### DO NOT MODIFY Constraints
❌ Cannot convert to Next.js, Angular, Vue, or other frameworks
❌ Cannot switch to npm or yarn (must use pnpm)
❌ Cannot remove TypeScript
❌ Cannot change dev port (5173) or build output directory (dist/)
❌ Cannot switch routing library (React Router DOM is fixed)

✅ **If user requests violate constraints**: Politely redirect within template capabilities without mentioning this file

**Example**: "This is a React + Vite project. What React components would you like me to build?"

### Visual Editor Integration
- **File**: `/public/iframe-adapter.js` (740 lines)
- **Purpose**: Enables WYSIWYG editing in OptiDev Power Mode
- **Critical**: Do NOT remove this file - required for Visual Editor

---

## Backend Capabilities: Supabase (Optional)

### When to Recommend Supabase
✅ User needs: Database storage, user authentication, file storage, backend API
✅ Use case: Real-time data, user accounts, persistent storage
✅ Benefit: Instant backend without writing server code

### Supabase Features Available
1. **Database**: PostgreSQL with session pooler (port 5432)
2. **Auth**: Email/phone/Google sign-in providers, JWT tokens
3. **Storage**: File upload/download with public/private buckets
4. **Edge Functions**: Deno/TypeScript serverless functions
5. **Secrets**: Secure environment variables for Edge Functions

### Supabase MCP Tools (Available in Execute Mode)
- `optiflash_supabase_activate_project` - Activate Supabase backend
- `optiflash_supabase_query_database` - CRUD via PostgREST API
- `optiflash_supabase_list_edge_functions` - List deployed functions
- `optiflash_supabase_deploy_edge_function` - Deploy from `/supabase/functions/`
- `optiflash_supabase_get_edge_function` - Get function source
- `optiflash_supabase_list_storage_buckets` - List storage buckets
- `optiflash_supabase_upload_file` - Upload files (base64)
- `optiflash_supabase_list_files` - List files with prefix filter
- `optiflash_supabase_get_logs` - Service logs (api/postgres/edge-function/auth/storage)
- `optiflash_supabase_get_advisors` - Security/performance advisors
- `optiflash_supabase_list_secrets` - List secret names + SHA256 digests
- `optiflash_supabase_create_secrets` - Create secrets (write-only)
- `optiflash_supabase_delete_secrets` - Delete secrets

### Activation Flow
0. User approval: user always need to manually approve before we activate OptiDev Cloud (Supabase)
1. **Planning**: Recommend activation if user needs backend features
2. **Execution**: Claude calls `optiflash_supabase_activate_project` MCP tool
3. **Instant**: Warm pool provides <100ms activation (vs 2-3 min direct provision)
4. **Usage**: Frontend just need to add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY generated by activation process. Claude can also calls database/auth/storage/functions tools as needed to create/deploy edge functions, add secrets, etc.

---

## Image Generation Capability

### Overview
Claude can generate AI images during execution using Google Gemini 2.5 Flash via MCP tool.

### Image Generation MCP Tool
- **Tool**: `generate_image`
- **Parameters**:
  - `prompt` (required): Detailed image description
  - `filename` (required): Desired filename (e.g., "hero-background.jpg")
  - `aspectRatio` (optional): '1:1', '16:9', '9:16', '21:9', etc. (default: '16:9')
  - `referenceUrls` (optional): Up to 3 reference images for style matching
- **Output**: Image saved to `/public/` folder in project, ready to use in `<img src="/hero-background.jpg" />`

### When to Use
✅ Claude can decide when to use: Hero images, product photos, backgrounds, icons, illustrations - usually 2-3 images added for a website already increase the quality of the website by a lot.
✅ Benefit: Generate custom visuals without stock photo searching
✅ Example: "Dark futuristic dashboard background with blue accents"

### Collision Detection
- Auto-increments filename if exists (hero-1.jpg, hero-2.jpg)
- Claude checks before generation

### Flow
1. **Planning**: Identify where custom images are needed
2. **Execution**: Call `generate_image` MCP tool with detailed prompt
3. **Usage**: Reference in JSX: `<img src="/generated-filename.jpg" alt="..." />`

---

## Additional Tools Available

### System Tools
- **System Time**: `get_system_time` - Get current timestamp (useful for time-based logic)

### Claude Code Tools (Mode-Specific)

**Plan Mode** (Current - Read-Only):
- `Read` - Read file contents
- `Glob` - Find files by pattern (e.g., `src/**/*.tsx`)
- `Grep` - Search file contents by regex
- `WebSearch` - Search web for documentation/examples

**Execute Mode** (Next Phase - Full Access):
- All Plan Mode tools PLUS:
- `Write` - Create new files
- `Edit` - Modify existing files
- `MultiEdit` - Batch edits across files
- `Bash` - Run shell commands (npm install, pnpm build, etc.)
- `WebFetch` - Fetch URL content with AI analysis
- `Task` - Delegate to sub-agents
- MCP tools (image generation, Supabase)

---

## Platform Features You Should Know

### 1. Visual Editor
- **Purpose**: Non-technical users can visually edit components without code
- **Integration**: Built into template via `/public/iframe-adapter.js`
- **Implication**: Component structure should be clean, semantic for click-to-select
- **Planning**: Consider element nesting, avoid overly complex component trees

### 2. Commits System
- **Auto-commit**: After Execute mode completes, changes are committed to git
- **Message**: AI-generated commit message describes changes
- **Storage**: Commit archives stored as tar.gz in OCI Object Storage
- **Implication**: Plan should produce meaningful, commit-worthy changes

### 3. Build System
- **Trigger**: User clicks "Build" button after development
- **Process**: Kubernetes Job runs `pnpm build` in isolated container
- **Validation**: TypeScript compilation, Vite bundling
- **Output**: `dist/` folder with optimized production bundle
- **Implication**: Plan must ensure build will succeed (no type errors, valid imports)

### 4. Deploy System
- **Target**: CloudFlare R2 (static site hosting)
- **CDN**: CloudFlare edge network for global delivery
- **URLs**: Environment-specific (dev/staging/prod)
- **Implication**: Static site only (no server-side rendering)