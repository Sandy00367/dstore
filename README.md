# 🛍️ SDStore - Premium Ecommerce Platform

A modern, feature-rich ecommerce store built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Phase 1: Foundation & UI System ✅ COMPLETE

### ✨ Features Implemented

- **Design System**
  - Complete color palette (Primary, Secondary, Neutral, Semantic)
  - Typography system with Inter font
  - Spacing and layout system
  - Responsive breakpoints
  - Dark mode support

- **UI Components**
  - ✅ Button (5 variants, 3 sizes, loading states)
  - ✅ Input (with labels, errors, icons)
  - ✅ Card (with header, content, footer)
  - ✅ Modal (responsive, accessible)
  - ✅ Alert (4 variants: info, success, warning, error)
  - ✅ Loader (3 variants: spinner, dots, pulse)
  - ✅ Dropdown
  - ✅ Empty State

- **Global Systems**
  - Theme Provider (Light/Dark/System)
  - API Client layer
  - Error handling utilities
  - TypeScript types structure
  - Environment configuration

## 📁 Project Structure

```
sdstore/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with theme provider
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles & design tokens
├── components/
│   └── ui/                # Reusable UI components
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Card.tsx
│       ├── Modal.tsx
│       ├── Alert.tsx
│       ├── Loader.tsx
│       ├── Dropdown.tsx
│       └── EmptyState.tsx
├── context/               # React contexts
│   └── ThemeContext.tsx   # Theme management
├── lib/
│   ├── api/              # API client & error handling
│   ├── constants/        # Design system constants
│   └── utils.ts          # Utility functions
└── types/                # TypeScript type definitions
    └── index.ts
```

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Font:** Inter (Google Fonts)
- **Icons:** SVG (inline)

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   - Copy `.env.local` and add your configuration

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - Navigate to [http://localhost:3000](http://localhost:3000)

## 📋 Next Steps - Phase 2: Public Store Experience

- [ ] Homepage sections (Hero, Featured Products, Categories)
- [ ] Product listing pages
- [ ] Product detail page
- [ ] Search functionality
- [ ] Collections and categories
- [ ] Product filtering and sorting

## 🎨 Design System Quick Reference

### Colors
- **Primary:** Sky blue (`#0284c7`)
- **Secondary:** Purple (`#9333ea`)
- **Neutral:** Gray scale

### Button Variants
```tsx
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>
```

### Component Usage
```tsx
import { Button, Card, Input, Alert } from '@/components/ui';

<Card variant="elevated">
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content here</CardContent>
</Card>
```

## 📝 License

MIT License - feel free to use this project for your own ecommerce store!

## 👨‍💻 Author

Built with ❤️ for SDStore
