# Graph Report - vehiivexusedcars  (2026-12-31)

## Corpus Check
- 301 files · ~897,263 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .csv 6, (none) 2, .example 1)

## Summary
- 1720 nodes · 5080 edges · 83 communities (74 shown, 9 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5f650e14`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dialog.tsx
- requireAdmin
- admin/shipments.ts
- crawl.mjs
- listingMetadata
- order-shared.ts
- cn
- money
- next
- (site)/page.tsx
- tracking.ts
- import-shop.mjs
- dependencies
- payment-methods.ts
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
- [token]/page.tsx
- validators.ts
- 02 · Site Map & Content Inventory
- 10 · Orders & Checkout Spec (manual payment)
- overrides
- (panel)/layout.tsx
- import-feed.mjs
- cars-for-sale/page.tsx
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
- brand.ts
- catalog.ts
- scripts
- forms.ts
- eslint.config.mjs
- 06 · Data Model (V1)
- db.ts
- VehiiveX Used Cars
- AGENTS.md
- Shop import
- admin-sidebar.tsx
- cn
- 09 · Security, SEO & Deployment
- Panel
- shop.ts
- next
- { GET, POST }
- checkout/page.tsx
- react
- import-turfcraft.mjs
- src_generated_prisma_client
- ColumnsListing
- seo.ts
- admin/orders.ts
- 20261229090000_payment_kinds/migration.sql
- ModelsListing
- submission-form.tsx
- tracking-validators.ts
- dashboard-data.ts
- activity-table.tsx
- actions/orders.ts
- 11 · Delivery tracking
- ref_server_only
- heatmap.tsx
- cart-link.tsx
- prisma
- feeds/README.md

## God Nodes (most connected - your core abstractions)
1. `next` - 115 edges
2. `requireAdmin()` - 86 edges
3. `cn()` - 84 edges
4. `react` - 81 edges
5. `listingMetadata()` - 50 edges
6. `lucide-react` - 49 edges
7. `Button()` - 47 edges
8. `PageHeader()` - 41 edges
9. `db` - 36 edges
10. `money()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `2026-12-30: affiliate partner cars (UsedCars.com up to 250, Autotrader up to 100)` --references--> `toCar()`  [INFERRED]
  docs/08-project-tracker.md → src/lib/cars.ts
- `V1·8 log (release engineer, 2026-12-15/16)` --references--> `submitConfiguration()`  [INFERRED]
  docs/08-project-tracker.md → src/server/actions/configuration.ts
- `Day 2 · Wednesday` --references--> `requireAdmin()`  [INFERRED]
  docs/08-project-tracker.md → src/server/admin.ts
- `Decisions` --references--> `submitConfiguration()`  [INFERRED]
  docs/08-project-tracker.md → src/server/actions/configuration.ts
- `Security checklist (V1 gate)` --references--> `submitConfiguration()`  [INFERRED]
  docs/09-security-and-deploy.md → src/server/actions/configuration.ts

## Import Cycles
- None detected.

## Communities (83 total, 9 thin omitted)

### Community 0 - "dialog.tsx"
Cohesion: 0.28
Nodes (17): CommandMenu(), COMMANDS, SEARCHES, ConfirmDelete(), RemoveUpdate(), ConfirmDialog(), Intent, Props (+9 more)

### Community 1 - "requireAdmin"
Cohesion: 0.17
Nodes (31): GET(), FormState, clean(), options, postSchema, productSchema, updateLead(), deleteLocation() (+23 more)

### Community 2 - "admin/shipments.ts"
Cohesion: 0.25
Nodes (18): addUpdate(), createShipment(), eastern(), editShipment(), endOfDay(), expire(), explain(), notFoundPlace() (+10 more)

### Community 3 - "crawl.mjs"
Cohesion: 0.06
Nodes (59): csp, feedHosts, nextConfig, partnerHosts, securityHeaders, args, bestImgSrc(), bgUrl() (+51 more)

### Community 4 - "listingMetadata"
Cohesion: 0.08
Nodes (31): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+23 more)

### Community 5 - "order-shared.ts"
Cohesion: 0.18
Nodes (16): AddToCart(), addWithAnimation(), productPhoto(), unavailable(), useLiveAvailability(), Configurator(), OptionField(), flyToCart() (+8 more)

### Community 6 - "cn"
Cohesion: 0.07
Nodes (105): fmt, LeadsPage(), STATUSES, TYPES, NewLocationPage(), LocationsPage(), EditLocationPage(), fmt (+97 more)

### Community 7 - "money"
Cohesion: 0.20
Nodes (24): CartPage(), metadata, CartDrawer(), CartLines(), CartView(), CheckoutForm(), addLine(), CartLine (+16 more)

