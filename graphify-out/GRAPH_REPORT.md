# Graph Report - vehiivexusedcars  (2026-12-29)

## Corpus Check
- 256 files · ~822,415 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .csv 4, (none) 2, .example 1)

## Summary
- 1399 nodes · 4014 edges · 72 communities (65 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 30 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `71c8b19d`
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
- db.ts
- listing-pages.tsx
- (site)/page.tsx
- forms.ts
- import-shop.mjs
- dependencies
- shop.ts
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
- blog-index.tsx
- validators.ts
- 02 · Site Map & Content Inventory
- 10 · Orders & Checkout Spec (manual payment)
- overrides
- brand.ts
- rebrand.mjs
- (site)/[slug]/page.tsx
- Button
- 01 · Project Overview
- [token]/page.tsx
- InventoryListing
- TabsListing
- CLAUDE.md — golfcarts.com rebuild (voltacrest)
- 05 · Design System & Parity Protocol
- Crawl report
- 03 · Architecture
- 07 · Dashboard Spec (V1)
- 04 · Tech Stack
- locations-finder.tsx
- product/[slug]/page.tsx
- scripts
- (panel)/page.tsx
- eslint.config.mjs
- 06 · Data Model (V1)
- ref_node_fs
- README.md
- AGENTS.md
- Shop import
- site-form.tsx
- site-header.tsx
- listing-pages.tsx
- catalog-types.ts
- next
- { GET, POST }
- next.config.ts
- server.js
- src/auth.ts
- export/route.ts
- [category]/page.tsx
- leaflet
- product-form.tsx
- 20261229090000_payment_kinds/migration.sql
- brand.ts
- home.ts

## God Nodes (most connected - your core abstractions)
1. `next` - 102 edges
2. `requireAdmin()` - 73 edges
3. `cn()` - 61 edges
4. `react` - 61 edges
5. `listingMetadata()` - 48 edges
6. `Button()` - 47 edges
7. `lucide-react` - 39 edges
8. `PageHeader()` - 37 edges
9. `money()` - 33 edges
10. `db` - 31 edges

## Surprising Connections (you probably didn't know these)
- `Day 2 · Wednesday` --references--> `requireAdmin()`  [INFERRED]
  docs/08-project-tracker.md → src/server/admin.ts
- `V1·8 log (release engineer, 2026-12-15/16)` --references--> `submitConfiguration()`  [INFERRED]
  docs/08-project-tracker.md → src/server/actions/configuration.ts
- `Decisions` --references--> `submitConfiguration()`  [INFERRED]
  docs/08-project-tracker.md → src/server/actions/configuration.ts
- `10 · Orders & Checkout Spec (manual payment)` --references--> `liveAvailability()`  [INFERRED]
  docs/10-orders-checkout-spec.md → src/server/actions/orders.ts
- `Security checklist (V1 gate)` --references--> `requireAdmin()`  [INFERRED]
  docs/09-security-and-deploy.md → src/server/admin.ts

## Import Cycles
- None detected.

## Communities (72 total, 7 thin omitted)

### Community 0 - "leads/page.tsx"
Cohesion: 0.25
Nodes (29): fmt, LeadsPage(), STATUSES, TYPES, LocationsPage(), clock(), fmt, OrdersPage() (+21 more)

### Community 1 - "db.ts"
Cohesion: 0.10
Nodes (60): zod, GET(), FormState, blockedSchema, cartLineSchema, checkbox, checkoutSchema, confirmOrderSchema (+52 more)

### Community 2 - "content.ts"
Cohesion: 0.14
Nodes (18): generateMetadata(), generateStaticParams(), LocationPage(), resolve(), cityJsonLd(), CityView(), DAYS, SCHEMA_DAY (+10 more)

### Community 3 - "crawl.mjs"
Cohesion: 0.12
Nodes (42): args, bestImgSrc(), bgUrl(), bigOf(), browserPass(), CACHE, chain, clean() (+34 more)

### Community 4 - "listingMetadata"
Cohesion: 0.09
Nodes (29): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+21 more)

### Community 5 - "money"
Cohesion: 0.17
Nodes (20): lucide-react, CarsForSale(), Group(), metadata, MILES, one(), PRICES, Query (+12 more)

### Community 6 - "requireAdmin"
Cohesion: 0.14
Nodes (32): NewLocationPage(), EditLocationPage(), fmt, OrderPage(), usd(), EditPagePage(), fmt, PaymentMethodPage() (+24 more)

### Community 7 - "db.ts"
Cohesion: 0.06
Nodes (69): 09 · Security, SEO & Deployment, Backups & recovery, Deployment, Monitoring (minimal), Performance budget, Security checklist (V1 gate), SEO preservation, GET() (+61 more)

### Community 8 - "listing-pages.tsx"
Cohesion: 0.16
Nodes (14): generateMetadata(), Page(), CompareBuilder(), CompareColumn(), ModelsListing(), swatchesBySlug(), ModelsCompare(), Breadcrumb() (+6 more)

