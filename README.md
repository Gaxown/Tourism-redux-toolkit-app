# Project Context – Nador Tourist Guide Web App

## Overview

This project is a **web-based tourist guide for the city of Nador**.  
Its goal is to help visitors discover places, attractions, and useful information, while providing administrators with a private interface to manage content.

The project is currently focused on **front-end structure and UI layouts**.  
Business logic, API integrations, and full authentication flows will be implemented later.

---

## Tech Stack

- React
- TypeScript
- Create React App
- React Router
- Redux Toolkit (structure only at first)
- React Hook Form + Yup (form structure only)
- Axios (placeholder, no real calls yet)
- json-server (future backend mock)
- DummyJSON (future auth API)
- JWT stored in localStorage (future)
- n8n + Google Sheets (future newsletter automation)

> At this stage, most logic is intentionally replaced with TODO comments.

---

## Application Structure

The app is split into **two main areas**:

### 1. Visitor (Public) Area

Accessible to all users.

#### Pages
- **Home**
  - Intro to Nador
  - Category shortcuts
  - Newsletter signup
- **Places List**
  - Cards view (image, name, category, excerpt)
  - Search bar
  - Category filters
  - Pagination UI
- **Place Details**
  - Image gallery
  - Full description
  - Category
  - Opening hours (by day)
  - Pricing
  - Address
  - Transport & accessibility info

Newsletter signup appears both on the Home page and in the Footer.

---

### 2. Admin Area

Accessible only to authenticated admins (UI only for now).

#### Pages
- **Admin Login**
  - Email + password form (no real auth yet)
- **Admin Dashboard**
  - Total places
  - Places by category
  - Active vs inactive places
  - Newsletter subscriber count
  - Quick action buttons
- **Places Management**
  - Table/list of places
  - Filter & sort UI
  - Actions: view, edit, activate/deactivate, delete
- **Place Form**
  - Create / edit place
  - Required fields:
    - Name
    - Category
    - Description
    - At least one photo
  - Optional fields:
    - Opening hours
    - Pricing
    - Address
    - Transport options

---

## Data Model (High-Level)

### Core Entities
- **Place**
  - id
  - name
  - category
  - description
  - status (active / inactive)
  - gallery (images)
  - openingHours (by day)
  - pricing
  - address
  - transport options
- **Category**
  - id
  - name
  - slug
- **NewsletterSubscriber**
  - id
  - email
  - createdAt
- **AdminUser**
  - id
  - email
  - role

---

## Architectural Principles

- UI-first development
- Clear separation between:
  - pages
  - layouts
  - reusable components
  - types/interfaces
- Minimal styling (CSS or CSS Modules)
- No UI libraries (no MUI, Chakra, Tailwind)
- Components should be:
  - readable
  - reusable
  - easy to extend later
- All async logic, API calls, reducers, and auth checks are deferred

---

## Routing Strategy

- Public routes under `/`
- Admin routes under `/admin`
- `PrivateRoute` component exists as a skeleton
- Authentication logic will be added later

---

## Current Development Phase

✅ Project initialized with Create React App  
✅ UI layouts & component skeletons  
⏳ Logic implementation (later)  
⏳ Backend & API integration (later)  

---

## Notes for AI Assistants (Copilot / ChatGPT)

- Prefer **TypeScript interfaces** over inline types
- Do not assume APIs are implemented
- Leave TODO comments for:
  - data fetching
  - authentication
  - state management
  - form submission
- Avoid over-engineering
- Keep components beginner-friendly and explicit

---

## Goal

The final goal is a **clean, maintainable, and scalable tourist guide** that can evolve from a static UI into a fully functional production app.