### Community 8 - "next"
Cohesion: 0.11
Nodes (14): next, app, handle, http, next, postJsonLd(), PostView(), ShopCard() (+6 more)

### Community 9 - "(site)/page.tsx"
Cohesion: 0.11
Nodes (32): lucide-react, BODY_TABS, CarSection(), HERO_SLIDES, Home(), MakeGrid(), metadata, ModelGrid() (+24 more)

### Community 10 - "tracking.ts"
Cohesion: 0.06
Nodes (54): leaflet@^1.9.4, leaflet, clock(), day, metadata, Missing(), Result(), TrackResultPage() (+46 more)

### Community 11 - "import-shop.mjs"
Cohesion: 0.07
Nodes (23): RFC-4180, sanitize-html@^2.18.2, sharp@^0.35.6, sanitize-html, sharp, ALLOWED, BRANDS, cleanHtml() (+15 more)

### Community 12 - "dependencies"
Cohesion: 0.05
Nodes (44): dependencies, bcryptjs@^3.0.3, chart.js@^4.6.3, class-variance-authority@^0.7.1, clsx@^2.1.1, d3-array@^3.2.5, d3-brush@^3.0.1, d3-hierarchy@^3.1.3 (+36 more)

### Community 13 - "payment-methods.ts"
Cohesion: 0.10
Nodes (25): blockedSchema, cartLineSchema, checkbox, checkoutSchema, confirmOrderSchema, countryList, deliveryFeeSchema, dollars (+17 more)

### Community 14 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 15 - "devDependencies"
Cohesion: 0.07
Nodes (40): devDependencies, cheerio@^1.2.0, playwright-core@^1.66.0, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/d3-array@^3.2.2, @types/d3-brush@^3.0.6, @types/d3-hierarchy@^3.1.7 (+32 more)

### Community 16 - "configuration.ts"
Cohesion: 0.22
Nodes (14): configurationSchema, coordsSchema, zipSchema, findStoreByCoords(), findStoreByZip(), pick(), StoreResult, SubmitResult (+6 more)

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
Cohesion: 0.06
Nodes (32): 08 · Project Tracker, 2026-12-16: cart, orders and manual payment (project owner decision), 2026-12-16: header, menus and footer redesign (requested by the project owner), 2026-12-16: reading layout and location phones (requested by the project owner), 2026-12-16: rebrand to Volta Crest (client decision), 2026-12-16: WordPress-style admin (requested by the project owner), 2026-12-28: rebrand to VehiiveX Used Cars (requested by the project owner), 2026-12-30: affiliate partner cars (UsedCars.com up to 250, Autotrader up to 100) (+24 more)

### Community 22 - "V1 — Public site + dashboard (deadline Thu 2026-12-17)"
Cohesion: 0.11
Nodes (18): PARITY LOOP (append to every front-end prompt), prompt.md — Kickoff prompts, V1·0 — Database & tokens (≈45 min), V1·1 — Content crawl (≈90 min), V1·2 — Layout shell (≈60 min), V1·3 — Home page (≈90 min), V1·4 — Catalog pages (≈2 h), V1·5 — Locations & blog & content pages (≈2 h) (+10 more)

### Community 23 - "20261215162211_init/migration.sql"
Cohesion: 0.10
Nodes (31): "AdminUser", AdminUser_email_key, "Category", Category_slug_key, "Location", Location_slug_key, Location_state_idx, "Page" (+23 more)

### Community 24 - "[token]/page.tsx"
Cohesion: 0.19
Nodes (12): dateFmt, metadata, OrderPage(), OrderView(), CopyButton(), ProofForm(), COUNTRY_CODES, names (+4 more)

### Community 25 - "validators.ts"
Cohesion: 0.07
Nodes (20): checkbox, ConfigurationInput, contactSchema, email, honeypot, hoursLines, href, leadUpdateSchema (+12 more)

### Community 26 - "02 · Site Map & Content Inventory"
Cohesion: 0.13
Nodes (14): 02 · Site Map & Content Inventory, Accessories, Blog, Cart products (/product/<slug>/), Commerce pages (V1 = stub, V2 = real), Contact facts (read from live pages), Content capture method, Content pages (+6 more)

### Community 27 - "10 · Orders & Checkout Spec (manual payment)"
Cohesion: 0.10
Nodes (19): 10 · Orders & Checkout Spec (manual payment), Acceptance, Before taking real money, Build order, Customer flow, Dashboard additions, Data model (additions), Emails (+11 more)

### Community 28 - "overrides"
Cohesion: 0.67
Nodes (3): overrides, effect, zod

### Community 29 - "(panel)/layout.tsx"
Cohesion: 0.13
Nodes (21): next-auth@^5.0.0-beta.32, next-auth, FEATURES, LoginPage(), metadata, SkipIfSignedIn(), metadata, PanelLayout() (+13 more)