### Community 9 - "(site)/page.tsx"
Cohesion: 0.11
Nodes (22): BODY_TABS, HERO_SLIDES, Home(), MakeGrid(), metadata, ModelGrid(), MORE_MAKES, PART_CATEGORIES (+14 more)

### Community 10 - "forms.ts"
Cohesion: 0.18
Nodes (14): appointmentSchema, contactSchema, financeSchema, quoteSchema, registrationSchema, Base, LABEL, run() (+6 more)

### Community 11 - "import-shop.mjs"
Cohesion: 0.07
Nodes (23): RFC-4180, ALLOWED, BRANDS, cleanHtml(), counts, files, jobs, notes (+15 more)

### Community 12 - "dependencies"
Cohesion: 0.07
Nodes (28): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, @hookform/resolvers@^7.0.20, lucide-react@^1.92.0, next@16.5.1, @prisma/client@^7.10.1, react@19.3.1 (+20 more)

### Community 13 - "shop.ts"
Cohesion: 0.16
Nodes (16): generateMetadata(), metadata, ShopPage(), CategoryGrid(), ShopSearch(), card(), fromJson(), fromRow() (+8 more)

### Community 14 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 15 - "devDependencies"
Cohesion: 0.08
Nodes (32): devDependencies, cheerio@^1.2.0, playwright-core@^1.66.0, prisma@^7.10.1, sanitize-html@^2.18.2, sharp@^0.35.6, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3 (+24 more)

### Community 16 - "react"
Cohesion: 0.14
Nodes (19): radix-ui@^1.8.4, class-variance-authority, radix-ui, Accordion(), AccordionContent(), AccordionItem(), AccordionTrigger(), CardDescription() (+11 more)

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
Nodes (42): 08 · Project Tracker, 2026-12-16: cart, orders and manual payment (project owner decision), 2026-12-16: header, menus and footer redesign (requested by the project owner), 2026-12-16: reading layout and location phones (requested by the project owner), 2026-12-16: rebrand to Volta Crest (client decision), 2026-12-16: WordPress-style admin (requested by the project owner), 2026-12-28: rebrand to VehiiveX Used Cars (requested by the project owner), About, mission, vision and company photos (2026-12-29) (+34 more)

### Community 22 - "V1 — Public site + dashboard (deadline Thu 2026-12-17)"
Cohesion: 0.11
Nodes (18): PARITY LOOP (append to every front-end prompt), prompt.md — Kickoff prompts, V1·0 — Database & tokens (≈45 min), V1·1 — Content crawl (≈90 min), V1·2 — Layout shell (≈60 min), V1·3 — Home page (≈90 min), V1·4 — Catalog pages (≈2 h), V1·5 — Locations & blog & content pages (≈2 h) (+10 more)

### Community 23 - "20261215162211_init/migration.sql"
Cohesion: 0.12
Nodes (25): "AdminUser", AdminUser_email_key, "Category", Category_slug_key, "Location", Location_slug_key, Location_state_idx, "Page" (+17 more)

### Community 24 - "blog-index.tsx"
Cohesion: 0.21
Nodes (11): BlogPage(), metadata, BlogPageN(), generateStaticParams(), BlogIndex(), blogPageCount(), postJsonLd(), PostView() (+3 more)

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
Cohesion: 0.15
Nodes (8): archivo, barlow, inter, metadata, openSans, roboto, viewport, SITE_URL

### Community 30 - "rebrand.mjs"
Cohesion: 0.18
Nodes (9): noPhones(), NUM, PHONE, PHONE_RULES, rebrand(), RULES, SKIP_KEYS, TEL (+1 more)

### Community 31 - "(site)/[slug]/page.tsx"
Cohesion: 0.21
Nodes (14): BANNERS, FlatSlugPage(), generateMetadata(), generateStaticParams(), LISTINGS, sitemap(), AboutIntro(), MissionVision() (+6 more)

### Community 32 - "Button"
Cohesion: 0.13
Nodes (17): react, LoginPage(), metadata, ImageField(), ImageListField(), Thumb(), LoginForm(), Choice (+9 more)

### Community 33 - "01 · Project Overview"
Cohesion: 0.20
Nodes (9): 01 · Project Overview, Deadline, Out of scope for V1, Parity requirement, Scope split, Source facts (from the live-site audit, 2026-12-15), Success criteria (V1), What (+1 more)

### Community 34 - "[token]/page.tsx"
Cohesion: 0.24
Nodes (11): dateFmt, metadata, OrderPage(), OrderView(), ProofForm(), detailRows(), confirm(), send() (+3 more)

### Community 35 - "InventoryListing"
Cohesion: 0.27
Nodes (7): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), InventoryListing()

### Community 36 - "TabsListing"
Cohesion: 0.22
Nodes (10): generateMetadata(), Page(), generateMetadata(), Page(), CardGrid(), TabsListing(), Pill(), ProductCard() (+2 more)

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

