# Graph Report - vehiivexusedcars  (2026-12-30)

## Corpus Check
- 298 files · ~866,370 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .csv 6, (none) 2, .example 1)

## Summary
- 1689 nodes · 5022 edges · 81 communities (69 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3e06a459`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- (site)/layout.tsx
- requireAdmin
- cn
- crawl.mjs
- listingMetadata
- configurator.tsx
- cn
- next
- post-view.tsx
- (site)/page.tsx
- tracking.ts
- import-shop.mjs
- dependencies
- Pill
- components.json
- devDependencies
- configuration.ts
- seed.ts
- faq-list.tsx
- listings.ts
- compilerOptions
- 08 · Project Tracker
- V1 — Public site + dashboard (deadline Thu 2026-12-17)
- 20261215162211_init/migration.sql
- db.ts
- validators.ts
- 02 · Site Map & Content Inventory
- 10 · Orders & Checkout Spec (manual payment)
- overrides
- dialog.tsx
- import-feed.mjs
- CardsListing
- dashboard.tsx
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
- src/auth.ts
- scripts
- forms.ts
- eslint.config.mjs
- 06 · Data Model (V1)
- admin-sidebar.tsx
- VehiiveX Used Cars
- AGENTS.md
- Shop import
- compare-bikes/page.tsx
- next.config.mjs
- 09 · Security, SEO & Deployment
- ref_node_fs
- shop.ts
- (site)/[slug]/page.tsx
- { GET, POST }
- checkout/page.tsx
- server.js
- heatmap.tsx
- cart-link.tsx
- d3-hierarchy
- content.ts
- dashboard-math.ts
- 20261229090000_payment_kinds/migration.sql
- react-dom@19.3.1
- react-hook-form@^7.93.0
- react
- activity-table.tsx
- rebrand.mjs
- ref_server_only
- 11 · Delivery tracking
- submission-form.tsx
- prisma
- feeds/README.md

## God Nodes (most connected - your core abstractions)
1. `next` - 114 edges
2. `requireAdmin()` - 86 edges
3. `cn()` - 84 edges
4. `react` - 81 edges
5. `listingMetadata()` - 50 edges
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
- `2026-12-30: affiliate partner cars (UsedCars.com up to 250, Autotrader up to 100)` --references--> `toCar()`  [INFERRED]
  docs/08-project-tracker.md → src/lib/cars.ts
- `Decisions` --references--> `submitConfiguration()`  [INFERRED]
  docs/08-project-tracker.md → src/server/actions/configuration.ts
- `Security checklist (V1 gate)` --references--> `requireAdmin()`  [INFERRED]
  docs/09-security-and-deploy.md → src/server/admin.ts

## Import Cycles
- None detected.

## Communities (81 total, 12 thin omitted)

### Community 0 - "(site)/layout.tsx"
Cohesion: 0.15
Nodes (18): Announcement(), SiteLayout(), AnnouncementBar(), subscribe(), TypedTitle(), direction(), FROM, ScrollReveal() (+10 more)

### Community 1 - "requireAdmin"
Cohesion: 0.06
Nodes (96): zod, GET(), FormState, blockedSchema, cartLineSchema, checkbox, checkoutSchema, confirmOrderSchema (+88 more)

### Community 2 - "cn"
Cohesion: 0.17
Nodes (16): radix-ui, Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), CardDescription(), Switch(), TableCaption() (+8 more)

### Community 3 - "crawl.mjs"
Cohesion: 0.12
Nodes (42): args, bestImgSrc(), bgUrl(), bigOf(), browserPass(), CACHE, chain, clean() (+34 more)

### Community 4 - "listingMetadata"
Cohesion: 0.09
Nodes (29): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+21 more)

### Community 5 - "configurator.tsx"
Cohesion: 0.17
Nodes (24): AddToCart(), addWithAnimation(), productPhoto(), unavailable(), useLiveAvailability(), Configurator(), Intent, OptionField() (+16 more)

### Community 6 - "cn"
Cohesion: 0.06
Nodes (105): class-variance-authority, fmt, LeadsPage(), STATUSES, TYPES, NewLocationPage(), LocationsPage(), EditLocationPage() (+97 more)

### Community 7 - "next"
Cohesion: 0.08
Nodes (25): next, archivo, barlow, inter, metadata, openSans, roboto, viewport (+17 more)

### Community 8 - "post-view.tsx"
Cohesion: 0.18
Nodes (15): BlogPage(), metadata, BlogPageN(), generateStaticParams(), generateStaticParams(), BlogIndex(), blogPageCount(), BlogLinks() (+7 more)

### Community 9 - "(site)/page.tsx"
Cohesion: 0.08
Nodes (46): CarsForSale(), Group(), metadata, MILES, one(), PRICES, Query, Results() (+38 more)

### Community 10 - "tracking.ts"
Cohesion: 0.06
Nodes (53): leaflet@^1.9.4, leaflet, clock(), day, metadata, Missing(), Result(), TrackResultPage() (+45 more)

### Community 11 - "import-shop.mjs"
Cohesion: 0.08
Nodes (19): RFC-4180, ALLOWED, BRANDS, cleanHtml(), counts, files, jobs, notes (+11 more)

### Community 12 - "dependencies"
Cohesion: 0.06
Nodes (34): dependencies, bcryptjs@^3.0.3, chart.js@^4.6.3, class-variance-authority@^0.7.1, clsx@^2.1.1, d3-array@^3.2.5, d3-brush@^3.0.1, d3-scale@^4.0.3 (+26 more)

### Community 13 - "Pill"
Cohesion: 0.25
Nodes (6): FinderStore, km(), LocationsFinder(), LocationsMap, LocationsMap(), MapStore

### Community 14 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 15 - "devDependencies"
Cohesion: 0.07
Nodes (42): devDependencies, cheerio@^1.2.0, playwright-core@^1.66.0, sanitize-html@^2.18.2, sharp@^0.35.6, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/d3-array@^3.2.2 (+34 more)

### Community 16 - "configuration.ts"
Cohesion: 0.16
Nodes (16): credentials, handlers, findStoreByCoords(), findStoreByZip(), pick(), StoreResult, SubmitResult, client() (+8 more)

### Community 17 - "seed.ts"
Cohesion: 0.11
Nodes (20): @prisma/adapter-neon@^7.10.1, @prisma/adapter-pg@^7.10.1, ACCESSORY, CART_SERIES, db, home, INVENTORY, Json (+12 more)

### Community 18 - "faq-list.tsx"
Cohesion: 0.27
Nodes (7): generateMetadata(), Page(), FaqList(), ModelsListing(), FaqAccordion(), Props, Faq

### Community 19 - "listings.ts"
Cohesion: 0.20
Nodes (21): ModelsCompare(), AccessoryItem, getAccessoryPage(), getCardsPage(), getColumnsPage(), getModelsPage(), getPage(), HEADINGS (+13 more)

### Community 20 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 21 - "08 · Project Tracker"
Cohesion: 0.05
Nodes (46): 08 · Project Tracker, 2026-12-16: cart, orders and manual payment (project owner decision), 2026-12-16: header, menus and footer redesign (requested by the project owner), 2026-12-16: reading layout and location phones (requested by the project owner), 2026-12-16: rebrand to Volta Crest (client decision), 2026-12-16: WordPress-style admin (requested by the project owner), 2026-12-28: rebrand to VehiiveX Used Cars (requested by the project owner), 2026-12-30: affiliate partner cars (UsedCars.com up to 250, Autotrader up to 100) (+38 more)

### Community 22 - "V1 — Public site + dashboard (deadline Thu 2026-12-17)"
Cohesion: 0.11
Nodes (18): PARITY LOOP (append to every front-end prompt), prompt.md — Kickoff prompts, V1·0 — Database & tokens (≈45 min), V1·1 — Content crawl (≈90 min), V1·2 — Layout shell (≈60 min), V1·3 — Home page (≈90 min), V1·4 — Catalog pages (≈2 h), V1·5 — Locations & blog & content pages (≈2 h) (+10 more)

### Community 23 - "20261215162211_init/migration.sql"
Cohesion: 0.10
Nodes (31): "AdminUser", AdminUser_email_key, "Category", Category_slug_key, "Location", Location_slug_key, Location_state_idx, "Page" (+23 more)

### Community 24 - "db.ts"
Cohesion: 0.11
Nodes (31): GET(), dateFmt, metadata, OrderPage(), OrderView(), CopyButton(), ProofForm(), SITE_EMAIL (+23 more)

### Community 25 - "validators.ts"
Cohesion: 0.06
Nodes (24): checkbox, ConfigurationInput, configurationSchema, coordsSchema, email, honeypot, hoursLines, href (+16 more)

### Community 26 - "02 · Site Map & Content Inventory"
Cohesion: 0.13
Nodes (14): 02 · Site Map & Content Inventory, Accessories, Blog, Cart products (/product/<slug>/), Commerce pages (V1 = stub, V2 = real), Contact facts (read from live pages), Content capture method, Content pages (+6 more)

### Community 27 - "10 · Orders & Checkout Spec (manual payment)"
Cohesion: 0.10
Nodes (19): 10 · Orders & Checkout Spec (manual payment), Acceptance, Before taking real money, Build order, Customer flow, Dashboard additions, Data model (additions), Emails (+11 more)

### Community 28 - "overrides"
Cohesion: 0.67
Nodes (3): overrides, effect, zod

### Community 29 - "dialog.tsx"
Cohesion: 0.33
Nodes (15): CommandMenu(), COMMANDS, SEARCHES, ConfirmDelete(), RemoveUpdate(), ConfirmDialog(), Dialog(), DialogContent() (+7 more)

### Community 30 - "import-feed.mjs"
Cohesion: 0.29
Nodes (11): escape(), https(), int(), main(), paragraphs(), parseCsv(), PARTNERS, RENAME (+3 more)

### Community 31 - "CardsListing"
Cohesion: 0.21
Nodes (9): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+1 more)

### Community 32 - "dashboard.tsx"
Cohesion: 0.16
Nodes (31): chart.js, BarPanel(), ChartCanvas(), crosshair, INK, SERIES, tooltipStyle, BANDS (+23 more)

### Community 33 - "01 · Project Overview"
Cohesion: 0.20
Nodes (9): 01 · Project Overview, Deadline, Out of scope for V1, Parity requirement, Scope split, Source facts (from the live-site audit, 2026-12-15), Success criteria (V1), What (+1 more)

### Community 34 - "product/[slug]/page.tsx"
Cohesion: 0.12
Nodes (28): generateMetadata(), LocationsPage(), titleCase(), generateMetadata(), generateStaticParams(), jsonLd(), meta(), ProductPage() (+20 more)

### Community 35 - "InventoryListing"
Cohesion: 0.27
Nodes (7): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), InventoryListing()

### Community 36 - "listing-pages.tsx"
Cohesion: 0.12
Nodes (22): generateMetadata(), Page(), generateMetadata(), Page(), CardGrid(), CompareBuilder(), CompareColumn(), TabsListing() (+14 more)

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
Cohesion: 0.19
Nodes (25): CartPage(), CartDrawer(), CartLines(), CartView(), CheckoutForm(), addLine(), cartTotal(), clearCart() (+17 more)

### Community 44 - "src/auth.ts"
Cohesion: 0.32
Nodes (7): next-auth@^5.0.0-beta.32, next-auth, signIn, signOut, loginSchema, login(), logout()

### Community 45 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, seed, start

### Community 46 - "forms.ts"
Cohesion: 0.18
Nodes (16): ACTIONS, FORM_BY_SLUG, appointmentSchema, contactSchema, financeSchema, quoteSchema, registrationSchema, Base (+8 more)

### Community 47 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.1, eslint, eslint-config-next

### Community 48 - "06 · Data Model (V1)"
Cohesion: 0.50
Nodes (3): 06 · Data Model (V1), Notes, Product configurator (`Product.options` JSON)

### Community 49 - "admin-sidebar.tsx"
Cohesion: 0.14
Nodes (30): metadata, PanelLayout(), Skeleton(), auth, Badges, Brand(), GROUPS, Item (+22 more)

### Community 50 - "VehiiveX Used Cars"
Cohesion: 0.50
Nodes (3): Deploy, Run locally, VehiiveX Used Cars

### Community 53 - "compare-bikes/page.tsx"
Cohesion: 0.31
Nodes (8): GROUPS, metadata, Page(), BikeCompare(), CompareBike, BIKE_SPECS, bikeSpecs(), text()

### Community 54 - "next.config.mjs"
Cohesion: 0.25
Nodes (6): csp, feedHosts, nextConfig, partnerHosts, securityHeaders, REDIRECTS

### Community 55 - "09 · Security, SEO & Deployment"
Cohesion: 0.25
Nodes (7): 09 · Security, SEO & Deployment, Backups & recovery, Deployment, Monitoring (minimal), Performance budget, Security checklist (V1 gate), SEO preservation

### Community 56 - "ref_node_fs"
Cohesion: 0.33
Nodes (4): @neondatabase/serverless@^1.2.2, @neondatabase/serverless, dirs, pool

### Community 57 - "shop.ts"
Cohesion: 0.10
Nodes (29): ALL, CategoryPage(), generateMetadata(), lookup(), one(), Query, Results(), SORT (+21 more)

### Community 58 - "(site)/[slug]/page.tsx"
Cohesion: 0.15
Nodes (19): GUIDES, metadata, Research(), metadata, SellMyCar(), STEPS, BANNERS, FlatSlugPage() (+11 more)

### Community 61 - "checkout/page.tsx"
Cohesion: 0.47
Nodes (4): CheckoutPage(), metadata, getCheckoutConfig(), PaymentOption

### Community 62 - "server.js"
Cohesion: 0.33
Nodes (4): app, handle, http, next

### Community 64 - "heatmap.tsx"
Cohesion: 0.13
Nodes (17): d3-shape@^3.2.1, d3-array, d3-scale, d3-shape, clock(), DAYS, Heatmap(), SLOTS (+9 more)

### Community 65 - "cart-link.tsx"
Cohesion: 0.70
Nodes (3): CartLink(), CartIcon(), cartCount()

### Community 67 - "content.ts"
Cohesion: 0.12
Nodes (25): generateMetadata(), generateStaticParams(), LocationPage(), resolve(), LISTINGS, sitemap(), cityJsonLd(), CityView() (+17 more)

### Community 68 - "dashboard-math.ts"
Cohesion: 0.10
Nodes (26): Overview(), RangeBrush(), useWidth(), clockParts, dashboardData(), dayKey, GROUPS, WEEKDAYS (+18 more)

### Community 72 - "react"
Cohesion: 0.14
Nodes (8): lucide-react, react, FEATURES, LoginPage(), metadata, SkipIfSignedIn(), LoginForm(), Speedometer()

### Community 74 - "activity-table.tsx"
Cohesion: 0.31
Nodes (8): ActivityTable(), cell(), Row, Sort, SortHead(), SortKey, toRows(), LeadRow

### Community 75 - "rebrand.mjs"
Cohesion: 0.18
Nodes (9): noPhones(), NUM, PHONE, PHONE_RULES, rebrand(), RULES, SKIP_KEYS, TEL (+1 more)

### Community 76 - "ref_server_only"
Cohesion: 0.53
Nodes (4): cell(), GET(), leadFilters(), leadFilterSchema

### Community 77 - "11 · Delivery tracking"
Cohesion: 0.29
Nodes (6): 11 · Delivery tracking, Not included, Outside services (no keys), Pages, Principles, Rules

### Community 80 - "submission-form.tsx"
Cohesion: 0.25
Nodes (7): SubmissionForm(), Field, FormKey, FORMS, person, zip, idle

## Knowledge Gaps
- **2 isolated node(s):** `RFC-4180`, `{ GET, POST }`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 501 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `(site)/layout.tsx`, `requireAdmin`, `configurator.tsx`, `cn`, `post-view.tsx`, `(site)/page.tsx`, `tracking.ts`, `dependencies`, `Pill`, `devDependencies`, `configuration.ts`, `listings.ts`, `08 · Project Tracker`, `db.ts`, `dialog.tsx`, `dashboard.tsx`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `cart-drawer.tsx`, `admin-sidebar.tsx`, `compare-bikes/page.tsx`, `shop.ts`, `(site)/[slug]/page.tsx`, `checkout/page.tsx`, `server.js`, `heatmap.tsx`, `cart-link.tsx`, `content.ts`, `react`, `activity-table.tsx`?**
  _High betweenness centrality (0.243) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `requireAdmin()` (e.g. with `Day 2 · Wednesday` and `Security checklist (V1 gate)`) actually correct?**
  _`requireAdmin()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `{ GET, POST }` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `(site)/layout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14855072463768115 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `(site)/layout.tsx`, `cn`, `configurator.tsx`, `cn`, `next`, `(site)/page.tsx`, `tracking.ts`, `dependencies`, `Pill`, `devDependencies`, `listings.ts`, `db.ts`, `dialog.tsx`, `dashboard.tsx`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `cart-drawer.tsx`, `admin-sidebar.tsx`, `compare-bikes/page.tsx`, `shop.ts`, `heatmap.tsx`, `cart-link.tsx`, `dashboard-math.ts`, `activity-table.tsx`, `submission-form.tsx`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `requireAdmin` be split into smaller, more focused modules?**
  _Cohesion score 0.05823554976097349 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `(site)/layout.tsx`, `cn`, `configurator.tsx`, `cn`, `next`, `post-view.tsx`, `(site)/page.tsx`, `tracking.ts`, `dependencies`, `Pill`, `devDependencies`, `faq-list.tsx`, `db.ts`, `dialog.tsx`, `dashboard.tsx`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `admin-sidebar.tsx`, `shop.ts`, `heatmap.tsx`, `activity-table.tsx`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._