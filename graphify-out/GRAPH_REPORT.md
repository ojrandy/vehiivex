# Graph Report - vehiivexusedcars  (2026-12-30)

## Corpus Check
- 295 files · ~864,561 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .csv 6, (none) 2, .example 1)

## Summary
- 1670 nodes · 4925 edges · 81 communities (71 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `509f6cba`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- (site)/layout.tsx
- requireAdmin
- cn
- crawl.mjs
- listingMetadata
- money
- cn
- site-header.tsx
- sitemap.ts
- (site)/page.tsx
- tracking.ts
- import-shop.mjs
- dependencies
- Pill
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
- trend-chart.tsx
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
- README.md
- AGENTS.md
- Shop import
- compare-bikes/page.tsx
- app/layout.tsx
- listing-pages.tsx
- shop.ts
- (site)/[slug]/page.tsx
- { GET, POST }
- ModelsListing
- server.js
- react
- (panel)/layout.tsx
- content.ts
- dashboard-data.ts
- 20261229090000_payment_kinds/migration.sql
- SiteForm
- login/page.tsx
- activity-table.tsx
- rebrand.mjs
- ref_server_only
- 11 · Delivery tracking
- heatmap.tsx
- submission-form.tsx
- prisma
- feeds/README.md
- response-gauge.tsx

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
- `2026-12-30: affiliate partner cars (UsedCars.com up to 250, Autotrader up to 100)` --references--> `toCar()`  [INFERRED]
  docs/08-project-tracker.md → src/lib/cars.ts
- `10 · Orders & Checkout Spec (manual payment)` --references--> `liveAvailability()`  [INFERRED]
  docs/10-orders-checkout-spec.md → src/server/actions/orders.ts
- `Decisions` --references--> `submitConfiguration()`  [INFERRED]
  docs/08-project-tracker.md → src/server/actions/configuration.ts

## Import Cycles
- None detected.

## Communities (81 total, 10 thin omitted)

### Community 0 - "(site)/layout.tsx"
Cohesion: 0.17
Nodes (16): Announcement(), SiteLayout(), AnnouncementBar(), subscribe(), TypedTitle(), direction(), FROM, ScrollReveal() (+8 more)

### Community 1 - "requireAdmin"
Cohesion: 0.06
Nodes (91): zod, FormState, blockedSchema, cartLineSchema, checkbox, checkoutSchema, confirmOrderSchema, countryList (+83 more)

### Community 2 - "cn"
Cohesion: 0.23
Nodes (12): radix-ui, Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), Tabs(), TabsContent(), TabsList() (+4 more)

### Community 3 - "crawl.mjs"
Cohesion: 0.06
Nodes (67): csp, feedHosts, nextConfig, partnerHosts, securityHeaders, @neondatabase/serverless@^1.2.2, @neondatabase/serverless, args (+59 more)

### Community 4 - "listingMetadata"
Cohesion: 0.09
Nodes (29): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+21 more)

### Community 5 - "money"
Cohesion: 0.15
Nodes (19): CarsForSale(), Group(), metadata, MILES, one(), PRICES, Query, Results() (+11 more)

### Community 6 - "cn"
Cohesion: 0.06
Nodes (114): class-variance-authority, fmt, LeadsPage(), STATUSES, TYPES, NewLocationPage(), LocationsPage(), EditLocationPage() (+106 more)

### Community 7 - "site-header.tsx"
Cohesion: 0.18
Nodes (12): MegaMenu(), MegaPanel, FOOTER_COLUMNS, LEGAL_NAV, Menu, MENUS, MOBILE_NAV, NavItem (+4 more)

### Community 8 - "sitemap.ts"
Cohesion: 0.23
Nodes (12): BlogPage(), BlogPageN(), generateStaticParams(), generateStaticParams(), LISTINGS, sitemap(), BlogIndex(), blogPageCount() (+4 more)

### Community 9 - "(site)/page.tsx"
Cohesion: 0.11
Nodes (25): lucide-react, BODY_TABS, CarSection(), HERO_SLIDES, Home(), MakeGrid(), metadata, ModelGrid() (+17 more)

