# Graph Report - vehiivexusedcars  (2026-12-29)

## Corpus Check
- 292 files · ~840,604 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .csv 4, (none) 2, .example 1)

## Summary
- 1651 nodes · 4889 edges · 78 communities (70 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 32 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `04df79e3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [token]/page.tsx
- requireAdmin
- locations-finder.tsx
- crawl.mjs
- listingMetadata
- money
- cn
- configurator.tsx
- ModelsListing
- (site)/page.tsx
- tracking.ts
- import-shop.mjs
- dependencies
- site-header.tsx
- components.json
- devDependencies
- catalog-types.ts
- seed.ts
- faq-list.tsx
- listings.ts
- compilerOptions
- 08 · Project Tracker
- V1 — Public site + dashboard (deadline Thu 2026-12-17)
- 20261215162211_init/migration.sql
- actions/orders.ts
- validators.ts
- 02 · Site Map & Content Inventory
- 10 · Orders & Checkout Spec (manual payment)
- overrides
- brand.ts
- [category]/page.tsx
- (site)/[slug]/page.tsx
- react
- 01 · Project Overview
- product/[slug]/page.tsx
- InventoryListing
- listing-pages.tsx
- CLAUDE.md — golfcarts.com rebuild (voltacrest)
- 05 · Design System & Parity Protocol
- Crawl report
- 03 · Architecture
- 07 · Dashboard Spec (V1)
- 04 · Tech Stack
- cart-drawer.tsx
- [number]/page.tsx
- scripts
- forms.ts
- eslint.config.mjs
- 06 · Data Model (V1)
- sheet.tsx
- README.md
- AGENTS.md
- Shop import
- configuration.ts
- cart.ts
- listing-pages.tsx
- geo.ts
- compare-bikes/page.tsx
- { GET, POST }
- next.config.ts
- server.js
- submission-form.tsx
- blog-index.tsx
- 09 · Security, SEO & Deployment
- city-view.tsx
- track/page.tsx
- 20261229090000_payment_kinds/migration.sql
- (site)/layout.tsx
- admin-sidebar.tsx
- journey-map.tsx
- configurator.tsx
- rebrand.mjs
- admin-sidebar.tsx
- 11 · Delivery tracking

## God Nodes (most connected - your core abstractions)
1. `next` - 114 edges
2. `requireAdmin()` - 86 edges
3. `cn()` - 84 edges
4. `react` - 79 edges
5. `listingMetadata()` - 48 edges
6. `lucide-react` - 48 edges
7. `Button()` - 47 edges
8. `PageHeader()` - 41 edges
9. `db` - 36 edges
10. `money()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `Day 2 · Wednesday` --references--> `requireAdmin()`  [INFERRED]
  docs/08-project-tracker.md → src/server/admin.ts
- `V1·8 log (release engineer, 2026-12-15/16)` --references--> `submitConfiguration()`  [INFERRED]
  docs/08-project-tracker.md → src/server/actions/configuration.ts
- `Decisions` --references--> `submitConfiguration()`  [INFERRED]
  docs/08-project-tracker.md → src/server/actions/configuration.ts
- `Security checklist (V1 gate)` --references--> `requireAdmin()`  [INFERRED]
  docs/09-security-and-deploy.md → src/server/admin.ts
- `10 · Orders & Checkout Spec (manual payment)` --references--> `liveAvailability()`  [INFERRED]
  docs/10-orders-checkout-spec.md → src/server/actions/orders.ts

## Import Cycles
- None detected.

## Communities (78 total, 8 thin omitted)

### Community 0 - "[token]/page.tsx"
Cohesion: 0.26
Nodes (11): dateFmt, metadata, OrderPage(), OrderView(), CopyButton(), ProofForm(), detailRows(), sniff() (+3 more)

### Community 1 - "requireAdmin"
Cohesion: 0.05
Nodes (105): zod, cell(), GET(), NewLocationPage(), fmt, GET(), NewProductPage(), GET() (+97 more)

### Community 2 - "locations-finder.tsx"
Cohesion: 0.20
Nodes (10): generateMetadata(), LocationsPage(), titleCase(), FinderStore, km(), LocationsFinder(), LocationsMap, LocationsMap() (+2 more)

### Community 3 - "crawl.mjs"
Cohesion: 0.12
Nodes (42): args, bestImgSrc(), bgUrl(), bigOf(), browserPass(), CACHE, chain, clean() (+34 more)

### Community 4 - "listingMetadata"
Cohesion: 0.09
Nodes (29): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+21 more)

