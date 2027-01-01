# Graph Report - vehiivexusedcars  (2027-01-01)

## Corpus Check
- 302 files · ~897,636 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .csv 6, (none) 2, .example 1)

## Summary
- 1724 nodes · 5099 edges · 79 communities (68 shown, 11 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `11e911ce`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dialog.tsx
- requireAdmin
- leads/page.tsx
- crawl.mjs
- listingMetadata
- order-shared.ts
- admin.ts
- money
- server.js
- (site)/page.tsx
- tracking.ts
- import-shop.mjs
- dependencies
- (site)/[slug]/page.tsx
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
- Button
- admin-sidebar.tsx
- import-feed.mjs
- TabsListing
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
- (site)/layout.tsx
- catalog.ts
- scripts
- forms.ts
- eslint.config.mjs
- 06 · Data Model (V1)
- app/layout.tsx
- VehiiveX Used Cars
- AGENTS.md
- Shop import
- rebrand.mjs
- cn
- 09 · Security, SEO & Deployment
- compare-bikes/page.tsx
- shop.ts
- lucide-react
- { GET, POST }
- PageHero
- next.config.mjs
- import-turfcraft.mjs
- src_generated_prisma_client
- ColumnsListing
- seo.ts
- ref_node_fs
- 20261229090000_payment_kinds/migration.sql
- ModelsListing
- submission-form.tsx
- proxy.ts
- 11 · Delivery tracking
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
10. `08 · Project Tracker` - 34 edges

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

## Communities (79 total, 11 thin omitted)

### Community 0 - "dialog.tsx"
Cohesion: 0.17
Nodes (18): react, CommandMenu(), COMMANDS, SEARCHES, ConfirmDelete(), RemoveUpdate(), ConfirmDialog(), Intent (+10 more)

### Community 1 - "requireAdmin"
Cohesion: 0.07
Nodes (87): zod, FormState, blockedSchema, cartLineSchema, checkbox, checkoutSchema, confirmOrderSchema, countryList (+79 more)

### Community 2 - "leads/page.tsx"
Cohesion: 0.22
Nodes (34): fmt, LeadsPage(), STATUSES, TYPES, LocationsPage(), clock(), fmt, OrdersPage() (+26 more)

### Community 3 - "crawl.mjs"
Cohesion: 0.12
Nodes (42): args, bestImgSrc(), bgUrl(), bigOf(), browserPass(), CACHE, chain, clean() (+34 more)

### Community 4 - "listingMetadata"
Cohesion: 0.09
Nodes (29): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+21 more)

### Community 5 - "order-shared.ts"
Cohesion: 0.19
Nodes (14): AddToCart(), addWithAnimation(), productPhoto(), unavailable(), useLiveAvailability(), CartLine, flyToCart(), Availability (+6 more)

### Community 6 - "admin.ts"
Cohesion: 0.11
Nodes (44): NewLocationPage(), EditLocationPage(), fmt, OrderPage(), usd(), GET(), EditPagePage(), fmt (+36 more)

### Community 7 - "money"
Cohesion: 0.14
Nodes (31): CartPage(), CheckoutPage(), metadata, CartDrawer(), CartLines(), CartView(), CheckoutForm(), addLine() (+23 more)

### Community 8 - "server.js"
Cohesion: 0.33
Nodes (4): app, handle, http, next

### Community 9 - "(site)/page.tsx"
Cohesion: 0.07
Nodes (49): BODY_INTRO, CarsForSale(), Group(), metadata, MILES, one(), PRICES, Query (+41 more)

### Community 10 - "tracking.ts"
Cohesion: 0.05
Nodes (56): leaflet@^1.9.4, leaflet, clock(), day, metadata, Missing(), Result(), TrackResultPage() (+48 more)

### Community 11 - "import-shop.mjs"
Cohesion: 0.08
Nodes (19): RFC-4180, ALLOWED, BRANDS, cleanHtml(), counts, files, jobs, notes (+11 more)