### Community 10 - "tracking.ts"
Cohesion: 0.06
Nodes (56): leaflet@^1.9.4, leaflet, clock(), day, metadata, Missing(), Result(), TrackResultPage() (+48 more)

### Community 11 - "import-shop.mjs"
Cohesion: 0.08
Nodes (19): RFC-4180, ALLOWED, BRANDS, cleanHtml(), counts, files, jobs, notes (+11 more)

### Community 12 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, chart.js@^4.6.3, class-variance-authority@^0.7.1, clsx@^2.1.1, d3-array@^3.2.5, d3-brush@^3.0.1, d3-hierarchy@^3.1.3, d3-scale@^4.0.3 (+31 more)

### Community 13 - "Pill"
Cohesion: 0.18
Nodes (11): generateMetadata(), LocationsPage(), titleCase(), FinderStore, km(), LocationsFinder(), LocationsMap, LocationsMapLazy (+3 more)

### Community 14 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 15 - "devDependencies"
Cohesion: 0.07
Nodes (42): devDependencies, cheerio@^1.2.0, playwright-core@^1.66.0, sanitize-html@^2.18.2, sharp@^0.35.6, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/d3-array@^3.2.2 (+34 more)

### Community 16 - "catalog-types.ts"
Cohesion: 0.13
Nodes (21): Decisions, generateStaticParams(), build(), Crawl, CrawlOption, fromCrawl(), fromRow(), getProducts() (+13 more)

### Community 17 - "seed.ts"
Cohesion: 0.11
Nodes (20): @prisma/adapter-neon@^7.10.1, @prisma/adapter-pg@^7.10.1, ACCESSORY, CART_SERIES, db, home, INVENTORY, Json (+12 more)

### Community 18 - "faq-list.tsx"
Cohesion: 0.47
Nodes (4): FaqList(), FaqAccordion(), Props, Faq

### Community 19 - "listings.ts"
Cohesion: 0.23
Nodes (19): AccessoryItem, getAccessoryPage(), getCardsPage(), getColumnsPage(), getModelsPage(), getPage(), HEADINGS, load() (+11 more)

### Community 20 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 21 - "08 · Project Tracker"
Cohesion: 0.07
Nodes (29): 08 · Project Tracker, 2026-12-16: cart, orders and manual payment (project owner decision), 2026-12-16: header, menus and footer redesign (requested by the project owner), 2026-12-16: reading layout and location phones (requested by the project owner), 2026-12-16: rebrand to Volta Crest (client decision), 2026-12-16: WordPress-style admin (requested by the project owner), 2026-12-28: rebrand to VehiiveX Used Cars (requested by the project owner), 2026-12-30: affiliate partner cars (UsedCars.com up to 250, Autotrader up to 100) (+21 more)

### Community 22 - "V1 — Public site + dashboard (deadline Thu 2026-12-17)"
Cohesion: 0.11
Nodes (18): PARITY LOOP (append to every front-end prompt), prompt.md — Kickoff prompts, V1·0 — Database & tokens (≈45 min), V1·1 — Content crawl (≈90 min), V1·2 — Layout shell (≈60 min), V1·3 — Home page (≈90 min), V1·4 — Catalog pages (≈2 h), V1·5 — Locations & blog & content pages (≈2 h) (+10 more)

### Community 23 - "20261215162211_init/migration.sql"
Cohesion: 0.10
Nodes (31): "AdminUser", AdminUser_email_key, "Category", Category_slug_key, "Location", Location_slug_key, Location_state_idx, "Page" (+23 more)

### Community 24 - "actions/orders.ts"
Cohesion: 0.05
Nodes (82): 09 · Security, SEO & Deployment, Backups & recovery, Deployment, Monitoring (minimal), Performance budget, Security checklist (V1 gate), SEO preservation, dateFmt (+74 more)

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

### Community 29 - "brand.ts"
Cohesion: 0.20
Nodes (8): next, metadata, metadata, POINTS, SITE_EMAIL, SITE_NAME, SITE_URL, config

