# Product Showcase Kiosk Template

A modern, touch-optimized product showcase application designed for interactive kiosks in dealerships, showrooms, and retail environments.

## Features

### 🎯 Interactive Touch Experience
- Full touch-screen optimization with gesture support
- Swipeable image galleries with smooth animations
- Large, accessible touch targets (44px minimum)
- Touch feedback on all interactive elements

### 📱 Responsive Design
- Automatic orientation detection (landscape/portrait)
- Fluid layouts adapting to 1920x1080 and 1080x1920 displays
- Optimized for both horizontal and vertical kiosk screens
- Seamless transitions between orientations

### 🎬 Engaging Home Screen
- Full-screen video hero background
- Eye-catching product showcase with specs
- Animated content reveals
- Call-to-action buttons for exploration

### 🚗 Product Details View
- Interactive image gallery with navigation controls
- Product configuration options (trim levels)
- Feature comparison displays
- Real-time pricing information

### ⏱️ Smart Auto-Return
- 60-second inactivity timer
- Automatic return to home screen
- Maintains fresh experience for new visitors
- Configurable timeout duration

### 🎨 Professional Design
- Clean, modern interface
- Smooth Framer Motion animations
- Real-time date/time display
- Professional branding header

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and optimized builds
- **Tailwind CSS 3** for responsive styling
- **Framer Motion** for smooth animations
- **React Router** for navigation
- **date-fns** for time formatting

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Configuration

#### Timeout Duration
Adjust the auto-return timeout in `src/App.tsx`:
```typescript
useInactivityTimer(60000); // Change value in milliseconds
```

#### Product Information
Update product details in:
- `src/components/Home/ProductCard.tsx` - Home screen product info
- `src/pages/ProductDetailPage.tsx` - Detail page header
- `src/components/ProductDetail/TrimSelector.tsx` - Trim options and features

#### Media Assets
Replace video and images URLs in:
- `src/pages/HomePage.tsx` - Hero video URL
- `src/pages/ProductDetailPage.tsx` - Product image gallery URLs

## Deployment

The application is optimized for kiosk deployment:

1. Build the production version:
```bash
npm run build
```

2. Deploy the `dist` folder to your web server

3. Configure the browser for kiosk mode:
   - Full-screen display
   - Disable browser UI elements
   - Prevent user navigation
   - Auto-start on system boot

## Browser Kiosk Mode

### Chrome/Edge Kiosk Setup
```bash
# Windows
chrome.exe --kiosk --kiosk-printing "http://your-domain.com"

# macOS
open -a "Google Chrome" --args --kiosk --kiosk-printing "http://your-domain.com"

# Linux
google-chrome --kiosk --kiosk-printing "http://your-domain.com"
```

## Customization

### Branding
- Update dealer name in `src/components/Layout/Header.tsx`
- Modify logo in the Header component
- Adjust color scheme in `tailwind.config.js`

### Content
- All text content is easily editable in component files
- No backend required - all content is static
- Easy to update with AI assistants like Claude

## Performance

- Optimized for touch devices
- Smooth 60fps animations
- Fast page transitions
- Minimal bundle size (~370KB gzipped)
- Instant loading with Vite

## License

MIT