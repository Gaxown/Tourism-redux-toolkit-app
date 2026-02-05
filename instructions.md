# GitHub Copilot Instructions – Nador Tourist Guide

## Project Summary

This repository is a React + TypeScript web app for a tourist guide for **Nador**.
It has:

- **Public (visitor)** pages: Home, Places list, Place details
- **Admin** pages: Login, Dashboard, Places management, Place create/edit form, Place details

The current stage is **UI-first scaffolding**:

- layouts, components, routes, interfaces/types
- no real API calls yet, no real auth yet

Use TODO comments where logic will be implemented later.

---

## Core Rules (Must Follow)

1. **Do not invent backend endpoints** or real API implementations.
2. **Do not add UI libraries** (no MUI, Chakra, Tailwind, AntD, etc.).
3. Keep components **beginner-friendly, explicit, and readable**.
4. Prefer **TypeScript interfaces/types in `/src/types`** and reuse them everywhere.
5. Keep styling **simple and minimal**:
   - CSS Modules per component OR a small `/src/styles` folder.
6. Avoid over-engineering:
   - no complex patterns, no heavy abstractions.
7. Routing uses **React Router**:
   - include `PrivateRoute` skeleton for `/admin/*`
   - no real auth logic, just placeholder checks and TODOs
8. State management is **Redux Toolkit**:
   - only slice/store structure placeholders at first
   - do not implement real async thunks unless explicitly asked
9. Forms use **React Hook Form + Yup**:
   - build form structure + basic validation shape
   - form submission should be a placeholder (`console.log`) with TODO

---

## Code Style & Conventions

- Use **functional components** with hooks.
- Use **named exports** for components and utilities (unless a page prefers default export).
- Keep files small; split components when they grow.
- Keep props typed using interfaces, e.g. `PlaceCardProps`.
- Use simple conditional rendering for loading/empty states.
- No `any` unless absolutely necessary; prefer `unknown` + narrowing.

---

## Folder Structure Guidelines

Follow this structure (or compatible):

- `src/`
  - `app/` (redux store, hooks)
  - `types/` (interfaces/types)
  - `routes/` (route configs, PrivateRoute)
  - `layouts/` (PublicLayout, AdminLayout)
  - `pages/`
    - `public/` (Home, Places, PlaceDetails)
    - `admin/` (Login, Dashboard, Places, PlaceForm, PlaceDetails)
  - `components/`
    - `common/` (Button-ish simple components, Loader, EmptyState, Modal)
    - `public/` (PlaceCard, GalleryCarousel, etc.)
    - `admin/` (Sidebar, Topbar, StatCard, DataTable, etc.)
  - `styles/` (optional global styles)
  - `mocks/` (mock data only)

---

## Required UI Features (UI Only)

### Public

- Header navigation
- Footer with newsletter form
- Home page sections (hero/intro, categories, newsletter)
- Places list: search bar, category filter chips, pagination UI, grid of cards
- Place details: gallery carousel UI, meta blocks (hours/pricing/address/transport)

### Admin

- Admin layout: sidebar + topbar
- Login page UI
- Dashboard: stat cards, simple chart placeholders (no chart libs unless asked)
- Places management: table/list UI with actions
- Place form: create/edit UI with required/optional fields

---

## Data Model Expectations

Use these entity names and shapes consistently:

- `Place`, `Category`, `GalleryImage`, `OpeningHours`, `Pricing`, `Address`, `TransportOption`
- `NewsletterSubscriber`, `AdminUser`

Place has:

- required: name, category, description, at least one photo
- optional: opening hours, pricing, address, transport

---

## Placeholder Patterns (Preferred)

When something is not implemented yet:

- Use clear TODO comments:
  - `// TODO: fetch places from API`
  - `// TODO: connect Redux slice`
  - `// TODO: implement JWT auth check`
- Use safe mock data for rendering:
  - place arrays in `/src/mocks`
- Use simple fake auth checks:
  - `const isAuthed = Boolean(localStorage.getItem("token")); // TODO: real auth`

---

## What NOT To Generate Unless Requested

- Full backend server code
- Full JSON Server setup scripts
- Real auth flows with security assumptions
- Complex Redux async logic
- Third-party UI libraries
- Advanced CSS frameworks

---

## When Adding New Components

- Create the component file + CSS module (if used)
- Add it to the nearest relevant folder (`common`, `public`, `admin`)
- Ensure it compiles and renders with mock data
- Keep it reusable and typed

---

## Output Expectations

When generating code:

- Include file paths in comments, e.g.
  - `// src/components/public/PlaceCard.tsx`
- Ensure imports are correct for CRA TypeScript.
- Do not leave broken references.

---

## Default Response Behavior

If unsure about a detail:

- Choose the simplest option
- Add a TODO comment and move on
- Do not ask the user to decide unless necessary
