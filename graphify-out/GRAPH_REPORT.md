# Graph Report - vehiivexusedcars  (2026-12-29)

## Corpus Check
- 274 files · ~832,254 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .csv 4, (none) 2, .example 1)

## Summary
- 1518 nodes · 4399 edges · 76 communities (68 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9bf4fdbd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- payment-methods.ts
- locations-finder.tsx
- crawl.mjs
- listingMetadata
- money
- cn
- configurator.tsx
- ModelsListing
- (site)/page.tsx
- cn
- import-shop.mjs
- dependencies
- shop.ts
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
- heatmap.tsx
- validators.ts
- 02 · Site Map & Content Inventory
- 10 · Orders & Checkout Spec (manual payment)
- overrides
- brand.ts
- [category]/page.tsx
- (site)/[slug]/page.tsx
- dashboard.tsx
- 01 · Project Overview
- activity-table.tsx
- InventoryListing
- listing-pages.tsx
- CLAUDE.md — golfcarts.com rebuild (voltacrest)
- 05 · Design System & Parity Protocol
- Crawl report
- 03 · Architecture
- 07 · Dashboard Spec (V1)
- 04 · Tech Stack
- lucide-react
- pick
- scripts
- dialog.tsx
- eslint.config.mjs
- 06 · Data Model (V1)
- admin/orders.ts
- README.md
- AGENTS.md
- Shop import
- configuration.ts
- actions/orders.ts
- listing-pages.tsx
- posts.ts
- compare-bikes/page.tsx
- { GET, POST }
- next.config.ts
- server.js
- dashboard-data.ts
- blog-index.tsx
- 09 · Security, SEO & Deployment
- city-view.tsx
- coupon-gate.tsx
- 20261229090000_payment_kinds/migration.sql
- (site)/layout.tsx
- admin-sidebar.tsx
- leaflet
- products.ts
- rebrand.mjs

## God Nodes (most connected - your core abstractions)
1. `next` - 106 edges
2. `cn()` - 84 edges
3. `requireAdmin()` - 74 edges
4. `react` - 74 edges
5. `listingMetadata()` - 48 edges
6. `lucide-react` - 47 edges
7. `Button()` - 43 edges
8. `PageHeader()` - 35 edges
9. `money()` - 33 edges
10. `db` - 31 edges

## Surprising Connections (you probably didn't know these)
- `Day 2 · Wednesday` --references--> `requireAdmin()`  [INFERRED]
  docs/08-project-tracker.md → src/server/admin.ts
- `V1·8 log (release engineer, 2026-12-15/16)` --references--> `submitConfiguration()`  [INFERRED]
  docs/08-project-tracker.md → src/server/actions/configuration.ts
- `Decisions` --references--> `submitConfiguration()`  [INFERRED]
  docs/08-project-tracker.md → src/server/actions/configuration.ts
- `Security checklist (V1 gate)` --references--> `submitConfiguration()`  [INFERRED]
  docs/09-security-and-deploy.md → src/server/actions/configuration.ts
- `Security checklist (V1 gate)` --references--> `requireAdmin()`  [INFERRED]
  docs/09-security-and-deploy.md → src/server/admin.ts

## Import Cycles
- None detected.

## Communities (76 total, 8 thin omitted)

### Community 0 - "react"
Cohesion: 0.16
Nodes (16): chart.js, react, BarPanel(), ChartCanvas(), crosshair, INK, SERIES, tooltipStyle (+8 more)

### Community 1 - "payment-methods.ts"
Cohesion: 0.11
Nodes (22): blockedSchema, cartLineSchema, checkbox, checkoutSchema, confirmOrderSchema, countryList, deliveryFeeSchema, dollars (+14 more)

### Community 2 - "locations-finder.tsx"
Cohesion: 0.24
Nodes (9): generateMetadata(), LocationsPage(), titleCase(), FinderStore, km(), LocationsFinder(), LocationsMap, MapStore (+1 more)

### Community 3 - "crawl.mjs"
Cohesion: 0.12
Nodes (42): args, bestImgSrc(), bgUrl(), bigOf(), browserPass(), CACHE, chain, clean() (+34 more)

### Community 4 - "listingMetadata"
Cohesion: 0.09
Nodes (29): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+21 more)

### Community 5 - "money"
Cohesion: 0.13
Nodes (25): CarsForSale(), Group(), metadata, MILES, one(), PRICES, Query, Results() (+17 more)