### Community 5 - "money"
Cohesion: 0.15
Nodes (25): CarsForSale(), Group(), metadata, MILES, one(), PRICES, Query, Results() (+17 more)

### Community 6 - "cn"
Cohesion: 0.06
Nodes (119): class-variance-authority, radix-ui, fmt, LeadsPage(), STATUSES, TYPES, LocationsPage(), EditLocationPage() (+111 more)

### Community 7 - "configurator.tsx"
Cohesion: 0.20
Nodes (16): AddToCart(), addWithAnimation(), productPhoto(), unavailable(), useLiveAvailability(), QuoteLanding(), Configurator(), OptionField() (+8 more)

### Community 8 - "ModelsListing"
Cohesion: 0.24
Nodes (7): generateMetadata(), Page(), ModelsListing(), ModelsCompare(), Breadcrumb(), PageTitle(), ModelCard

### Community 9 - "(site)/page.tsx"
Cohesion: 0.11
Nodes (22): BODY_TABS, CarSection(), HERO_SLIDES, Home(), MakeGrid(), metadata, ModelGrid(), MORE_MAKES (+14 more)

### Community 10 - "tracking.ts"
Cohesion: 0.16
Nodes (17): deg(), distanceKm(), EXCEPTIONS, FINAL, greatCircle(), INTERNATIONAL_ONLY, measure(), MOVING (+9 more)

### Community 11 - "import-shop.mjs"
Cohesion: 0.08
Nodes (21): RFC-4180, sharp@^0.35.6, sharp, ALLOWED, BRANDS, cleanHtml(), counts, files (+13 more)

### Community 12 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, bcryptjs@^3.0.3, chart.js@^4.6.3, class-variance-authority@^0.7.1, clsx@^2.1.1, d3-array@^3.2.5, d3-brush@^3.0.1, d3-hierarchy@^3.1.3 (+33 more)

### Community 13 - "site-header.tsx"
Cohesion: 0.15
Nodes (15): MegaMenu(), MegaPanel, SiteHeader(), SHOP_PICKS, getShowcase(), FOOTER_COLUMNS, LEGAL_NAV, Menu (+7 more)

### Community 14 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 15 - "devDependencies"
Cohesion: 0.07
Nodes (42): devDependencies, cheerio@^1.2.0, playwright-core@^1.66.0, prisma@^7.10.1, sanitize-html@^2.18.2, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/d3-array@^3.2.2 (+34 more)

### Community 16 - "catalog-types.ts"
Cohesion: 0.16
Nodes (18): Decisions, generateStaticParams(), build(), Crawl, CrawlOption, fromCrawl(), fromRow(), getProducts() (+10 more)

### Community 17 - "seed.ts"
Cohesion: 0.11
Nodes (20): @prisma/adapter-neon@^7.10.1, @prisma/adapter-pg@^7.10.1, ACCESSORY, CART_SERIES, db, home, INVENTORY, Json (+12 more)

### Community 18 - "faq-list.tsx"
Cohesion: 0.47
Nodes (4): FaqList(), FaqAccordion(), Props, Faq

### Community 19 - "listings.ts"
Cohesion: 0.25
Nodes (19): AccessoryItem, getAccessoryPage(), getCardsPage(), getColumnsPage(), getModelsPage(), getPage(), HEADINGS, load() (+11 more)

### Community 20 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 21 - "08 · Project Tracker"
Cohesion: 0.07
Nodes (28): 08 · Project Tracker, 2026-12-16: cart, orders and manual payment (project owner decision), 2026-12-16: header, menus and footer redesign (requested by the project owner), 2026-12-16: reading layout and location phones (requested by the project owner), 2026-12-16: rebrand to Volta Crest (client decision), 2026-12-16: WordPress-style admin (requested by the project owner), 2026-12-28: rebrand to VehiiveX Used Cars (requested by the project owner), About, mission, vision and company photos (2026-12-29) (+20 more)

