# Nexus Blog Frontend Redesign — Design & Implementation Plan

## Current State Audit

**Stack:** React 19 + Vite + TypeScript + Tailwind CSS v4 + Lucide React + Astro SSR

**Routes:**
- `/` Home — Hero + latest post + recent stories
- `/posts` Posts — All posts with search + pagination
- `/posts/:slug` PostDetail — Post content + comments + TOC + like
- `/user/:username` UserPosts — User's published stories
- `/login` Login — Auth form
- `/register` Register — Auth form
- `/profile` Profile — User settings (protected)
- `/admin` AdminDashboard — Posts/Users/Comments management (protected)
- `/admin/new` PostEditor — Create post (protected)
- `/admin/edit/:slug` PostEditor — Edit post (protected)

**Current Issues:**
1. Hardcoded dark theme only — no light mode, no theme toggle
2. API URL pointed to localhost:8001 (fixed)
3. Basic header navigation, no breadcrumbs
4. Inconsistent card usage (some pages over-carded, others bare)
5. No loading skeletons on some pages
6. Client-side search fetches all posts (fixed in previous task)
7. No focus-visible styles
8. No mobile-optimized tables
9. Forms lack visual polish
10. No theme-aware scrollbars
11. Admin tables are narrow on desktop

---

## Design System

### Colors (Tailwind v4 @theme)
- **Background:** slate-50 (light) / slate-950 (dark)
- **Surface:** white (light) / slate-900 (dark)
- **Card:** white/slate-100 (light) / slate-800 (dark)
- **Card border:** slate-200 (light) / slate-700 (dark)
- **Primary:** blue-600 (light) / blue-500 (dark)
- **Primary hover:** blue-700 (light) / blue-400 (dark)
- **Accent:** violet-500 / violet-400
- **Text primary:** slate-900 (light) / slate-100 (dark)
- **Text secondary:** slate-600 (light) / slate-400 (dark)
- **Text muted:** slate-400 (light) / slate-500 (dark)
- **Success:** green-600 / green-400
- **Warning:** amber-500 / amber-400
- **Error:** rose-500 / rose-400
- **Radius:** 12px (cards), 8px (inputs), 6px (buttons)
- **Shadow:** subtle, theme-aware

### Typography
- Headings: Inter, tight tracking, high contrast
- Body: Inter, 16px, comfortable line-height
- Mono: JetBrains Mono for code/slugs

### Layout Principles
- Max-width 800px for reading (posts)
- Max-width 1200px for dashboards
- Multi-column on desktop, stacked on mobile
- Generous whitespace, not cramped

---

## Implementation Phases

### Phase 1: Design System + Theme Provider
- Create `src/lib/theme.ts` with theme context
- Create `src/components/ThemeToggle.tsx`
- Update `index.css` with CSS variables / @theme tokens
- Update `main.tsx` to wrap with ThemeProvider

### Phase 2: Header + Navigation
- Redesign header with theme toggle, user profile, better active states
- Add breadcrumbs
- Improve mobile menu

### Phase 3: Reusable Components
- Button (primary, secondary, ghost, danger, sizes)
- Input, Textarea, Select, Checkbox, Label
- Card, Badge, Avatar, Separator
- Table redesign
- Modal/Dialog
- Toast notifications
- Skeleton components

### Phase 4: Page Redesigns
- Home — Hero section, featured post, recent grid
- Posts — Search bar, search results, empty state
- PostDetail — Reading layout, TOC, like, share, comments
- UserPosts — Profile header + post grid
- Login/Register — Centered auth cards
- Profile — Settings form, clean layout
- AdminDashboard — Data-dense tables, tabs, actions
- PostEditor — Split editor/preview, clean form

### Phase 5: Animations + Polish
- Page transitions
- Theme transition
- Hover states
- Loading skeletons everywhere
- prefers-reduced-motion

### Phase 6: Build + Verification
- Production build
- Check all routes
- Verify both themes
- Responsive testing

---

## Files to Modify

### New files:
- `src/lib/theme.ts`
- `src/components/ThemeToggle.tsx`
- `src/components/ui/Button.tsx`
- `src/components/ui/Input.tsx`
- `src/components/ui/Card.tsx`
- `src/components/ui/Badge.tsx`
- `src/components/ui/Avatar.tsx`
- `src/components/ui/Separator.tsx`
- `src/components/ui/Table.tsx`
- `src/components/ui/Modal.tsx`
- `src/components/ui/Toast.tsx`
- `src/components/Breadcrumbs.tsx`

### Modified files:
- `index.css` — Design system tokens
- `src/main.tsx` — ThemeProvider wrapper
- `src/components/Header.tsx` — Redesigned
- `src/components/ReadingProgress.tsx` — Theme-aware
- `src/components/Skeleton.tsx` — Theme-aware variants
- `src/components/Comments.tsx` — Modernized
- `src/pages/Home.tsx` — Redesigned hero + grid
- `src/pages/Posts.tsx` — Search, empty state, better cards
- `src/pages/PostDetail.tsx` — Reading layout, TOC, like/share
- `src/pages/Login.tsx` — Centered card
- `src/pages/Register.tsx` — Centered card
- `src/pages/Profile.tsx` — Clean settings
- `src/pages/AdminDashboard.tsx` — Data tables
- `src/pages/PostEditor.tsx` — Split editor
- `src/pages/UserPosts.tsx` — Profile grid
- `src/App.tsx` — Route transitions
- `src/layouts/Layout.tsx` — Better structure

Let me begin implementation.