### Community 6 - "cn"
Cohesion: 0.06
Nodes (103): class-variance-authority, cell(), GET(), fmt, LeadsPage(), STATUSES, TYPES, NewLocationPage() (+95 more)

### Community 7 - "configurator.tsx"
Cohesion: 0.21
Nodes (18): addWithAnimation(), productPhoto(), unavailable(), useLiveAvailability(), Configurator(), Intent, OptionField(), Props (+10 more)

### Community 8 - "ModelsListing"
Cohesion: 0.24
Nodes (7): generateMetadata(), Page(), ModelsListing(), ModelsCompare(), Breadcrumb(), PageTitle(), ModelCard

### Community 9 - "(site)/page.tsx"
Cohesion: 0.10
Nodes (29): lucide-react, BODY_TABS, CarSection(), HERO_SLIDES, Home(), MakeGrid(), metadata, ModelGrid() (+21 more)

### Community 10 - "cn"
Cohesion: 0.17
Nodes (16): radix-ui@^1.8.4, radix-ui, Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), CardDescription(), TableCaption() (+8 more)

### Community 11 - "import-shop.mjs"
Cohesion: 0.08
Nodes (21): RFC-4180, sharp@^0.35.6, sharp, ALLOWED, BRANDS, cleanHtml(), counts, files (+13 more)

### Community 12 - "dependencies"
Cohesion: 0.06
Nodes (36): dependencies, chart.js@^4.6.3, class-variance-authority@^0.7.1, clsx@^2.1.1, d3-array@^3.2.5, d3-brush@^3.0.1, d3-hierarchy@^3.1.3, d3-scale@^4.0.3 (+28 more)

### Community 13 - "shop.ts"
Cohesion: 0.29
Nodes (8): card(), fromJson(), fromRow(), getShopCards(), getShopItems(), itemsJson, Specs, withCatalogCarts()

### Community 14 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 15 - "devDependencies"
Cohesion: 0.07
Nodes (42): devDependencies, cheerio@^1.2.0, playwright-core@^1.66.0, prisma@^7.10.1, sanitize-html@^2.18.2, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/d3-array@^3.2.2 (+34 more)

### Community 16 - "catalog-types.ts"
Cohesion: 0.10
Nodes (32): Decisions, generateMetadata(), generateStaticParams(), jsonLd(), ProductPage(), stripHtml(), videoId(), Props (+24 more)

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
Nodes (26): 08 · Project Tracker, 2026-12-16: cart, orders and manual payment (project owner decision), 2026-12-16: header, menus and footer redesign (requested by the project owner), 2026-12-16: reading layout and location phones (requested by the project owner), 2026-12-16: rebrand to Volta Crest (client decision), 2026-12-16: WordPress-style admin (requested by the project owner), 2026-12-28: rebrand to VehiiveX Used Cars (requested by the project owner), About, mission, vision and company photos (2026-12-29) (+18 more)

### Community 22 - "V1 — Public site + dashboard (deadline Thu 2026-12-17)"
Cohesion: 0.11
Nodes (18): PARITY LOOP (append to every front-end prompt), prompt.md — Kickoff prompts, V1·0 — Database & tokens (≈45 min), V1·1 — Content crawl (≈90 min), V1·2 — Layout shell (≈60 min), V1·3 — Home page (≈90 min), V1·4 — Catalog pages (≈2 h), V1·5 — Locations & blog & content pages (≈2 h) (+10 more)

### Community 23 - "20261215162211_init/migration.sql"
Cohesion: 0.12
Nodes (25): "AdminUser", AdminUser_email_key, "Category", Category_slug_key, "Location", Location_slug_key, Location_state_idx, "Page" (+17 more)

### Community 24 - "heatmap.tsx"
Cohesion: 0.17
Nodes (14): d3-array, d3-scale, d3-shape, clock(), DAYS, Heatmap(), SLOTS, KpiTile() (+6 more)

### Community 25 - "validators.ts"
Cohesion: 0.06
Nodes (25): appointmentSchema, checkbox, ConfigurationInput, configurationSchema, contactSchema, coordsSchema, email, financeSchema (+17 more)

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
Nodes (8): archivo, barlow, inter, metadata, openSans, roboto, viewport, SITE_URL