### Community 30 - "[category]/page.tsx"
Cohesion: 0.17
Nodes (14): ALL, CategoryPage(), generateMetadata(), lookup(), one(), Query, Results(), SORT (+6 more)

### Community 31 - "trend-chart.tsx"
Cohesion: 0.30
Nodes (12): chart.js, BarPanel(), ChartCanvas(), crosshair, INK, SERIES, tooltipStyle, LeadDonut() (+4 more)

### Community 32 - "dashboard.tsx"
Cohesion: 0.14
Nodes (33): BANDS, Dashboard(), KPI_ICONS, lastDays(), PRESETS, LEAD_TYPES, Pipeline(), STAGES (+25 more)

### Community 33 - "01 · Project Overview"
Cohesion: 0.20
Nodes (9): 01 · Project Overview, Deadline, Out of scope for V1, Parity requirement, Scope split, Source facts (from the live-site audit, 2026-12-15), Success criteria (V1), What (+1 more)

### Community 34 - "product/[slug]/page.tsx"
Cohesion: 0.21
Nodes (16): generateMetadata(), jsonLd(), ProductPage(), stripHtml(), videoId(), CarDetail(), SiteForm(), Props (+8 more)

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
Cohesion: 0.13
Nodes (30): CartPage(), CheckoutPage(), metadata, CartLines(), CartLink(), CartView(), CheckoutForm(), CartIcon() (+22 more)

### Community 44 - "src/auth.ts"
Cohesion: 0.19
Nodes (12): bcryptjs@^3.0.3, next-auth@^5.0.0-beta.32, bcryptjs, next-auth, auth, credentials, handlers, signIn (+4 more)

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
Cohesion: 0.19
Nodes (24): Badges, Brand(), GROUPS, Item, listeners, MobileNav(), NavList(), Sidebar() (+16 more)

### Community 50 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 53 - "compare-bikes/page.tsx"
Cohesion: 0.31
Nodes (8): GROUPS, metadata, Page(), BikeCompare(), CompareBike, BIKE_SPECS, bikeSpecs(), text()

### Community 55 - "app/layout.tsx"
Cohesion: 0.20
Nodes (7): archivo, barlow, inter, metadata, openSans, roboto, viewport

### Community 56 - "listing-pages.tsx"
Cohesion: 0.19
Nodes (10): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+2 more)

### Community 57 - "shop.ts"
Cohesion: 0.16
Nodes (14): metadata, ShopPage(), CategoryGrid(), ShopSearch(), card(), fromJson(), fromRow(), getShopCards() (+6 more)

### Community 58 - "(site)/[slug]/page.tsx"
Cohesion: 0.21
Nodes (12): BANNERS, FlatSlugPage(), generateMetadata(), postJsonLd(), PostView(), AboutIntro(), STATEMENTS, VALUES (+4 more)

### Community 61 - "ModelsListing"
Cohesion: 0.24
Nodes (7): generateMetadata(), Page(), ModelsListing(), ModelsCompare(), Breadcrumb(), PageTitle(), ModelCard

### Community 62 - "server.js"
Cohesion: 0.33
Nodes (4): app, handle, http, next

### Community 64 - "react"
Cohesion: 0.16
Nodes (9): d3-array, d3-scale, d3-shape, react, KpiTile(), Spark(), RangeBrush(), Node (+1 more)

### Community 65 - "(panel)/layout.tsx"
Cohesion: 0.50
Nodes (7): metadata, PanelLayout(), Skeleton(), NewLeadsBadge(), OrdersBadge(), UserCard(), getSession

### Community 67 - "content.ts"
Cohesion: 0.17
Nodes (18): generateMetadata(), generateStaticParams(), LocationPage(), resolve(), cityJsonLd(), CityView(), DAYS, SCHEMA_DAY (+10 more)

### Community 68 - "dashboard-data.ts"
Cohesion: 0.20
Nodes (10): Overview(), clockParts, dashboardData(), dayKey, GROUPS, WEEKDAYS, CategoryStock, DashboardData (+2 more)

