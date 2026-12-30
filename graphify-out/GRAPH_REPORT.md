# Graph Report - vehiivexusedcars  (2026-12-30)

## Corpus Check
- 295 files · ~865,266 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .csv 6, (none) 2, .example 1)

## Summary
- 1670 nodes · 4922 edges · 86 communities (76 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 32 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `87f422cb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [token]/page.tsx
- requireAdmin
- cn
- crawl.mjs
- listingMetadata
- money
- cn
- SITE_EMAIL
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
- lucide-react
- README.md
- AGENTS.md
- Shop import
- configuration.ts
- configurator.tsx
- listing-pages.tsx
- shop.ts
- (site)/[slug]/page.tsx
- { GET, POST }
- next.config.ts
- server.js
- react
- import-feed.mjs
- 09 · Security, SEO & Deployment
- content.ts
- dashboard-data.ts
- 20261229090000_payment_kinds/migration.sql
- SiteForm
- configurator.tsx
- login/page.tsx
- activity-table.tsx
- rebrand.mjs
- ref_server_only
- 11 · Delivery tracking
- ref_node_fs
- heatmap.tsx
- submission-form.tsx
- prisma
- ref_server_only
- feeds/README.md
- post-view.tsx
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
- `Decisions` --references--> `build()`  [INFERRED]
  docs/08-project-tracker.md → src/lib/catalog.ts
- `V1·8 log (release engineer, 2026-12-15/16)` --references--> `submitConfiguration()`  [INFERRED]
  docs/08-project-tracker.md → src/server/actions/configuration.ts
- `10 · Orders & Checkout Spec (manual payment)` --references--> `liveAvailability()`  [INFERRED]
  docs/10-orders-checkout-spec.md → src/server/actions/orders.ts
- `Security checklist (V1 gate)` --references--> `requireAdmin()`  [INFERRED]
  docs/09-security-and-deploy.md → src/server/admin.ts

## Import Cycles
- None detected.

## Communities (86 total, 10 thin omitted)

### Community 0 - "[token]/page.tsx"
Cohesion: 0.26
Nodes (11): dateFmt, metadata, OrderPage(), OrderView(), CopyButton(), ProofForm(), detailRows(), sniff() (+3 more)

### Community 1 - "requireAdmin"
Cohesion: 0.06
Nodes (91): zod, FormState, blockedSchema, cartLineSchema, checkbox, checkoutSchema, confirmOrderSchema, countryList (+83 more)

### Community 2 - "cn"
Cohesion: 0.23
Nodes (12): radix-ui, Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), Tabs(), TabsContent(), TabsList() (+4 more)

### Community 3 - "crawl.mjs"
Cohesion: 0.10
Nodes (46): args, bestImgSrc(), bgUrl(), bigOf(), browserPass(), CACHE, chain, clean() (+38 more)

### Community 4 - "listingMetadata"
Cohesion: 0.09
Nodes (29): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+21 more)

### Community 5 - "money"
Cohesion: 0.12
Nodes (26): CarsForSale(), Group(), metadata, MILES, one(), PRICES, Query, Results() (+18 more)

### Community 6 - "cn"
Cohesion: 0.06
Nodes (114): class-variance-authority, fmt, LeadsPage(), STATUSES, TYPES, NewLocationPage(), LocationsPage(), EditLocationPage() (+106 more)

### Community 7 - "SITE_EMAIL"
Cohesion: 0.33
Nodes (7): QuoteLanding(), CouponOnly(), subscribe(), useCouponsActive(), SITE_EMAIL, COUPON_END, couponsActive()

### Community 8 - "sitemap.ts"
Cohesion: 0.21
Nodes (13): BlogPage(), metadata, BlogPageN(), generateStaticParams(), generateStaticParams(), LISTINGS, sitemap(), BlogIndex() (+5 more)

### Community 9 - "(site)/page.tsx"
Cohesion: 0.12
Nodes (20): BODY_TABS, CarSection(), HERO_SLIDES, Home(), MakeGrid(), metadata, ModelGrid(), MORE_MAKES (+12 more)

### Community 10 - "tracking.ts"
Cohesion: 0.05
Nodes (57): leaflet@^1.9.4, leaflet, clock(), day, metadata, Missing(), Result(), TrackResultPage() (+49 more)

### Community 11 - "import-shop.mjs"
Cohesion: 0.08
Nodes (19): RFC-4180, ALLOWED, BRANDS, cleanHtml(), counts, files, jobs, notes (+11 more)

### Community 12 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, chart.js@^4.6.3, class-variance-authority@^0.7.1, clsx@^2.1.1, d3-array@^3.2.5, d3-brush@^3.0.1, d3-hierarchy@^3.1.3, d3-scale@^4.0.3 (+31 more)

### Community 13 - "Pill"
Cohesion: 0.20
Nodes (11): generateMetadata(), LocationsPage(), titleCase(), Pill(), Props, FinderStore, km(), LocationsFinder() (+3 more)

### Community 14 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 15 - "devDependencies"
Cohesion: 0.07
Nodes (42): devDependencies, cheerio@^1.2.0, playwright-core@^1.66.0, sanitize-html@^2.18.2, sharp@^0.35.6, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, @types/d3-array@^3.2.2 (+34 more)

### Community 16 - "catalog-types.ts"
Cohesion: 0.16
Nodes (18): build(), Crawl, CrawlOption, fromCrawl(), fromRow(), mapOptions(), parseBodyTabs(), parseInventoryPrice() (+10 more)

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
Nodes (31): 08 · Project Tracker, 2026-12-16: cart, orders and manual payment (project owner decision), 2026-12-16: header, menus and footer redesign (requested by the project owner), 2026-12-16: reading layout and location phones (requested by the project owner), 2026-12-16: rebrand to Volta Crest (client decision), 2026-12-16: WordPress-style admin (requested by the project owner), 2026-12-28: rebrand to VehiiveX Used Cars (requested by the project owner), 2026-12-30: affiliate partner cars (UsedCars.com up to 250, Autotrader up to 100) (+23 more)

### Community 22 - "V1 — Public site + dashboard (deadline Thu 2026-12-17)"
Cohesion: 0.11
Nodes (18): PARITY LOOP (append to every front-end prompt), prompt.md — Kickoff prompts, V1·0 — Database & tokens (≈45 min), V1·1 — Content crawl (≈90 min), V1·2 — Layout shell (≈60 min), V1·3 — Home page (≈90 min), V1·4 — Catalog pages (≈2 h), V1·5 — Locations & blog & content pages (≈2 h) (+10 more)

### Community 23 - "20261215162211_init/migration.sql"
Cohesion: 0.10
Nodes (31): "AdminUser", AdminUser_email_key, "Category", Category_slug_key, "Location", Location_slug_key, Location_state_idx, "Page" (+23 more)

### Community 24 - "actions/orders.ts"
Cohesion: 0.14
Nodes (22): CheckoutPage(), metadata, optionsTotal(), visibleGroups(), COUNTRY_CODES, DEPOSIT_PERCENT, depositFor(), HOLD_HOURS (+14 more)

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
Cohesion: 0.13
Nodes (12): next, archivo, barlow, inter, metadata, openSans, roboto, viewport (+4 more)

### Community 30 - "[category]/page.tsx"
Cohesion: 0.13
Nodes (19): ALL, CategoryPage(), generateMetadata(), lookup(), one(), Query, Results(), SORT (+11 more)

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
Nodes (15): generateMetadata(), generateStaticParams(), jsonLd(), ProductPage(), stripHtml(), videoId(), Props, VideoLoader() (+7 more)

### Community 35 - "InventoryListing"
Cohesion: 0.27
Nodes (7): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), InventoryListing()

### Community 36 - "listing-pages.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), CardGrid(), CompareBuilder() (+13 more)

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
Cohesion: 0.22
Nodes (22): CartPage(), CartDrawer(), CartLines(), CartView(), CheckoutForm(), addLine(), CartLine, cartTotal() (+14 more)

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

### Community 49 - "lucide-react"
Cohesion: 0.06
Nodes (62): lucide-react, metadata, PanelLayout(), Skeleton(), Announcement(), SiteLayout(), Badges, Brand() (+54 more)

### Community 50 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 53 - "configuration.ts"
Cohesion: 0.29
Nodes (10): findStoreByCoords(), findStoreByZip(), pick(), SubmitResult, getStores(), km(), nearestByCoords(), nearestByZip() (+2 more)

### Community 55 - "configurator.tsx"
Cohesion: 0.24
Nodes (15): AddToCart(), addWithAnimation(), productPhoto(), unavailable(), useLiveAvailability(), Configurator(), Intent, OptionField() (+7 more)

### Community 56 - "listing-pages.tsx"
Cohesion: 0.19
Nodes (10): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+2 more)

### Community 57 - "shop.ts"
Cohesion: 0.15
Nodes (16): GROUPS, metadata, Page(), BikeCompare(), CompareBike, BIKE_SPECS, bikeSpecs(), text() (+8 more)

### Community 58 - "(site)/[slug]/page.tsx"
Cohesion: 0.26
Nodes (10): BANNERS, FlatSlugPage(), generateMetadata(), AboutIntro(), POINTS, MissionVision(), STATEMENTS, VALUES (+2 more)

### Community 61 - "next.config.ts"
Cohesion: 0.25
Nodes (6): csp, feedHosts, nextConfig, partnerHosts, securityHeaders, REDIRECTS

### Community 62 - "server.js"
Cohesion: 0.33
Nodes (4): app, handle, http, next

### Community 64 - "react"
Cohesion: 0.16
Nodes (9): d3-array, d3-scale, d3-shape, react, KpiTile(), Spark(), RangeBrush(), Node (+1 more)

### Community 65 - "import-feed.mjs"
Cohesion: 0.29
Nodes (11): escape(), https(), int(), main(), paragraphs(), parseCsv(), PARTNERS, RENAME (+3 more)

### Community 66 - "09 · Security, SEO & Deployment"
Cohesion: 0.25
Nodes (7): 09 · Security, SEO & Deployment, Backups & recovery, Deployment, Monitoring (minimal), Performance budget, Security checklist (V1 gate), SEO preservation

### Community 67 - "content.ts"
Cohesion: 0.16
Nodes (19): generateMetadata(), generateStaticParams(), LocationPage(), resolve(), cityJsonLd(), CityView(), DAYS, SCHEMA_DAY (+11 more)

### Community 68 - "dashboard-data.ts"
Cohesion: 0.20
Nodes (10): Overview(), clockParts, dashboardData(), dayKey, GROUPS, WEEKDAYS, CategoryStock, DashboardData (+2 more)

### Community 70 - "SiteForm"
Cohesion: 0.27
Nodes (8): GUIDES, metadata, Research(), metadata, SellMyCar(), STEPS, SiteForm(), PageHero()

### Community 71 - "configurator.tsx"
Cohesion: 0.33
Nodes (15): CommandMenu(), COMMANDS, SEARCHES, ConfirmDelete(), RemoveUpdate(), ConfirmDialog(), Dialog(), DialogContent() (+7 more)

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

### Community 78 - "ref_node_fs"
Cohesion: 0.33
Nodes (4): @neondatabase/serverless@^1.2.2, @neondatabase/serverless, dirs, pool

### Community 79 - "heatmap.tsx"
Cohesion: 0.40
Nodes (5): clock(), DAYS, Heatmap(), SLOTS, Filters

### Community 80 - "submission-form.tsx"
Cohesion: 0.25
Nodes (7): SubmissionForm(), Field, FormKey, FORMS, person, zip, idle

### Community 82 - "ref_server_only"
Cohesion: 0.32
Nodes (5): getHome(), getTabs(), Home, HomeCard, isHome()

### Community 84 - "post-view.tsx"
Cohesion: 0.53
Nodes (4): postJsonLd(), PostView(), Post, longDate()

### Community 85 - "response-gauge.tsx"
Cohesion: 0.70
Nodes (4): angle, ResponseGauge(), ring, TICKS

## Knowledge Gaps
- **2 isolated node(s):** `RFC-4180`, `{ GET, POST }`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 501 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `brand.ts` to `[token]/page.tsx`, `requireAdmin`, `money`, `cn`, `sitemap.ts`, `(site)/page.tsx`, `tracking.ts`, `dependencies`, `Pill`, `devDependencies`, `catalog-types.ts`, `listings.ts`, `actions/orders.ts`, `[category]/page.tsx`, `dashboard.tsx`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `cart-drawer.tsx`, `lucide-react`, `configurator.tsx`, `shop.ts`, `(site)/[slug]/page.tsx`, `server.js`, `react`, `content.ts`, `SiteForm`, `configurator.tsx`, `login/page.tsx`, `activity-table.tsx`, `ref_server_only`, `post-view.tsx`, `response-gauge.tsx`?**
  _High betweenness centrality (0.212) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `requireAdmin()` (e.g. with `Day 2 · Wednesday` and `Security checklist (V1 gate)`) actually correct?**
  _`requireAdmin()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `{ GET, POST }` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `requireAdmin` be split into smaller, more focused modules?**
  _Cohesion score 0.06486486486486487 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `[token]/page.tsx`, `cn`, `money`, `cn`, `SITE_EMAIL`, `(site)/page.tsx`, `tracking.ts`, `dependencies`, `Pill`, `devDependencies`, `actions/orders.ts`, `[category]/page.tsx`, `trend-chart.tsx`, `dashboard.tsx`, `product/[slug]/page.tsx`, `listing-pages.tsx`, `cart-drawer.tsx`, `lucide-react`, `configurator.tsx`, `shop.ts`, `configurator.tsx`, `login/page.tsx`, `activity-table.tsx`, `heatmap.tsx`, `submission-form.tsx`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._
- **Should `crawl.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.10030165912518854 - nodes in this community are weakly interconnected._
- **Why does `requireAdmin()` connect `requireAdmin` to `09 · Security, SEO & Deployment`, `crawl.mjs`, `dashboard-data.ts`, `cn`, `ref_server_only`, `lucide-react`, `08 · Project Tracker`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._