### Community 30 - "[category]/page.tsx"
Cohesion: 0.12
Nodes (22): GUIDES, metadata, Research(), metadata, SellMyCar(), STEPS, ALL, CategoryPage() (+14 more)

### Community 31 - "(site)/[slug]/page.tsx"
Cohesion: 0.20
Nodes (13): BANNERS, FlatSlugPage(), generateMetadata(), postJsonLd(), PostView(), MissionVision(), STATEMENTS, VALUES (+5 more)

### Community 32 - "dashboard.tsx"
Cohesion: 0.14
Nodes (33): BANDS, Dashboard(), KPI_ICONS, lastDays(), PRESETS, LEAD_TYPES, Pipeline(), RangeBrush() (+25 more)

### Community 33 - "01 · Project Overview"
Cohesion: 0.20
Nodes (9): 01 · Project Overview, Deadline, Out of scope for V1, Parity requirement, Scope split, Source facts (from the live-site audit, 2026-12-15), Success criteria (V1), What (+1 more)

### Community 34 - "activity-table.tsx"
Cohesion: 0.21
Nodes (11): ActivityTable(), cell(), Row, Sort, SortHead(), SortKey, toRows(), STAGES (+3 more)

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
Cohesion: 0.29
Nodes (6): 07 · Dashboard Spec (V1), Acceptance, Lead status flow, Rules, Screens, V2 additions

### Community 42 - "04 · Tech Stack"
Cohesion: 0.33
Nodes (5): 04 · Tech Stack, Deferred to V2, Environment variables, Installed packages (V1), Why not

### Community 43 - "lucide-react"
Cohesion: 0.13
Nodes (19): next, MegaMenu(), MegaPanel, SiteFooter(), SiteHeader(), Wordmark(), SHOP_PICKS, getShowcase() (+11 more)

### Community 44 - "pick"
Cohesion: 0.45
Nodes (12): updateLead(), saveLocation(), saveOrderNote(), savePage(), addPaymentMethod(), saveBlockedCountries(), savePost(), saveSettings() (+4 more)

### Community 45 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, seed, start

### Community 46 - "dialog.tsx"
Cohesion: 0.30
Nodes (14): CommandMenu(), COMMANDS, SEARCHES, ConfirmDelete(), ConfirmDialog(), Dialog(), DialogContent(), DialogDescription() (+6 more)

### Community 47 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.1, eslint, eslint-config-next

### Community 48 - "06 · Data Model (V1)"
Cohesion: 0.50
Nodes (3): 06 · Data Model (V1), Notes, Product configurator (`Product.options` JSON)

### Community 49 - "admin/orders.ts"
Cohesion: 0.48
Nodes (11): confirmOrder(), expire(), explain(), MOVE_MAIL, moveOrder(), oneOffItems(), Refused, reviewProof() (+3 more)

### Community 50 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 53 - "configuration.ts"
Cohesion: 0.26
Nodes (11): findStoreByCoords(), findStoreByZip(), pick(), StoreResult, SubmitResult, getStores(), km(), nearestByCoords() (+3 more)

### Community 55 - "actions/orders.ts"
Cohesion: 0.05
Nodes (74): CartPage(), metadata, CheckoutPage(), metadata, dateFmt, metadata, OrderPage(), OrderView() (+66 more)

### Community 56 - "listing-pages.tsx"
Cohesion: 0.19
Nodes (10): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+2 more)

### Community 57 - "posts.ts"
Cohesion: 0.20
Nodes (15): zod, FormState, locationSchema, pageSchema, postSchema, settingsSchema, deleteLocation(), idSchema (+7 more)

### Community 58 - "compare-bikes/page.tsx"
Cohesion: 0.31
Nodes (8): GROUPS, metadata, Page(), BikeCompare(), CompareBike, BIKE_SPECS, bikeSpecs(), text()

### Community 61 - "next.config.ts"
Cohesion: 0.33
Nodes (4): csp, nextConfig, securityHeaders, REDIRECTS

### Community 62 - "server.js"
Cohesion: 0.33
Nodes (4): app, handle, http, next

### Community 64 - "dashboard-data.ts"
Cohesion: 0.24
Nodes (8): Overview(), clockParts, dashboardData(), dayKey, GROUPS, WEEKDAYS, CategoryStock, DashboardData

