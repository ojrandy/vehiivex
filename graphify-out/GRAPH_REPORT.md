# Graph Report - vehiivexusedcars  (2026-12-29)

## Corpus Check
- 253 files · ~820,057 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .csv 4, (none) 2, .example 1)

## Summary
- 1377 nodes · 3927 edges · 72 communities (66 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 30 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b77fed63`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- leads/page.tsx
- db.ts
- content.ts
- crawl.mjs
- listingMetadata
- money
- requireAdmin
- configurator.tsx
- listing-pages.tsx
- (site)/page.tsx
- forms.ts
- import-shop.mjs
- dependencies
- [category]/page.tsx
- components.json
- devDependencies
- react
- seed.ts
- faq-list.tsx
- listings.ts
- compilerOptions
- 08 · Project Tracker
- V1 — Public site + dashboard (deadline Thu 2026-12-17)
- 20261215162211_init/migration.sql
- site-header.tsx
- stores.ts
- 02 · Site Map & Content Inventory
- 10 · Orders & Checkout Spec (manual payment)
- overrides
- brand.ts
- rebrand.mjs
- 09 · Security, SEO & Deployment
- Button
- 01 · Project Overview
- [token]/page.tsx
- InventoryListing
- compare-bikes/page.tsx
- CLAUDE.md — golfcarts.com rebuild (voltacrest)
- 05 · Design System & Parity Protocol
- Crawl report
- 03 · Architecture
- 07 · Dashboard Spec (V1)
- 04 · Tech Stack
- city-view.tsx
- shop.ts
- scripts
- (panel)/page.tsx
- eslint.config.mjs
- 06 · Data Model (V1)
- ref_node_fs
- README.md
- AGENTS.md
- Shop import
- catalog-types.ts
- (site)/layout.tsx
- listing-pages.tsx
- cart.ts
- admin-sidebar.tsx
- { GET, POST }
- next.config.ts
- sheet.tsx
- src/auth.ts
- ref_server_only
- next
- dialog.tsx
- product-form.tsx
- db.ts
- coupon-gate.tsx
- home.ts

## God Nodes (most connected - your core abstractions)
1. `next` - 100 edges
2. `requireAdmin()` - 71 edges
3. `cn()` - 61 edges
4. `react` - 61 edges
5. `listingMetadata()` - 48 edges
6. `Button()` - 45 edges
7. `lucide-react` - 39 edges
8. `PageHeader()` - 35 edges
9. `money()` - 33 edges
10. `db` - 30 edges

## Surprising Connections (you probably didn't know these)
- `Day 2 · Wednesday` --references--> `requireAdmin()`  [INFERRED]
  docs/08-project-tracker.md → src/server/admin.ts
- `Decisions` --references--> `build()`  [INFERRED]
  docs/08-project-tracker.md → src/lib/catalog.ts
- `V1·8 log (release engineer, 2026-12-15/16)` --references--> `submitConfiguration()`  [INFERRED]
  docs/08-project-tracker.md → src/server/actions/configuration.ts
- `Security checklist (V1 gate)` --references--> `requireAdmin()`  [INFERRED]
  docs/09-security-and-deploy.md → src/server/admin.ts
- `Security checklist (V1 gate)` --references--> `submitConfiguration()`  [INFERRED]
  docs/09-security-and-deploy.md → src/server/actions/configuration.ts

## Import Cycles
- None detected.

## Communities (72 total, 6 thin omitted)

### Community 0 - "leads/page.tsx"
Cohesion: 0.24
Nodes (30): fmt, LeadsPage(), STATUSES, TYPES, LocationsPage(), clock(), fmt, OrdersPage() (+22 more)

### Community 1 - "db.ts"
Cohesion: 0.05
Nodes (80): zod, cell(), GET(), FormState, leadFilters(), blockedSchema, cartLineSchema, checkbox (+72 more)

### Community 2 - "content.ts"
Cohesion: 0.06
Nodes (49): leaflet@^1.9.4, leaflet, BlogPage(), metadata, BlogPageN(), generateStaticParams(), generateMetadata(), LocationsPage() (+41 more)

### Community 3 - "crawl.mjs"
Cohesion: 0.12
Nodes (42): args, bestImgSrc(), bgUrl(), bigOf(), browserPass(), CACHE, chain, clean() (+34 more)

### Community 4 - "listingMetadata"
Cohesion: 0.09
Nodes (29): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+21 more)

### Community 5 - "money"
Cohesion: 0.18
Nodes (19): CarsForSale(), Group(), metadata, MILES, one(), PRICES, Query, Results() (+11 more)

### Community 6 - "requireAdmin"
Cohesion: 0.15
Nodes (33): NewLocationPage(), EditLocationPage(), fmt, OrderPage(), usd(), GET(), EditPagePage(), NewPostPage() (+25 more)

### Community 7 - "configurator.tsx"
Cohesion: 0.15
Nodes (24): Decisions, V1·8 log (release engineer, 2026-12-15/16), addWithAnimation(), productPhoto(), unavailable(), useLiveAvailability(), Configurator(), Intent (+16 more)

### Community 8 - "listing-pages.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), CardGrid(), CompareBuilder() (+13 more)

### Community 9 - "(site)/page.tsx"
Cohesion: 0.10
Nodes (27): lucide-react, BODY_TABS, HERO_SLIDES, Home(), MakeGrid(), metadata, ModelGrid(), MORE_MAKES (+19 more)

### Community 10 - "forms.ts"
Cohesion: 0.12
Nodes (23): ACTIONS, FORM_BY_SLUG, SubmissionForm(), Field, FormKey, FORMS, person, zip (+15 more)

### Community 11 - "import-shop.mjs"
Cohesion: 0.08
Nodes (19): RFC-4180, ALLOWED, BRANDS, cleanHtml(), counts, files, jobs, notes (+11 more)

### Community 12 - "dependencies"
Cohesion: 0.07
Nodes (29): dependencies, chart.js@^4.6.3, clsx@^2.1.1, @hookform/resolvers@^7.0.20, lucide-react@^1.92.0, next@16.5.1, @prisma/client@^7.10.1, react@19.3.1 (+21 more)

### Community 13 - "[category]/page.tsx"
Cohesion: 0.17
Nodes (13): ALL, CategoryPage(), generateMetadata(), lookup(), one(), Query, Results(), SORT (+5 more)

### Community 14 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 15 - "devDependencies"
Cohesion: 0.08
Nodes (32): devDependencies, cheerio@^1.2.0, playwright-core@^1.66.0, prisma@^7.10.1, sanitize-html@^2.18.2, sharp@^0.35.6, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3 (+24 more)

### Community 16 - "react"
Cohesion: 0.10
Nodes (21): class-variance-authority@^0.7.1, radix-ui@^1.8.4, class-variance-authority, radix-ui, react, Accordion(), AccordionContent(), AccordionItem() (+13 more)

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
Cohesion: 0.08
Nodes (23): 08 · Project Tracker, 2026-12-16: cart, orders and manual payment (project owner decision), 2026-12-16: header, menus and footer redesign (requested by the project owner), 2026-12-16: reading layout and location phones (requested by the project owner), 2026-12-16: rebrand to Volta Crest (client decision), 2026-12-16: WordPress-style admin (requested by the project owner), 2026-12-28: rebrand to VehiiveX Used Cars (requested by the project owner), About, mission, vision and company photos (2026-12-29) (+15 more)

### Community 22 - "V1 — Public site + dashboard (deadline Thu 2026-12-17)"
Cohesion: 0.11
Nodes (18): PARITY LOOP (append to every front-end prompt), prompt.md — Kickoff prompts, V1·0 — Database & tokens (≈45 min), V1·1 — Content crawl (≈90 min), V1·2 — Layout shell (≈60 min), V1·3 — Home page (≈90 min), V1·4 — Catalog pages (≈2 h), V1·5 — Locations & blog & content pages (≈2 h) (+10 more)

### Community 23 - "20261215162211_init/migration.sql"
Cohesion: 0.12
Nodes (25): "AdminUser", AdminUser_email_key, "Category", Category_slug_key, "Location", Location_slug_key, Location_state_idx, "Page" (+17 more)

### Community 24 - "site-header.tsx"
Cohesion: 0.14
Nodes (17): CartLink(), CartIcon(), MegaMenu(), MegaPanel, SiteHeader(), Wordmark(), cartCount(), FOOTER_COLUMNS (+9 more)

### Community 25 - "stores.ts"
Cohesion: 0.20
Nodes (14): configurationSchema, coordsSchema, zipSchema, findStoreByCoords(), findStoreByZip(), pick(), StoreResult, SubmitResult (+6 more)

### Community 26 - "02 · Site Map & Content Inventory"
Cohesion: 0.13
Nodes (14): 02 · Site Map & Content Inventory, Accessories, Blog, Cart products (/product/<slug>/), Commerce pages (V1 = stub, V2 = real), Contact facts (read from live pages), Content capture method, Content pages (+6 more)

### Community 27 - "10 · Orders & Checkout Spec (manual payment)"
Cohesion: 0.13
Nodes (14): 10 · Orders & Checkout Spec (manual payment), Acceptance, Before taking real money, Build order, Customer flow, Dashboard additions, Data model (additions), Emails (+6 more)

### Community 28 - "overrides"
Cohesion: 0.67
Nodes (3): overrides, effect, zod

### Community 29 - "brand.ts"
Cohesion: 0.16
Nodes (10): archivo, barlow, inter, metadata, openSans, roboto, viewport, SITE_EMAIL (+2 more)

### Community 30 - "rebrand.mjs"
Cohesion: 0.18
Nodes (9): noPhones(), NUM, PHONE, PHONE_RULES, rebrand(), RULES, SKIP_KEYS, TEL (+1 more)

### Community 31 - "09 · Security, SEO & Deployment"
Cohesion: 0.25
Nodes (7): 09 · Security, SEO & Deployment, Backups & recovery, Deployment, Monitoring (minimal), Performance budget, Security checklist (V1 gate), SEO preservation

### Community 32 - "Button"
Cohesion: 0.13
Nodes (22): LoginPage(), metadata, ImageField(), ImageListField(), Img, Thumb(), LoginForm(), Choice (+14 more)

### Community 33 - "01 · Project Overview"
Cohesion: 0.20
Nodes (9): 01 · Project Overview, Deadline, Out of scope for V1, Parity requirement, Scope split, Source facts (from the live-site audit, 2026-12-15), Success criteria (V1), What (+1 more)

### Community 34 - "[token]/page.tsx"
Cohesion: 0.19
Nodes (17): dateFmt, metadata, OrderPage(), OrderView(), ProofForm(), Line, placeOrder(), PlaceResult (+9 more)

### Community 35 - "InventoryListing"
Cohesion: 0.27
Nodes (7): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), InventoryListing()

### Community 36 - "compare-bikes/page.tsx"
Cohesion: 0.31
Nodes (8): GROUPS, metadata, Page(), BikeCompare(), CompareBike, BIKE_SPECS, bikeSpecs(), text()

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

### Community 43 - "city-view.tsx"
Cohesion: 0.23
Nodes (9): Pill(), Props, cityJsonLd(), DAYS, SCHEMA_DAY, to24(), km(), LocationsFinder() (+1 more)

### Community 44 - "shop.ts"
Cohesion: 0.14
Nodes (24): generateMetadata(), generateStaticParams(), jsonLd(), ProductPage(), stripHtml(), videoId(), AddToCart(), Props (+16 more)

### Community 45 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, seed, start

### Community 46 - "(panel)/page.tsx"
Cohesion: 0.19
Nodes (21): ChartBox(), fmt, nice(), Overview(), STATUS_ORDER, TYPES, PaymentsPage(), AdminChart() (+13 more)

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

### Community 53 - "catalog-types.ts"
Cohesion: 0.15
Nodes (18): build(), Crawl, CrawlOption, fromCrawl(), fromRow(), mapOptions(), parseBodyTabs(), parseInventoryPrice() (+10 more)

### Community 55 - "(site)/layout.tsx"
Cohesion: 0.18
Nodes (14): Announcement(), SiteLayout(), AnnouncementBar(), subscribe(), TypedTitle(), direction(), FROM, ScrollReveal() (+6 more)

### Community 56 - "listing-pages.tsx"
Cohesion: 0.19
Nodes (10): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+2 more)

### Community 57 - "cart.ts"
Cohesion: 0.20
Nodes (18): CartPage(), metadata, CartLines(), CartView(), CartLine, cartTotal(), emit(), EMPTY (+10 more)

### Community 58 - "admin-sidebar.tsx"
Cohesion: 0.19
Nodes (15): metadata, NEW_LINKS, PanelLayout(), Badges, Item, ITEMS, listeners, Menu_() (+7 more)

### Community 61 - "next.config.ts"
Cohesion: 0.33
Nodes (4): csp, nextConfig, securityHeaders, REDIRECTS

### Community 62 - "sheet.tsx"
Cohesion: 0.32
Nodes (15): MobileNav(), LeadDrawer(), CartDrawer(), MobileDrawer(), Sheet(), SheetClose(), SheetContent(), SheetDescription() (+7 more)

### Community 64 - "src/auth.ts"
Cohesion: 0.20
Nodes (11): bcryptjs@^3.0.3, next-auth@^5.0.0-beta.32, bcryptjs, next-auth, auth, credentials, handlers, signIn (+3 more)

### Community 65 - "ref_server_only"
Cohesion: 0.25
Nodes (9): CheckoutPage(), metadata, CheckoutForm(), clearCart(), COUNTRY_CODES, countryName(), names, getCheckoutConfig() (+1 more)

### Community 66 - "next"
Cohesion: 0.13
Nodes (14): next, app, handle, http, next, GUIDES, metadata, Research() (+6 more)

### Community 67 - "dialog.tsx"
Cohesion: 0.35
Nodes (11): ConfirmDelete(), ConfirmDialog(), Dialog(), DialogContent(), DialogDescription(), DialogFooter(), DialogHeader(), DialogOverlay() (+3 more)

### Community 68 - "product-form.tsx"
Cohesion: 0.22
Nodes (10): Group, Category, CarSearch(), Field(), PRICES, BODY_TYPES, bodyPlural(), CarAttrs (+2 more)

### Community 69 - "db.ts"
Cohesion: 0.33
Nodes (5): GET(), globalForPrisma, confirm(), notify(), send()

### Community 70 - "coupon-gate.tsx"
Cohesion: 0.39
Nodes (6): QuoteLanding(), CouponOnly(), subscribe(), useCouponsActive(), COUPON_END, couponsActive()

### Community 71 - "home.ts"
Cohesion: 0.38
Nodes (5): getHome(), getTabs(), Home, HomeCard, isHome()

## Knowledge Gaps
- **2 isolated node(s):** `RFC-4180`, `{ GET, POST }`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 427 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `leads/page.tsx`, `db.ts`, `content.ts`, `money`, `requireAdmin`, `configurator.tsx`, `listing-pages.tsx`, `(site)/page.tsx`, `dependencies`, `[category]/page.tsx`, `devDependencies`, `listings.ts`, `site-header.tsx`, `brand.ts`, `Button`, `[token]/page.tsx`, `compare-bikes/page.tsx`, `city-view.tsx`, `shop.ts`, `(panel)/page.tsx`, `catalog-types.ts`, `(site)/layout.tsx`, `cart.ts`, `admin-sidebar.tsx`, `sheet.tsx`, `ref_server_only`, `home.ts`?**
  _High betweenness centrality (0.196) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `requireAdmin()` (e.g. with `Day 2 · Wednesday` and `Security checklist (V1 gate)`) actually correct?**
  _`requireAdmin()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `{ GET, POST }` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `db.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0521978021978022 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `leads/page.tsx`, `content.ts`, `money`, `requireAdmin`, `configurator.tsx`, `listing-pages.tsx`, `(site)/page.tsx`, `forms.ts`, `dependencies`, `[category]/page.tsx`, `devDependencies`, `site-header.tsx`, `Button`, `[token]/page.tsx`, `compare-bikes/page.tsx`, `city-view.tsx`, `shop.ts`, `(panel)/page.tsx`, `(site)/layout.tsx`, `cart.ts`, `admin-sidebar.tsx`, `sheet.tsx`, `ref_server_only`, `dialog.tsx`, `coupon-gate.tsx`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `content.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06057945566286216 - nodes in this community are weakly interconnected._
- **Why does `requireAdmin()` connect `requireAdmin` to `leads/page.tsx`, `db.ts`, `Button`, `(panel)/page.tsx`, `08 · Project Tracker`, `admin-sidebar.tsx`, `09 · Security, SEO & Deployment`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._