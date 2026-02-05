You are a senior front-end architect.

Context:
I already initialized the project with Create React App. I want ONLY the starting point: TypeScript interfaces/types, React components, pages, layouts, routes, and basic UI structure (JSX + minimal CSS modules or simple CSS).
IMPORTANT: Do NOT implement business logic (no real API calls, no Redux logic, no auth logic). Put TODO comments where logic will go. Use mock data only where needed to render layouts.

App to scaffold:
A web tourist guide for Nador with:
Visitor space:

- Home page: intro to Nador, quick access to categories, newsletter signup form
- Places list: cards (image, name, category, short excerpt), category filters, search bar, pagination UI
- Place details: photo gallery with navigation UI, full description, category, opening hours by day, pricing, full address, transport & accessibility
- Newsletter signup also in footer

Admin space:

- Secure login page (UI only)
- Admin dashboard: total places, breakdown by category, active vs inactive, newsletter subscriber count, quick actions
- Places management: list of places with sort/filter UI, actions: view, edit, activate/deactivate, delete
- Place form: create/edit place (fields: required name, category, description, at least one photo; optional hours, prices, address, transport)

Tech constraints:

- React + TypeScript
- React Router with protected routes (UI skeleton only)
- Redux Toolkit (structure/slices placeholders only, no real logic)
- React Hook Form + Yup (forms wired minimally for layout, but no submission logic beyond console.log)
- Toast placeholders (no real notifications)
- Axios placeholders (no calls)
- JWT in localStorage (ONLY comments)
- Backend: json-server (ONLY comments)
- Auth API: DummyJSON (ONLY comments)
- Newsletter automation via n8n + Google Sheets (ONLY comments)

What I want you to output:

1. A suggested folder structure for /src
2. TypeScript types/interfaces:
   - Place, Category, PlaceStatus, OpeningHours (by day), Pricing, Address, TransportOption, GalleryImage, NewsletterSubscriber, AdminUser, Event (for newsletter), API response shapes (generic)
3. React Router routes map (visitor + admin), including PrivateRoute component skeleton
4. Layout components:
   - PublicLayout (header/nav + footer w/newsletter)
   - AdminLayout (sidebar/topbar)
5. Page skeletons:
   - HomePage, PlacesPage, PlaceDetailsPage
   - AdminLoginPage, AdminDashboardPage, AdminPlacesPage, AdminPlaceFormPage, AdminPlaceDetailsPage
6. Reusable components (UI only):
   - Header, Footer, CategoryChips, SearchBar, PlaceCard, PlaceGrid, Pagination, Loader, EmptyState
   - GalleryCarousel, PlaceMeta, OpeningHoursTable, PricingBlock, AddressBlock, TransportList
   - AdminSidebar, AdminTopbar, StatCard, DataTable (simple), StatusBadge, ConfirmModal (UI only)
   - NewsletterForm (used in home + footer)
7. Minimal styling approach:
   - either CSS modules per component OR a single /styles folder with basic classes
   - make it responsive (basic flex/grid) but keep it simple

Rules:

- Keep code readable and beginner-friendly.
- No heavy UI libraries (no MUI/Chakra/Tailwind). Plain CSS is fine.
- Add TODO comments for all missing logic (fetching, reducers, auth checks, submit handlers, etc.).
- Use consistent naming and exports.
- Provide code in sections with file paths as headings, e.g.:
  // src/types/place.ts
  ...code...
- Ensure everything compiles when pasted into a CRA TypeScript project.

Start by printing the folder structure, then the types, then routing, then components/pages.