### Community 65 - "blog-index.tsx"
Cohesion: 0.24
Nodes (12): BlogPage(), metadata, BlogPageN(), generateStaticParams(), generateStaticParams(), LISTINGS, sitemap(), BlogIndex() (+4 more)

### Community 66 - "09 · Security, SEO & Deployment"
Cohesion: 0.25
Nodes (7): 09 · Security, SEO & Deployment, Backups & recovery, Deployment, Monitoring (minimal), Performance budget, Security checklist (V1 gate), SEO preservation

### Community 67 - "city-view.tsx"
Cohesion: 0.13
Nodes (21): generateMetadata(), generateStaticParams(), LocationPage(), resolve(), cityJsonLd(), CityView(), DAYS, SCHEMA_DAY (+13 more)

### Community 68 - "coupon-gate.tsx"
Cohesion: 0.39
Nodes (6): QuoteLanding(), CouponOnly(), subscribe(), useCouponsActive(), COUPON_END, couponsActive()

### Community 70 - "(site)/layout.tsx"
Cohesion: 0.19
Nodes (13): Announcement(), SiteLayout(), AnnouncementBar(), subscribe(), TypedTitle(), direction(), FROM, ScrollReveal() (+5 more)

### Community 71 - "admin-sidebar.tsx"
Cohesion: 0.07
Nodes (53): bcryptjs@^3.0.3, next-auth@^5.0.0-beta.32, three@^0.187.0, bcryptjs, next-auth, three, FEATURES, LoginPage() (+45 more)

### Community 72 - "leaflet"
Cohesion: 0.50
Nodes (3): leaflet@^1.9.4, leaflet, LocationsMap()

### Community 74 - "products.ts"
Cohesion: 0.26
Nodes (9): clean(), options, productSchema, deleteProduct(), idSchema, refresh(), saveProduct(), setProductPublished() (+1 more)

### Community 75 - "rebrand.mjs"
Cohesion: 0.12
Nodes (13): @neondatabase/serverless@^1.2.2, @neondatabase/serverless, dirs, pool, noPhones(), NUM, PHONE, PHONE_RULES (+5 more)

## Knowledge Gaps
- **2 isolated node(s):** `RFC-4180`, `{ GET, POST }`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 454 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `lucide-react` to `react`, `payment-methods.ts`, `locations-finder.tsx`, `money`, `cn`, `configurator.tsx`, `ModelsListing`, `(site)/page.tsx`, `dependencies`, `shop.ts`, `devDependencies`, `catalog-types.ts`, `listings.ts`, `heatmap.tsx`, `brand.ts`, `[category]/page.tsx`, `(site)/[slug]/page.tsx`, `dashboard.tsx`, `activity-table.tsx`, `listing-pages.tsx`, `pick`, `dialog.tsx`, `admin/orders.ts`, `actions/orders.ts`, `posts.ts`, `compare-bikes/page.tsx`, `server.js`, `blog-index.tsx`, `city-view.tsx`, `(site)/layout.tsx`, `admin-sidebar.tsx`, `products.ts`?**
  _High betweenness centrality (0.252) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `requireAdmin()` (e.g. with `Day 2 · Wednesday` and `Security checklist (V1 gate)`) actually correct?**
  _`requireAdmin()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `{ GET, POST }` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `payment-methods.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1076923076923077 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `locations-finder.tsx`, `money`, `cn`, `configurator.tsx`, `ModelsListing`, `(site)/page.tsx`, `cn`, `dependencies`, `devDependencies`, `catalog-types.ts`, `heatmap.tsx`, `[category]/page.tsx`, `dashboard.tsx`, `activity-table.tsx`, `listing-pages.tsx`, `lucide-react`, `dialog.tsx`, `actions/orders.ts`, `compare-bikes/page.tsx`, `coupon-gate.tsx`, `(site)/layout.tsx`, `admin-sidebar.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `crawl.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.12173913043478261 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `(site)/page.tsx` to `react`, `locations-finder.tsx`, `money`, `cn`, `configurator.tsx`, `cn`, `dependencies`, `devDependencies`, `catalog-types.ts`, `faq-list.tsx`, `heatmap.tsx`, `[category]/page.tsx`, `dashboard.tsx`, `activity-table.tsx`, `listing-pages.tsx`, `lucide-react`, `dialog.tsx`, `actions/orders.ts`, `blog-index.tsx`, `(site)/layout.tsx`, `admin-sidebar.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._