### Community 12 - "dependencies"
Cohesion: 0.06
Nodes (33): dependencies, chart.js@^4.6.3, class-variance-authority@^0.7.1, clsx@^2.1.1, d3-brush@^3.0.1, d3-hierarchy@^3.1.3, d3-selection@^3.0.1, @hookform/resolvers@^7.0.20 (+25 more)

### Community 13 - "(site)/[slug]/page.tsx"
Cohesion: 0.14
Nodes (21): generateMetadata(), BANNERS, FlatSlugPage(), generateMetadata(), AboutIntro(), POINTS, MissionVision(), STATEMENTS (+13 more)

### Community 14 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 15 - "devDependencies"
Cohesion: 0.06
Nodes (49): @prisma/client@^7.10.1, devDependencies, cheerio@^1.2.0, playwright-core@^1.66.0, sanitize-html@^2.18.2, sharp@^0.35.6, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3 (+41 more)

### Community 16 - "configuration.ts"
Cohesion: 0.15
Nodes (22): Configurator(), OptionField(), subscribe(), useCouponsActive(), getProduct(), optionsTotal(), visibleGroups(), COUPON_END (+14 more)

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
Cohesion: 0.06
Nodes (33): 08 · Project Tracker, 2026-12-16: cart, orders and manual payment (project owner decision), 2026-12-16: header, menus and footer redesign (requested by the project owner), 2026-12-16: reading layout and location phones (requested by the project owner), 2026-12-16: rebrand to Volta Crest (client decision), 2026-12-16: WordPress-style admin (requested by the project owner), 2026-12-28: rebrand to VehiiveX Used Cars (requested by the project owner), 2026-12-30: affiliate partner cars (UsedCars.com up to 250, Autotrader up to 100) (+25 more)

### Community 22 - "V1 — Public site + dashboard (deadline Thu 2026-12-17)"
Cohesion: 0.11
Nodes (18): PARITY LOOP (append to every front-end prompt), prompt.md — Kickoff prompts, V1·0 — Database & tokens (≈45 min), V1·1 — Content crawl (≈90 min), V1·2 — Layout shell (≈60 min), V1·3 — Home page (≈90 min), V1·4 — Catalog pages (≈2 h), V1·5 — Locations & blog & content pages (≈2 h) (+10 more)

### Community 23 - "20261215162211_init/migration.sql"
Cohesion: 0.10
Nodes (31): "AdminUser", AdminUser_email_key, "Category", Category_slug_key, "Location", Location_slug_key, Location_state_idx, "Page" (+23 more)

### Community 24 - "db.ts"
Cohesion: 0.14
Nodes (24): GET(), dateFmt, metadata, OrderPage(), OrderView(), ProofForm(), globalForPrisma, detailRows() (+16 more)

### Community 25 - "validators.ts"
Cohesion: 0.06
Nodes (24): checkbox, ConfigurationInput, configurationSchema, coordsSchema, email, honeypot, hoursLines, href (+16 more)

### Community 26 - "02 · Site Map & Content Inventory"
Cohesion: 0.13
Nodes (14): 02 · Site Map & Content Inventory, Accessories, Blog, Cart products (/product/<slug>/), Commerce pages (V1 = stub, V2 = real), Contact facts (read from live pages), Content capture method, Content pages (+6 more)

### Community 27 - "10 · Orders & Checkout Spec (manual payment)"
Cohesion: 0.10
Nodes (19): 10 · Orders & Checkout Spec (manual payment), Acceptance, Before taking real money, Build order, Customer flow, Dashboard additions, Data model (additions), Emails (+11 more)

### Community 28 - "Button"
Cohesion: 0.20
Nodes (16): ImageField(), ImageListField(), Img, Thumb(), Choice, Group, OptionsEditor(), reorder() (+8 more)

### Community 29 - "admin-sidebar.tsx"
Cohesion: 0.06
Nodes (57): bcryptjs@^3.0.3, next-auth@^5.0.0-beta.32, bcryptjs, next-auth, FEATURES, LoginPage(), metadata, SkipIfSignedIn() (+49 more)