### Community 30 - "import-feed.mjs"
Cohesion: 0.27
Nodes (12): escape(), https(), int(), main(), paragraphs(), parseCsv(), PARTNERS, RENAME (+4 more)

### Community 31 - "cars-for-sale/page.tsx"
Cohesion: 0.14
Nodes (20): BODY_INTRO, CarsForSale(), Group(), metadata, MILES, one(), PRICES, Query (+12 more)

### Community 32 - "dashboard.tsx"
Cohesion: 0.13
Nodes (34): BANDS, Dashboard(), KPI_ICONS, lastDays(), PRESETS, Pipeline(), STAGES, StockTreemap() (+26 more)

### Community 33 - "01 · Project Overview"
Cohesion: 0.20
Nodes (9): 01 · Project Overview, Deadline, Out of scope for V1, Parity requirement, Scope split, Source facts (from the live-site audit, 2026-12-15), Success criteria (V1), What (+1 more)

### Community 34 - "product/[slug]/page.tsx"
Cohesion: 0.15
Nodes (20): generateMetadata(), generateStaticParams(), jsonLd(), meta(), ProductPage(), sheetExists(), stripHtml(), unit() (+12 more)

### Community 35 - "InventoryListing"
Cohesion: 0.21
Nodes (9): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), InventoryListing(), swatchesBySlug() (+1 more)

### Community 36 - "listing-pages.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), Page(), CardGrid(), CompareBuilder(), CompareColumn(), TabsListing(), Pill(), Props (+13 more)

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

### Community 43 - "brand.ts"
Cohesion: 0.08
Nodes (37): Announcement(), SiteLayout(), QuoteLanding(), AnnouncementBar(), subscribe(), TypedTitle(), CouponOnly(), subscribe() (+29 more)

### Community 44 - "catalog.ts"
Cohesion: 0.14
Nodes (19): Decisions, build(), Crawl, CrawlOption, fromCrawl(), fromRow(), mapOptions(), parseBodyTabs() (+11 more)

### Community 45 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, seed, start

### Community 46 - "forms.ts"
Cohesion: 0.18
Nodes (16): appointmentSchema, financeSchema, quoteSchema, registrationSchema, Base, LABEL, run(), SubmissionType (+8 more)

### Community 47 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.1, eslint, eslint-config-next

### Community 48 - "06 · Data Model (V1)"
Cohesion: 0.50
Nodes (3): 06 · Data Model (V1), Notes, Product configurator (`Product.options` JSON)

### Community 49 - "db.ts"
Cohesion: 0.40
Nodes (3): GET(), globalForPrisma, liveAvailability()

### Community 50 - "VehiiveX Used Cars"
Cohesion: 0.50
Nodes (3): Deploy, Run locally, VehiiveX Used Cars

### Community 53 - "admin-sidebar.tsx"
Cohesion: 0.20
Nodes (22): Badges, Brand(), GROUPS, Item, listeners, MobileNav(), NavList(), Sidebar() (+14 more)

### Community 54 - "cn"
Cohesion: 0.17
Nodes (16): radix-ui, Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), Switch(), TableCaption(), TableFooter() (+8 more)

### Community 55 - "09 · Security, SEO & Deployment"
Cohesion: 0.25
Nodes (7): 09 · Security, SEO & Deployment, Backups & recovery, Deployment, Monitoring (minimal), Performance budget, Security checklist (V1 gate), SEO preservation

### Community 56 - "Panel"
Cohesion: 0.21
Nodes (16): chart.js, BarPanel(), ChartCanvas(), crosshair, INK, SERIES, tooltipStyle, LEAD_TYPES (+8 more)

### Community 57 - "shop.ts"
Cohesion: 0.12
Nodes (17): GROUPS, metadata, Page(), BikeCompare(), CompareBike, BIKE_SPECS, bikeSpecs(), text() (+9 more)

### Community 58 - "next"
Cohesion: 0.10
Nodes (30): GUIDES, metadata, Research(), metadata, SellMyCar(), STEPS, ALL, CategoryPage() (+22 more)

### Community 61 - "checkout/page.tsx"
Cohesion: 0.47
Nodes (4): CheckoutPage(), metadata, getCheckoutConfig(), PaymentOption

### Community 62 - "react"
Cohesion: 0.14
Nodes (9): d3-array, d3-scale, d3-shape, react, KpiTile(), Spark(), RangeBrush(), Node (+1 more)

### Community 64 - "import-turfcraft.mjs"
Cohesion: 0.16
Nodes (16): ACRONYMS, counts, esc(), FRESH, get(), inline(), nameOf(), notes (+8 more)

### Community 65 - "src_generated_prisma_client"
Cohesion: 0.36
Nodes (4): cell(), GET(), leadFilters(), leadFilterSchema