### Community 43 - "locations-finder.tsx"
Cohesion: 0.20
Nodes (10): generateMetadata(), LocationsPage(), titleCase(), Props, FinderStore, km(), LocationsFinder(), LocationsMap (+2 more)

### Community 44 - "product/[slug]/page.tsx"
Cohesion: 0.24
Nodes (11): generateStaticParams(), jsonLd(), ProductPage(), stripHtml(), videoId(), Props, VideoLoader(), ProductGallery() (+3 more)

### Community 45 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, seed, start

### Community 46 - "(panel)/page.tsx"
Cohesion: 0.12
Nodes (31): chart.js@^4.6.3, chart.js, ChartBox(), fmt, nice(), Overview(), STATUS_ORDER, TYPES (+23 more)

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

### Community 53 - "site-form.tsx"
Cohesion: 0.29
Nodes (7): ACTIONS, FORM_BY_SLUG, Field, FormKey, FORMS, person, zip

### Community 55 - "site-header.tsx"
Cohesion: 0.06
Nodes (56): metadata, NEW_LINKS, PanelLayout(), Announcement(), SiteLayout(), Badges, Item, ITEMS (+48 more)

### Community 56 - "listing-pages.tsx"
Cohesion: 0.21
Nodes (9): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+1 more)

### Community 57 - "catalog-types.ts"
Cohesion: 0.09
Nodes (42): CartPage(), CheckoutPage(), metadata, GROUPS, metadata, Page(), CartDrawer(), CartLines() (+34 more)

### Community 58 - "next"
Cohesion: 0.36
Nodes (4): next, LocationsMapLazy, StateView(), config

### Community 61 - "next.config.ts"
Cohesion: 0.33
Nodes (4): csp, nextConfig, securityHeaders, REDIRECTS

### Community 62 - "server.js"
Cohesion: 0.33
Nodes (4): app, handle, http, next

### Community 64 - "src/auth.ts"
Cohesion: 0.19
Nodes (12): bcryptjs@^3.0.3, next-auth@^5.0.0-beta.32, bcryptjs, next-auth, auth, credentials, handlers, signIn (+4 more)

### Community 65 - "export/route.ts"
Cohesion: 0.53
Nodes (4): cell(), GET(), leadFilters(), leadFilterSchema

### Community 66 - "[category]/page.tsx"
Cohesion: 0.13
Nodes (19): GUIDES, metadata, Research(), metadata, SellMyCar(), STEPS, ALL, CategoryPage() (+11 more)

### Community 67 - "leaflet"
Cohesion: 0.50
Nodes (3): leaflet@^1.9.4, leaflet, LocationsMap()

### Community 68 - "product-form.tsx"
Cohesion: 0.20
Nodes (11): Img, Group, Category, CarSearch(), Field(), PRICES, BODY_TYPES, bodyPlural() (+3 more)

### Community 70 - "brand.ts"
Cohesion: 0.38
Nodes (4): metadata, POINTS, SITE_EMAIL, SITE_NAME

### Community 71 - "home.ts"
Cohesion: 0.38
Nodes (5): getHome(), getTabs(), Home, HomeCard, isHome()

## Knowledge Gaps
- **2 isolated node(s):** `RFC-4180`, `{ GET, POST }`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 435 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `leads/page.tsx`, `db.ts`, `content.ts`, `money`, `requireAdmin`, `db.ts`, `listing-pages.tsx`, `(site)/page.tsx`, `dependencies`, `shop.ts`, `devDependencies`, `listings.ts`, `08 · Project Tracker`, `blog-index.tsx`, `brand.ts`, `(site)/[slug]/page.tsx`, `Button`, `[token]/page.tsx`, `TabsListing`, `locations-finder.tsx`, `product/[slug]/page.tsx`, `(panel)/page.tsx`, `site-header.tsx`, `catalog-types.ts`, `server.js`, `[category]/page.tsx`, `brand.ts`, `home.ts`?**
  _High betweenness centrality (0.264) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `requireAdmin()` (e.g. with `Day 2 · Wednesday` and `Security checklist (V1 gate)`) actually correct?**
  _`requireAdmin()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `{ GET, POST }` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `db.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09754385964912281 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Button` to `leads/page.tsx`, `db.ts`, `[token]/page.tsx`, `[category]/page.tsx`, `money`, `requireAdmin`, `db.ts`, `listing-pages.tsx`, `(site)/page.tsx`, `locations-finder.tsx`, `dependencies`, `product/[slug]/page.tsx`, `(panel)/page.tsx`, `devDependencies`, `react`, `site-form.tsx`, `site-header.tsx`, `catalog-types.ts`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `content.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14130434782608695 - nodes in this community are weakly interconnected._
- **Should `crawl.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.12173913043478261 - nodes in this community are weakly interconnected._