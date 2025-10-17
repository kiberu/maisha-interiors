# INOVATION - Project Structure

This project follows Next.js 15 App Router best practices with a clean, organized folder structure.

## 📁 Folder Structure

```
maisha/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page (integrates all sections)
│   ├── globals.css              # Global styles with theme variables
│   └── favicon.ico
│
├── components/                   # React components
│   ├── ui/                      # Reusable UI components (shadcn/ui)
│   │   ├── button.tsx           # Button component with variants
│   │   ├── card.tsx             # Card component for product displays
│   │   └── badge.tsx            # Badge component for prices/labels
│   │
│   ├── layout/                  # Layout components
│   │   ├── Header.tsx           # Site header with navigation
│   │   └── Footer.tsx           # Site footer with links and newsletter
│   │
│   └── sections/                # Page sections
│       ├── HeroSection.tsx      # Hero banner with featured product
│       ├── CategoriesSection.tsx # Product categories grid
│       ├── BedCollectionSection.tsx # Bed collection showcase
│       ├── NewArrivalsSection.tsx # New arrivals carousel
│       └── AboutSection.tsx     # About us section
│
├── lib/                         # Utility functions
│   └── utils.ts                 # Helper functions (cn for classNames)
│
├── types/                       # TypeScript type definitions
│   └── index.ts                 # Product and Category interfaces
│
├── constants/                   # Static data and constants
│   └── products.ts              # Product data and categories
│
├── public/                      # Static assets
│   └── *.svg                    # SVG icons
│
└── Configuration files
    ├── package.json             # Dependencies
    ├── tsconfig.json            # TypeScript config
    ├── tailwind.config.ts       # Tailwind CSS config
    ├── components.json          # shadcn/ui config
    └── next.config.ts           # Next.js config
```

## 🎨 Design System

### Color Palette
- **Primary**: Orange/Gold (#F5A962) - Used for CTAs, accents, and highlights
- **Secondary**: Beige/Cream - Used for secondary elements
- **Foreground**: Dark Gray (#171717) - Main text color
- **Background**: White (#FFFFFF) - Main background
- **Muted**: Light Gray - Backgrounds and subtle elements

### Typography
- Headlines: Bold, uppercase for impact
- Body: Regular weight for readability
- Font system: System fonts for optimal performance

## 🧩 Component Architecture

### Reusability Principles (DRY)
1. **UI Components** (`components/ui/`): Base building blocks used throughout
2. **Layout Components** (`components/layout/`): Shared layout elements
3. **Section Components** (`components/sections/`): Page-specific sections
4. **Type Definitions** (`types/`): Shared TypeScript interfaces
5. **Constants** (`constants/`): Centralized data management

### Component Hierarchy
```
Page (app/page.tsx)
└── Layout Components
    ├── Header
    ├── Main
    │   ├── HeroSection
    │   ├── CategoriesSection
    │   ├── BedCollectionSection
    │   ├── NewArrivalsSection
    │   └── AboutSection
    └── Footer
```

## 🛠️ Technologies Used

- **Framework**: Next.js 15.5.4 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Image Optimization**: Next.js Image component

## 📦 Key Dependencies

- `react` & `react-dom`: ^19.1.0
- `next`: ^15.5.4
- `tailwindcss`: ^4
- `lucide-react`: Latest (icons)
- `class-variance-authority`: Component variants
- `clsx` & `tailwind-merge`: Utility for className merging

## 🚀 Running the Project

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📱 Features

### Home Page Sections
1. **Hero Section**: Large banner with featured product and price tag
2. **Categories**: Interactive grid showcasing product categories (Seating, Tables, Lighting, Accessories)
3. **Bed Collection**: Full-width showcase with product details
4. **New Arrivals**: Product carousel with latest items
5. **About Us**: Company story with statistics
6. **Footer**: Comprehensive footer with links, contact info, and newsletter

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), lg (1024px)
- Optimized images with Next.js Image component
- Touch-friendly interactions

### Performance Optimizations
- Server-side rendering (Next.js 15)
- Image optimization
- Code splitting
- CSS-in-JS with Tailwind

## 🎯 Best Practices Implemented

✅ Component reusability (DRY principle)
✅ Type safety with TypeScript
✅ Consistent naming conventions
✅ Organized folder structure
✅ Responsive design
✅ Accessible UI components
✅ SEO-friendly markup
✅ Performance optimized