### Community 22 - "V1 — Public site + dashboard (deadline Thu 2026-12-17)"
Cohesion: 0.11
Nodes (18): PARITY LOOP (append to every front-end prompt), prompt.md — Kickoff prompts, V1·0 — Database & tokens (≈45 min), V1·1 — Content crawl (≈90 min), V1·2 — Layout shell (≈60 min), V1·3 — Home page (≈90 min), V1·4 — Catalog pages (≈2 h), V1·5 — Locations & blog & content pages (≈2 h) (+10 more)

### Community 23 - "20261215162211_init/migration.sql"
Cohesion: 0.10
Nodes (31): "AdminUser", AdminUser_email_key, "Category", Category_slug_key, "Location", Location_slug_key, Location_state_idx, "Page" (+23 more)

### Community 24 - "actions/orders.ts"
Cohesion: 0.17
Nodes (19): CheckoutPage(), metadata, CheckoutForm(), COUNTRY_CODES, countryName(), names, Availability, DEPOSIT_PERCENT (+11 more)

### Community 25 - "validators.ts"
Cohesion: 0.06
Nodes (25): checkbox, ConfigurationInput, configurationSchema, coordsSchema, email, honeypot, hoursLines, href (+17 more)

### Community 26 - "02 · Site Map & Content Inventory"
Cohesion: 0.13
Nodes (14): 02 · Site Map & Content Inventory, Accessories, Blog, Cart products (/product/<slug>/), Commerce pages (V1 = stub, V2 = real), Contact facts (read from live pages), Content capture method, Content pages (+6 more)

### Community 27 - "10 · Orders & Checkout Spec (manual payment)"
Cohesion: 0.10
Nodes (19): 10 · Orders & Checkout Spec (manual payment), Acceptance, Before taking real money, Build order, Customer flow, Dashboard additions, Data model (additions), Emails (+11 more)

### Community 28 - "overrides"
Cohesion: 0.67
Nodes (3): overrides, effect, zod

### Community 29 - "brand.ts"
Cohesion: 0.16
Nodes (9): archivo, barlow, inter, metadata, openSans, roboto, viewport, SITE_EMAIL (+1 more)

### Community 30 - "[category]/page.tsx"
Cohesion: 0.13
Nodes (20): lucide-react, ALL, CategoryPage(), generateMetadata(), lookup(), one(), Query, Results() (+12 more)

### Community 31 - "(site)/[slug]/page.tsx"
Cohesion: 0.14
Nodes (20): GUIDES, metadata, Research(), metadata, SellMyCar(), STEPS, BANNERS, FlatSlugPage() (+12 more)

### Community 32 - "react"
Cohesion: 0.05
Nodes (83): chart.js, d3-array, d3-scale, d3-shape, react, Overview(), ActivityTable(), cell() (+75 more)

### Community 33 - "01 · Project Overview"
Cohesion: 0.20
Nodes (9): 01 · Project Overview, Deadline, Out of scope for V1, Parity requirement, Scope split, Source facts (from the live-site audit, 2026-12-15), Success criteria (V1), What (+1 more)

### Community 34 - "product/[slug]/page.tsx"
Cohesion: 0.15
Nodes (20): generateMetadata(), jsonLd(), ProductPage(), stripHtml(), videoId(), Props, VideoLoader(), ProductGallery() (+12 more)

### Community 35 - "InventoryListing"
Cohesion: 0.27
Nodes (7): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), InventoryListing()

### Community 36 - "listing-pages.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), Page(), generateMetadata(), Page(), CardGrid(), CompareBuilder(), CompareColumn(), TabsListing() (+13 more)

### Community 37 - "CLAUDE.md — golfcarts.com rebuild (voltacrest)"
Cohesion: 0.22
Nodes (8): CLAUDE.md — golfcarts.com rebuild (voltacrest), Commands, Conventions, Definition of done (per task), Non-negotiables, Read first, Stack, Working rules for Claude

### Community 38 - "05 · Design System & Parity Protocol"
Cohesion: 0.22
Nodes (8): 05 · Design System & Parity Protocol, Accessibility baseline, Build rule, Colour (measured), Components, Layout, Parity protocol (mandatory for every UI task), Typography (measured)