### Community 66 - "ColumnsListing"
Cohesion: 0.21
Nodes (9): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+1 more)

### Community 67 - "seo.ts"
Cohesion: 0.05
Nodes (55): archivo, barlow, inter, metadata, openSans, roboto, viewport, BlogPage() (+47 more)

### Community 68 - "admin/orders.ts"
Cohesion: 0.47
Nodes (11): confirmOrder(), expire(), explain(), MOVE_MAIL, moveOrder(), oneOffItems(), reviewProof(), setDeliveryFee() (+3 more)

### Community 70 - "ModelsListing"
Cohesion: 0.24
Nodes (7): generateMetadata(), Page(), ModelsListing(), ModelsCompare(), Breadcrumb(), PageTitle(), ModelCard

### Community 71 - "submission-form.tsx"
Cohesion: 0.27
Nodes (8): ACTIONS, FORM_BY_SLUG, SubmissionForm(), Field, FormKey, FORMS, person, zip

### Community 72 - "tracking-validators.ts"
Cohesion: 0.13
Nodes (12): zod, STATUSES, checkbox, createShipmentSchema, day, details, editShipmentSchema, id (+4 more)

### Community 74 - "dashboard-data.ts"
Cohesion: 0.20
Nodes (10): Overview(), clockParts, dashboardData(), dayKey, GROUPS, WEEKDAYS, CategoryStock, DashboardData (+2 more)

### Community 75 - "activity-table.tsx"
Cohesion: 0.31
Nodes (9): ActivityTable(), cell(), Row, Sort, SortHead(), SortKey, toRows(), dayText() (+1 more)

### Community 76 - "actions/orders.ts"
Cohesion: 0.22
Nodes (16): getProduct(), optionsTotal(), visibleGroups(), COUPON_END, couponsActive(), getShopItem(), submitConfiguration(), Line (+8 more)

### Community 77 - "11 · Delivery tracking"
Cohesion: 0.29
Nodes (6): 11 · Delivery tracking, Not included, Outside services (no keys), Pages, Principles, Rules

### Community 78 - "ref_server_only"
Cohesion: 0.33
Nodes (5): credentials, handlers, client(), hits, limited()

### Community 79 - "heatmap.tsx"
Cohesion: 0.40
Nodes (5): clock(), DAYS, Heatmap(), SLOTS, Filters

### Community 80 - "cart-link.tsx"
Cohesion: 0.70
Nodes (3): CartLink(), CartIcon(), cartCount()

## Knowledge Gaps
- **2 isolated node(s):** `RFC-4180`, `{ GET, POST }`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 517 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `dialog.tsx`, `requireAdmin`, `admin/shipments.ts`, `cn`, `money`, `(site)/page.tsx`, `tracking.ts`, `dependencies`, `payment-methods.ts`, `devDependencies`, `listings.ts`, `[token]/page.tsx`, `(panel)/layout.tsx`, `cars-for-sale/page.tsx`, `dashboard.tsx`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `brand.ts`, `catalog.ts`, `admin-sidebar.tsx`, `Panel`, `shop.ts`, `next`, `checkout/page.tsx`, `react`, `seo.ts`, `admin/orders.ts`, `ModelsListing`, `activity-table.tsx`, `actions/orders.ts`, `ref_server_only`, `cart-link.tsx`?**
  _High betweenness centrality (0.204) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `requireAdmin()` (e.g. with `Day 2 · Wednesday` and `Security checklist (V1 gate)`) actually correct?**
  _`requireAdmin()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `{ GET, POST }` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `crawl.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.0629399585921325 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `dialog.tsx`, `order-shared.ts`, `cn`, `money`, `(site)/page.tsx`, `tracking.ts`, `dependencies`, `devDependencies`, `[token]/page.tsx`, `(panel)/layout.tsx`, `cars-for-sale/page.tsx`, `dashboard.tsx`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `brand.ts`, `admin-sidebar.tsx`, `cn`, `Panel`, `shop.ts`, `next`, `seo.ts`, `ModelsListing`, `submission-form.tsx`, `activity-table.tsx`, `heatmap.tsx`, `cart-link.tsx`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `listingMetadata` be split into smaller, more focused modules?**
  _Cohesion score 0.08282828282828283 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `(site)/page.tsx` to `dialog.tsx`, `order-shared.ts`, `cn`, `next`, `tracking.ts`, `dependencies`, `devDependencies`, `faq-list.tsx`, `[token]/page.tsx`, `(panel)/layout.tsx`, `cars-for-sale/page.tsx`, `dashboard.tsx`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `brand.ts`, `admin-sidebar.tsx`, `cn`, `Panel`, `next`, `react`, `seo.ts`, `activity-table.tsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._