### Community 30 - "import-feed.mjs"
Cohesion: 0.27
Nodes (12): escape(), https(), int(), main(), paragraphs(), parseCsv(), PARTNERS, RENAME (+4 more)

### Community 31 - "TabsListing"
Cohesion: 0.20
Nodes (10): generateMetadata(), Page(), generateMetadata(), Page(), TabsListing(), getHome(), getTabs(), Home (+2 more)

### Community 32 - "dashboard.tsx"
Cohesion: 0.06
Nodes (85): d3-array@^3.2.5, d3-scale@^4.0.3, d3-shape@^3.2.1, chart.js, d3-array, d3-scale, d3-shape, Overview() (+77 more)

### Community 33 - "01 · Project Overview"
Cohesion: 0.20
Nodes (9): 01 · Project Overview, Deadline, Out of scope for V1, Parity requirement, Scope split, Source facts (from the live-site audit, 2026-12-15), Success criteria (V1), What (+1 more)

### Community 34 - "product/[slug]/page.tsx"
Cohesion: 0.14
Nodes (24): metadata, generateMetadata(), jsonLd(), meta(), ProductPage(), sheetExists(), stripHtml(), unit() (+16 more)

### Community 35 - "InventoryListing"
Cohesion: 0.27
Nodes (7): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), InventoryListing()

### Community 36 - "listing-pages.tsx"
Cohesion: 0.18
Nodes (12): generateStaticParams(), CardGrid(), CompareBuilder(), CompareColumn(), swatchesBySlug(), ProductCard(), Props, Props (+4 more)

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

### Community 43 - "(site)/layout.tsx"
Cohesion: 0.17
Nodes (15): Announcement(), SiteLayout(), AnnouncementBar(), subscribe(), TypedTitle(), direction(), FROM, ScrollReveal() (+7 more)

### Community 44 - "catalog.ts"
Cohesion: 0.16
Nodes (17): Decisions, build(), Crawl, CrawlOption, fromCrawl(), fromRow(), mapOptions(), parseBodyTabs() (+9 more)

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

### Community 49 - "app/layout.tsx"
Cohesion: 0.14
Nodes (9): archivo, barlow, inter, metadata, openSans, roboto, viewport, SITE_URL (+1 more)

### Community 50 - "VehiiveX Used Cars"
Cohesion: 0.50
Nodes (3): Deploy, Run locally, VehiiveX Used Cars

### Community 53 - "rebrand.mjs"
Cohesion: 0.18
Nodes (9): noPhones(), NUM, PHONE, PHONE_RULES, rebrand(), RULES, SKIP_KEYS, TEL (+1 more)

### Community 54 - "cn"
Cohesion: 0.10
Nodes (36): radix-ui@^1.8.4, class-variance-authority, radix-ui, PaymentsPage(), StatCard(), STATUS, StatusBadge(), Accordion() (+28 more)

### Community 55 - "09 · Security, SEO & Deployment"
Cohesion: 0.25
Nodes (7): 09 · Security, SEO & Deployment, Backups & recovery, Deployment, Monitoring (minimal), Performance budget, Security checklist (V1 gate), SEO preservation

### Community 56 - "compare-bikes/page.tsx"
Cohesion: 0.31
Nodes (8): GROUPS, metadata, Page(), BikeCompare(), CompareBike, BIKE_SPECS, bikeSpecs(), text()

### Community 57 - "shop.ts"
Cohesion: 0.14
Nodes (15): postJsonLd(), PostView(), Post, longDate(), closest(), STOP, words(), card() (+7 more)

### Community 58 - "lucide-react"
Cohesion: 0.11
Nodes (28): lucide-react, ALL, CategoryPage(), generateMetadata(), lookup(), one(), Query, Results() (+20 more)

### Community 61 - "PageHero"
Cohesion: 0.29
Nodes (7): GUIDES, metadata, Research(), metadata, SellMyCar(), STEPS, PageHero()