### Community 39 - "Crawl report"
Cohesion: 0.25
Nodes (7): Counts, Crawl report, Data gaps, Failures (8), Images, Notes, Warnings (0)

### Community 40 - "03 · Architecture"
Cohesion: 0.29
Nodes (6): 03 · Architecture, Folder layout, Key decisions, Non-goals, Request flows, Shape

### Community 41 - "07 · Dashboard Spec (V1)"
Cohesion: 0.25
Nodes (7): 07 · Dashboard Spec (V1), Acceptance, Lead status flow, Rules, Screens, Shipments, V2 additions

### Community 42 - "04 · Tech Stack"
Cohesion: 0.33
Nodes (5): 04 · Tech Stack, Deferred to V2, Environment variables, Installed packages (V1), Why not

### Community 43 - "cart-drawer.tsx"
Cohesion: 0.23
Nodes (13): CartPage(), metadata, CartDrawer(), CartLines(), CartLink(), CartView(), CartIcon(), cartCount() (+5 more)

### Community 44 - "[number]/page.tsx"
Cohesion: 0.19
Nodes (15): clock(), day, metadata, Missing(), Result(), TrackResultPage(), when, AutoRefresh() (+7 more)

### Community 45 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, seed, start

### Community 46 - "forms.ts"
Cohesion: 0.18
Nodes (14): appointmentSchema, contactSchema, financeSchema, quoteSchema, registrationSchema, Base, LABEL, run() (+6 more)

### Community 47 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.1, eslint, eslint-config-next

### Community 48 - "06 · Data Model (V1)"
Cohesion: 0.50
Nodes (3): 06 · Data Model (V1), Notes, Product configurator (`Product.options` JSON)

### Community 49 - "sheet.tsx"
Cohesion: 0.33
Nodes (14): MobileNav(), LeadDrawer(), MobileDrawer(), Wordmark(), Sheet(), SheetClose(), SheetContent(), SheetDescription() (+6 more)

### Community 50 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 53 - "configuration.ts"
Cohesion: 0.24
Nodes (13): findStoreByCoords(), findStoreByZip(), pick(), StoreResult, SubmitResult, notify(), limited(), getStores() (+5 more)

### Community 55 - "cart.ts"
Cohesion: 0.31
Nodes (11): addLine(), CartLine, clearCart(), emit(), EMPTY, listeners, read(), removeLine() (+3 more)

### Community 56 - "listing-pages.tsx"
Cohesion: 0.19
Nodes (10): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+2 more)

### Community 57 - "geo.ts"
Cohesion: 0.20
Nodes (8): LatLng, Stop, StopRole, AGENT, pause(), Point, road(), RouteInput

### Community 58 - "compare-bikes/page.tsx"
Cohesion: 0.31
Nodes (8): GROUPS, metadata, Page(), BikeCompare(), CompareBike, BIKE_SPECS, bikeSpecs(), text()

### Community 61 - "next.config.ts"
Cohesion: 0.33
Nodes (4): csp, nextConfig, securityHeaders, REDIRECTS

### Community 62 - "server.js"
Cohesion: 0.33
Nodes (4): app, handle, http, next

### Community 64 - "submission-form.tsx"
Cohesion: 0.24
Nodes (9): ACTIONS, FORM_BY_SLUG, SubmissionForm(), Field, FormKey, FORMS, person, zip (+1 more)

### Community 65 - "blog-index.tsx"
Cohesion: 0.20
Nodes (13): BlogPage(), metadata, BlogPageN(), generateStaticParams(), generateStaticParams(), LISTINGS, sitemap(), BlogIndex() (+5 more)

### Community 66 - "09 · Security, SEO & Deployment"
Cohesion: 0.25
Nodes (7): 09 · Security, SEO & Deployment, Backups & recovery, Deployment, Monitoring (minimal), Performance budget, Security checklist (V1 gate), SEO preservation

### Community 67 - "city-view.tsx"
Cohesion: 0.11
Nodes (23): next, generateMetadata(), generateStaticParams(), LocationPage(), resolve(), cityJsonLd(), CityView(), DAYS (+15 more)

