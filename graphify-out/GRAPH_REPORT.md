# Graph Report - vehiivexusedcars  (2026-12-29)

## Corpus Check
- 273 files · ~830,750 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .csv 4, (none) 2, .example 1)

## Summary
- 1516 nodes · 4398 edges · 75 communities (68 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 31 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b784544`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- posts.ts
- payment-methods.ts
- content.ts
- crawl.mjs
- listingMetadata
- money
- cn
- configurator.tsx
- ModelsListing
- (site)/page.tsx
- forms.ts
- import-shop.mjs
- dependencies
- shop.ts
- components.json
- devDependencies
- admin/orders.ts
- seed.ts
- faq-list.tsx
- listings.ts
- compilerOptions
- 08 · Project Tracker
- V1 — Public site + dashboard (deadline Thu 2026-12-17)
- 20261215162211_init/migration.sql
- cn
- validators.ts
- 02 · Site Map & Content Inventory
- 10 · Orders & Checkout Spec (manual payment)
- overrides
- brand.ts
- [category]/page.tsx
- next
- dashboard-math.ts
- 01 · Project Overview
- actions/orders.ts
- InventoryListing
- listing-pages.tsx
- CLAUDE.md — golfcarts.com rebuild (voltacrest)
- 05 · Design System & Parity Protocol
- Crawl report
- 03 · Architecture
- 07 · Dashboard Spec (V1)
- 04 · Tech Stack
- trend-chart.tsx
- product/[slug]/page.tsx
- scripts
- dialog.tsx
- eslint.config.mjs
- 06 · Data Model (V1)
- ref_node_fs
- README.md
- AGENTS.md
- Shop import
- configuration.ts
- cart.ts
- listing-pages.tsx
- payment-methods.ts
- compare-bikes/page.tsx
- { GET, POST }
- next.config.ts
- server.js
- src/auth.ts
- export/route.ts
- 09 · Security, SEO & Deployment
- heatmap.tsx
- requireAdmin
- 20261229090000_payment_kinds/migration.sql
- brand.ts
- dashboard.tsx
- activity-table.tsx
- login/page.tsx
- products.ts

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
- `Security checklist (V1 gate)` --references--> `requireAdmin()`  [INFERRED]
  docs/09-security-and-deploy.md → src/server/admin.ts
- `Decisions` --references--> `submitConfiguration()`  [INFERRED]
  docs/08-project-tracker.md → src/server/actions/configuration.ts
- `Security checklist (V1 gate)` --references--> `submitConfiguration()`  [INFERRED]
  docs/09-security-and-deploy.md → src/server/actions/configuration.ts

## Import Cycles
- None detected.

## Communities (75 total, 7 thin omitted)

### Community 0 - "posts.ts"
Cohesion: 0.43
Nodes (6): postSchema, deletePost(), idSchema, refresh(), savePost(), setPostPublished()

### Community 1 - "payment-methods.ts"
Cohesion: 0.12
Nodes (15): zod, blockedSchema, cartLineSchema, checkbox, checkoutSchema, confirmOrderSchema, countryList, deliveryFeeSchema (+7 more)

### Community 2 - "content.ts"
Cohesion: 0.06
Nodes (54): leaflet@^1.9.4, leaflet, BlogPage(), metadata, BlogPageN(), generateStaticParams(), generateMetadata(), LocationsPage() (+46 more)

### Community 3 - "crawl.mjs"
Cohesion: 0.12
Nodes (42): args, bestImgSrc(), bgUrl(), bigOf(), browserPass(), CACHE, chain, clean() (+34 more)

### Community 4 - "listingMetadata"
Cohesion: 0.09
Nodes (29): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+21 more)

### Community 5 - "money"
Cohesion: 0.16
Nodes (19): CarsForSale(), Group(), metadata, MILES, one(), PRICES, Query, Results() (+11 more)

### Community 6 - "cn"
Cohesion: 0.07
Nodes (92): fmt, LeadsPage(), STATUSES, TYPES, NewLocationPage(), LocationsPage(), EditLocationPage(), fmt (+84 more)

### Community 7 - "configurator.tsx"
Cohesion: 0.13
Nodes (28): AddToCart(), addWithAnimation(), productPhoto(), unavailable(), useLiveAvailability(), Configurator(), Intent, OptionField() (+20 more)

### Community 8 - "ModelsListing"
Cohesion: 0.24
Nodes (7): generateMetadata(), Page(), ModelsListing(), ModelsCompare(), Breadcrumb(), PageTitle(), ModelCard

### Community 9 - "(site)/page.tsx"
Cohesion: 0.11
Nodes (22): BODY_TABS, CarSection(), HERO_SLIDES, Home(), MakeGrid(), metadata, ModelGrid(), MORE_MAKES (+14 more)

### Community 10 - "forms.ts"
Cohesion: 0.12
Nodes (22): ACTIONS, SubmissionForm(), Field, FormKey, FORMS, person, zip, idle (+14 more)

### Community 11 - "import-shop.mjs"
Cohesion: 0.06
Nodes (28): RFC-4180, ALLOWED, BRANDS, cleanHtml(), counts, files, jobs, notes (+20 more)

### Community 12 - "dependencies"
Cohesion: 0.06
Nodes (36): dependencies, chart.js@^4.6.3, class-variance-authority@^0.7.1, clsx@^2.1.1, d3-array@^3.2.5, d3-brush@^3.0.1, d3-hierarchy@^3.1.3, d3-scale@^4.0.3 (+28 more)

### Community 13 - "shop.ts"
Cohesion: 0.22
Nodes (11): CarAttrs, FUEL_TYPES, card(), fromJson(), fromRow(), getShopCards(), getShopItems(), itemsJson (+3 more)

### Community 14 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 15 - "devDependencies"
Cohesion: 0.06
Nodes (44): devDependencies, cheerio@^1.2.0, playwright-core@^1.66.0, prisma@^7.10.1, sanitize-html@^2.18.2, sharp@^0.35.6, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3 (+36 more)

### Community 16 - "admin/orders.ts"
Cohesion: 0.44
Nodes (12): confirmOrder(), expire(), explain(), MOVE_MAIL, moveOrder(), oneOffItems(), Refused, reviewProof() (+4 more)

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
Cohesion: 0.05
Nodes (41): 08 · Project Tracker, 2026-12-16: cart, orders and manual payment (project owner decision), 2026-12-16: header, menus and footer redesign (requested by the project owner), 2026-12-16: reading layout and location phones (requested by the project owner), 2026-12-16: rebrand to Volta Crest (client decision), 2026-12-16: WordPress-style admin (requested by the project owner), 2026-12-28: rebrand to VehiiveX Used Cars (requested by the project owner), About, mission, vision and company photos (2026-12-29) (+33 more)

### Community 22 - "V1 — Public site + dashboard (deadline Thu 2026-12-17)"
Cohesion: 0.11
Nodes (18): PARITY LOOP (append to every front-end prompt), prompt.md — Kickoff prompts, V1·0 — Database & tokens (≈45 min), V1·1 — Content crawl (≈90 min), V1·2 — Layout shell (≈60 min), V1·3 — Home page (≈90 min), V1·4 — Catalog pages (≈2 h), V1·5 — Locations & blog & content pages (≈2 h) (+10 more)

### Community 23 - "20261215162211_init/migration.sql"
Cohesion: 0.12
Nodes (25): "AdminUser", AdminUser_email_key, "Category", Category_slug_key, "Location", Location_slug_key, Location_state_idx, "Page" (+17 more)

### Community 24 - "cn"
Cohesion: 0.13
Nodes (16): class-variance-authority, radix-ui, react, Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), badgeVariants (+8 more)

### Community 25 - "validators.ts"
Cohesion: 0.07
Nodes (21): checkbox, ConfigurationInput, configurationSchema, coordsSchema, email, honeypot, hoursLines, href (+13 more)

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
Cohesion: 0.14
Nodes (11): archivo, barlow, inter, metadata, openSans, roboto, viewport, QuoteLanding() (+3 more)

### Community 30 - "[category]/page.tsx"
Cohesion: 0.16
Nodes (15): ALL, CategoryPage(), generateMetadata(), lookup(), one(), Query, Results(), SORT (+7 more)

### Community 31 - "next"
Cohesion: 0.16
Nodes (14): next, GUIDES, metadata, Research(), metadata, SellMyCar(), STEPS, metadata (+6 more)

### Community 32 - "dashboard-math.ts"
Cohesion: 0.10
Nodes (27): RangeBrush(), useWidth(), clockParts, dayKey, GROUPS, WEEKDAYS, Bucket, buckets() (+19 more)

### Community 33 - "01 · Project Overview"
Cohesion: 0.20
Nodes (9): 01 · Project Overview, Deadline, Out of scope for V1, Parity requirement, Scope split, Source facts (from the live-site audit, 2026-12-15), Success criteria (V1), What (+1 more)

### Community 34 - "actions/orders.ts"
Cohesion: 0.12
Nodes (26): GET(), dateFmt, metadata, OrderPage(), OrderView(), CopyButton(), ProofForm(), countryName() (+18 more)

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

### Community 43 - "trend-chart.tsx"
Cohesion: 0.26
Nodes (14): chart.js, BarPanel(), ChartCanvas(), crosshair, INK, SERIES, tooltipStyle, LEAD_TYPES (+6 more)

### Community 44 - "product/[slug]/page.tsx"
Cohesion: 0.15
Nodes (24): lucide-react, generateMetadata(), generateStaticParams(), jsonLd(), ProductPage(), stripHtml(), videoId(), CarDetail() (+16 more)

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

### Community 49 - "ref_node_fs"
Cohesion: 0.33
Nodes (4): @neondatabase/serverless@^1.2.2, @neondatabase/serverless, dirs, pool

### Community 50 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 53 - "configuration.ts"
Cohesion: 0.29
Nodes (10): findStoreByCoords(), findStoreByZip(), pick(), SubmitResult, getStores(), km(), nearestByCoords(), nearestByZip() (+2 more)

### Community 55 - "cart.ts"
Cohesion: 0.07
Nodes (60): metadata, PanelLayout(), Skeleton(), CartPage(), metadata, CheckoutPage(), metadata, Badges (+52 more)

### Community 56 - "listing-pages.tsx"
Cohesion: 0.19
Nodes (10): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+2 more)

### Community 57 - "payment-methods.ts"
Cohesion: 0.35
Nodes (14): FormState, updateLead(), savePage(), addPaymentMethod(), alertOwner(), expire(), qrType(), saveBlockedCountries() (+6 more)

### Community 58 - "compare-bikes/page.tsx"
Cohesion: 0.31
Nodes (8): GROUPS, metadata, Page(), BikeCompare(), CompareBike, BIKE_SPECS, bikeSpecs(), text()

### Community 61 - "next.config.ts"
Cohesion: 0.33
Nodes (4): csp, nextConfig, securityHeaders, REDIRECTS

### Community 62 - "server.js"
Cohesion: 0.33
Nodes (4): app, handle, http, next

### Community 64 - "src/auth.ts"
Cohesion: 0.17
Nodes (13): bcryptjs@^3.0.3, next-auth@^5.0.0-beta.32, bcryptjs, next-auth, auth, credentials, handlers, signIn (+5 more)

### Community 65 - "export/route.ts"
Cohesion: 0.43
Nodes (4): cell(), GET(), leadFilters(), leadFilterSchema

### Community 66 - "09 · Security, SEO & Deployment"
Cohesion: 0.25
Nodes (7): 09 · Security, SEO & Deployment, Backups & recovery, Deployment, Monitoring (minimal), Performance budget, Security checklist (V1 gate), SEO preservation

### Community 67 - "heatmap.tsx"
Cohesion: 0.16
Nodes (15): d3-shape@^3.2.1, d3-array, d3-scale, d3-shape, clock(), DAYS, Heatmap(), SLOTS (+7 more)

### Community 68 - "requireAdmin"
Cohesion: 0.17
Nodes (17): GET(), EditPostPage(), NewProductPage(), DeletePost(), onChange(), db, locationSchema, deleteLocation() (+9 more)

### Community 70 - "brand.ts"
Cohesion: 0.09
Nodes (31): Announcement(), SiteLayout(), AnnouncementBar(), subscribe(), TypedTitle(), MegaMenu(), MegaPanel, direction() (+23 more)

### Community 71 - "dashboard.tsx"
Cohesion: 0.25
Nodes (15): Overview(), BANDS, Dashboard(), KPI_ICONS, lastDays(), PRESETS, Pipeline(), TrendChart() (+7 more)

### Community 72 - "activity-table.tsx"
Cohesion: 0.20
Nodes (12): ActivityTable(), cell(), Row, Sort, SortHead(), SortKey, toRows(), STAGES (+4 more)

### Community 73 - "login/page.tsx"
Cohesion: 0.27
Nodes (7): three@^0.187.0, three, FEATURES, LoginPage(), metadata, SkipIfSignedIn(), Speedometer()

### Community 74 - "products.ts"
Cohesion: 0.31
Nodes (8): clean(), options, productSchema, deleteProduct(), idSchema, refresh(), saveProduct(), setProductPublished()

## Knowledge Gaps
- **2 isolated node(s):** `RFC-4180`, `{ GET, POST }`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 452 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `posts.ts`, `content.ts`, `money`, `cn`, `configurator.tsx`, `ModelsListing`, `(site)/page.tsx`, `dependencies`, `shop.ts`, `devDependencies`, `admin/orders.ts`, `listings.ts`, `08 · Project Tracker`, `brand.ts`, `[category]/page.tsx`, `actions/orders.ts`, `listing-pages.tsx`, `trend-chart.tsx`, `product/[slug]/page.tsx`, `dialog.tsx`, `cart.ts`, `payment-methods.ts`, `compare-bikes/page.tsx`, `server.js`, `heatmap.tsx`, `requireAdmin`, `brand.ts`, `dashboard.tsx`, `activity-table.tsx`, `login/page.tsx`, `products.ts`?**
  _High betweenness centrality (0.245) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `requireAdmin()` (e.g. with `Day 2 · Wednesday` and `Security checklist (V1 gate)`) actually correct?**
  _`requireAdmin()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `{ GET, POST }` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `payment-methods.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Why does `react` connect `cn` to `content.ts`, `money`, `cn`, `configurator.tsx`, `ModelsListing`, `(site)/page.tsx`, `forms.ts`, `dependencies`, `devDependencies`, `[category]/page.tsx`, `dashboard-math.ts`, `actions/orders.ts`, `listing-pages.tsx`, `trend-chart.tsx`, `product/[slug]/page.tsx`, `dialog.tsx`, `cart.ts`, `compare-bikes/page.tsx`, `heatmap.tsx`, `requireAdmin`, `brand.ts`, `dashboard.tsx`, `activity-table.tsx`, `login/page.tsx`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Should `content.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05621621621621622 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `product/[slug]/page.tsx` to `content.ts`, `money`, `cn`, `configurator.tsx`, `(site)/page.tsx`, `dependencies`, `devDependencies`, `faq-list.tsx`, `cn`, `[category]/page.tsx`, `next`, `actions/orders.ts`, `listing-pages.tsx`, `trend-chart.tsx`, `dialog.tsx`, `cart.ts`, `heatmap.tsx`, `brand.ts`, `dashboard.tsx`, `activity-table.tsx`, `login/page.tsx`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._