### Community 62 - "next.config.mjs"
Cohesion: 0.25
Nodes (6): csp, feedHosts, nextConfig, partnerHosts, securityHeaders, REDIRECTS

### Community 64 - "import-turfcraft.mjs"
Cohesion: 0.16
Nodes (16): ACRONYMS, counts, esc(), FRESH, get(), inline(), nameOf(), notes (+8 more)

### Community 65 - "src_generated_prisma_client"
Cohesion: 0.53
Nodes (4): cell(), GET(), leadFilters(), leadFilterSchema

### Community 66 - "ColumnsListing"
Cohesion: 0.21
Nodes (9): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+1 more)

### Community 67 - "seo.ts"
Cohesion: 0.09
Nodes (40): next, BlogPage(), metadata, BlogPageN(), generateStaticParams(), LocationsPage(), titleCase(), generateMetadata() (+32 more)

### Community 68 - "ref_node_fs"
Cohesion: 0.33
Nodes (4): @neondatabase/serverless@^1.2.2, @neondatabase/serverless, dirs, pool

### Community 70 - "ModelsListing"
Cohesion: 0.24
Nodes (7): generateMetadata(), Page(), ModelsListing(), ModelsCompare(), Breadcrumb(), PageTitle(), ModelCard

### Community 71 - "submission-form.tsx"
Cohesion: 0.25
Nodes (7): SubmissionForm(), Field, FormKey, FORMS, person, zip, idle

### Community 77 - "11 · Delivery tracking"
Cohesion: 0.29
Nodes (6): 11 · Delivery tracking, Not included, Outside services (no keys), Pages, Principles, Rules

### Community 80 - "cart-link.tsx"
Cohesion: 0.70
Nodes (3): CartLink(), CartIcon(), cartCount()

## Knowledge Gaps
- **2 isolated node(s):** `RFC-4180`, `{ GET, POST }`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 519 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `seo.ts` to `dialog.tsx`, `requireAdmin`, `leads/page.tsx`, `admin.ts`, `money`, `server.js`, `(site)/page.tsx`, `tracking.ts`, `dependencies`, `(site)/[slug]/page.tsx`, `devDependencies`, `listings.ts`, `db.ts`, `Button`, `admin-sidebar.tsx`, `TabsListing`, `dashboard.tsx`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `(site)/layout.tsx`, `catalog.ts`, `app/layout.tsx`, `cn`, `compare-bikes/page.tsx`, `shop.ts`, `lucide-react`, `PageHero`, `ModelsListing`, `proxy.ts`, `cart-link.tsx`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `requireAdmin()` (e.g. with `Day 2 · Wednesday` and `Security checklist (V1 gate)`) actually correct?**
  _`requireAdmin()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `{ GET, POST }` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `requireAdmin` be split into smaller, more focused modules?**
  _Cohesion score 0.06683124669370481 - nodes in this community are weakly interconnected._
- **Why does `react` connect `dialog.tsx` to `leads/page.tsx`, `order-shared.ts`, `admin.ts`, `money`, `(site)/page.tsx`, `tracking.ts`, `dependencies`, `devDependencies`, `configuration.ts`, `db.ts`, `Button`, `admin-sidebar.tsx`, `dashboard.tsx`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `(site)/layout.tsx`, `cn`, `compare-bikes/page.tsx`, `lucide-react`, `seo.ts`, `ModelsListing`, `submission-form.tsx`, `cart-link.tsx`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `crawl.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.12173913043478261 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `dialog.tsx`, `dashboard.tsx`, `product/[slug]/page.tsx`, `seo.ts`, `listing-pages.tsx`, `order-shared.ts`, `admin.ts`, `(site)/page.tsx`, `tracking.ts`, `(site)/layout.tsx`, `dependencies`, `(site)/[slug]/page.tsx`, `devDependencies`, `faq-list.tsx`, `cn`, `Button`, `admin-sidebar.tsx`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._