### Community 68 - "track/page.tsx"
Cohesion: 0.52
Nodes (5): Lookup(), metadata, TrackPage(), TrackForm(), parseNumber()

### Community 70 - "(site)/layout.tsx"
Cohesion: 0.18
Nodes (14): Announcement(), SiteLayout(), AnnouncementBar(), subscribe(), TypedTitle(), direction(), FROM, ScrollReveal() (+6 more)

### Community 71 - "admin-sidebar.tsx"
Cohesion: 0.09
Nodes (38): next-auth@^5.0.0-beta.32, next-auth, FEATURES, LoginPage(), metadata, SkipIfSignedIn(), metadata, PanelLayout() (+30 more)

### Community 72 - "journey-map.tsx"
Cohesion: 0.20
Nodes (10): leaflet@^1.9.4, leaflet, GLYPH, JourneyMap(), Layer, LAYERS, Props, legMode() (+2 more)

### Community 74 - "configurator.tsx"
Cohesion: 0.26
Nodes (12): Intent, Props, getProduct(), Img, isShown(), OptionGroup, optionsTotal(), PriceInfo (+4 more)

### Community 75 - "rebrand.mjs"
Cohesion: 0.12
Nodes (13): @neondatabase/serverless@^1.2.2, @neondatabase/serverless, dirs, pool, noPhones(), NUM, PHONE, PHONE_RULES (+5 more)

### Community 76 - "admin-sidebar.tsx"
Cohesion: 0.29
Nodes (9): Badges, Brand(), GROUPS, Item, listeners, NavList(), Sidebar(), subscribe() (+1 more)

### Community 77 - "11 · Delivery tracking"
Cohesion: 0.29
Nodes (6): 11 · Delivery tracking, Not included, Outside services (no keys), Pages, Principles, Rules

## Knowledge Gaps
- **2 isolated node(s):** `RFC-4180`, `{ GET, POST }`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 492 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `city-view.tsx` to `[token]/page.tsx`, `requireAdmin`, `locations-finder.tsx`, `money`, `cn`, `ModelsListing`, `(site)/page.tsx`, `dependencies`, `site-header.tsx`, `devDependencies`, `catalog-types.ts`, `listings.ts`, `actions/orders.ts`, `brand.ts`, `[category]/page.tsx`, `(site)/[slug]/page.tsx`, `react`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `cart-drawer.tsx`, `[number]/page.tsx`, `sheet.tsx`, `cart.ts`, `compare-bikes/page.tsx`, `server.js`, `blog-index.tsx`, `track/page.tsx`, `(site)/layout.tsx`, `admin-sidebar.tsx`, `configurator.tsx`, `admin-sidebar.tsx`?**
  _High betweenness centrality (0.221) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `requireAdmin()` (e.g. with `Day 2 · Wednesday` and `Security checklist (V1 gate)`) actually correct?**
  _`requireAdmin()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `{ GET, POST }` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `requireAdmin` be split into smaller, more focused modules?**
  _Cohesion score 0.05126646403242148 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `[token]/page.tsx`, `requireAdmin`, `locations-finder.tsx`, `money`, `cn`, `configurator.tsx`, `ModelsListing`, `(site)/page.tsx`, `dependencies`, `site-header.tsx`, `devDependencies`, `actions/orders.ts`, `[category]/page.tsx`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `cart-drawer.tsx`, `[number]/page.tsx`, `sheet.tsx`, `cart.ts`, `compare-bikes/page.tsx`, `submission-form.tsx`, `track/page.tsx`, `(site)/layout.tsx`, `admin-sidebar.tsx`, `journey-map.tsx`, `configurator.tsx`, `admin-sidebar.tsx`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `crawl.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.12173913043478261 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `[category]/page.tsx` to `[token]/page.tsx`, `locations-finder.tsx`, `money`, `cn`, `configurator.tsx`, `(site)/page.tsx`, `dependencies`, `site-header.tsx`, `devDependencies`, `faq-list.tsx`, `brand.ts`, `react`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `[number]/page.tsx`, `sheet.tsx`, `blog-index.tsx`, `(site)/layout.tsx`, `admin-sidebar.tsx`, `configurator.tsx`, `admin-sidebar.tsx`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._