### Community 70 - "SiteForm"
Cohesion: 0.29
Nodes (7): GUIDES, metadata, Research(), metadata, SellMyCar(), STEPS, PageHero()

### Community 72 - "login/page.tsx"
Cohesion: 0.31
Nodes (6): FEATURES, LoginPage(), metadata, SkipIfSignedIn(), LoginForm(), Speedometer()

### Community 74 - "activity-table.tsx"
Cohesion: 0.27
Nodes (10): ActivityTable(), cell(), Row, Sort, SortHead(), SortKey, toRows(), dayText() (+2 more)

### Community 75 - "rebrand.mjs"
Cohesion: 0.18
Nodes (9): noPhones(), NUM, PHONE, PHONE_RULES, rebrand(), RULES, SKIP_KEYS, TEL (+1 more)

### Community 76 - "ref_server_only"
Cohesion: 0.53
Nodes (4): cell(), GET(), leadFilters(), leadFilterSchema

### Community 77 - "11 · Delivery tracking"
Cohesion: 0.29
Nodes (6): 11 · Delivery tracking, Not included, Outside services (no keys), Pages, Principles, Rules

### Community 79 - "heatmap.tsx"
Cohesion: 0.40
Nodes (5): clock(), DAYS, Heatmap(), SLOTS, Filters

### Community 80 - "submission-form.tsx"
Cohesion: 0.25
Nodes (7): SubmissionForm(), Field, FormKey, FORMS, person, zip, idle

### Community 85 - "response-gauge.tsx"
Cohesion: 0.70
Nodes (4): angle, ResponseGauge(), ring, TICKS

## Knowledge Gaps
- **2 isolated node(s):** `RFC-4180`, `{ GET, POST }`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 500 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `brand.ts` to `(site)/layout.tsx`, `requireAdmin`, `money`, `cn`, `site-header.tsx`, `sitemap.ts`, `(site)/page.tsx`, `tracking.ts`, `dependencies`, `Pill`, `devDependencies`, `catalog-types.ts`, `listings.ts`, `actions/orders.ts`, `[category]/page.tsx`, `dashboard.tsx`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `cart-drawer.tsx`, `admin-sidebar.tsx`, `compare-bikes/page.tsx`, `app/layout.tsx`, `shop.ts`, `(site)/[slug]/page.tsx`, `ModelsListing`, `server.js`, `react`, `(panel)/layout.tsx`, `content.ts`, `SiteForm`, `login/page.tsx`, `activity-table.tsx`, `response-gauge.tsx`?**
  _High betweenness centrality (0.231) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `requireAdmin()` (e.g. with `Day 2 · Wednesday` and `Security checklist (V1 gate)`) actually correct?**
  _`requireAdmin()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `{ GET, POST }` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `requireAdmin` be split into smaller, more focused modules?**
  _Cohesion score 0.06486486486486487 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `(site)/layout.tsx`, `cn`, `money`, `cn`, `site-header.tsx`, `(site)/page.tsx`, `tracking.ts`, `dependencies`, `Pill`, `devDependencies`, `actions/orders.ts`, `[category]/page.tsx`, `trend-chart.tsx`, `dashboard.tsx`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `cart-drawer.tsx`, `admin-sidebar.tsx`, `compare-bikes/page.tsx`, `ModelsListing`, `(panel)/layout.tsx`, `login/page.tsx`, `activity-table.tsx`, `heatmap.tsx`, `submission-form.tsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._
- **Should `crawl.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.05506329113924051 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `(site)/page.tsx` to `(site)/layout.tsx`, `cn`, `money`, `cn`, `site-header.tsx`, `sitemap.ts`, `tracking.ts`, `dependencies`, `Pill`, `devDependencies`, `faq-list.tsx`, `actions/orders.ts`, `brand.ts`, `[category]/page.tsx`, `trend-chart.tsx`, `dashboard.tsx`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `admin-sidebar.tsx`, `shop.ts`, `react`, `(panel)/layout.tsx`, `login/page.tsx`, `activity-table.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._