# Graph Report - vehiivexusedcars  (2026-12-29)

## Corpus Check
- 251 files · ~819,105 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .csv 4, (none) 2, .example 1)

## Summary
- 1368 nodes · 3891 edges · 65 communities (58 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 30 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `69f9cb1d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- requireAdmin
- db.ts
- clean
- crawl.mjs
- listingMetadata
- money
- ModelsListing
- actions/orders.ts
- listing-pages.tsx
- (site)/page.tsx
- forms.ts
- import-shop.mjs
- dependencies
- [category]/page.tsx
- components.json
- devDependencies
- validators.ts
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
- research/page.tsx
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
- locations-finder.tsx
- product/[slug]/page.tsx
- scripts
- site-form.tsx
- eslint.config.mjs
- 06 · Data Model (V1)
- ref_node_fs
- README.md
- AGENTS.md
- Shop import
- blog-index.tsx
- listing-pages.tsx
- admin-sidebar.tsx
- leaflet
- { GET, POST }
- next.config.ts
- content.ts
- src/auth.ts
- server.js

## God Nodes (most connected - your core abstractions)
1. `next` - 98 edges
2. `requireAdmin()` - 71 edges
3. `cn()` - 61 edges
4. `react` - 61 edges
5. `listingMetadata()` - 48 edges
6. `Button()` - 45 edges
7. `lucide-react` - 38 edges
8. `PageHeader()` - 35 edges
9. `money()` - 33 edges
10. `db` - 30 edges

## Surprising Connections (you probably didn't know these)
- `Day 2 · Wednesday` --references--> `requireAdmin()`  [INFERRED]
  docs/08-project-tracker.md → src/server/admin.ts
- `V1·8 log (release engineer, 2026-12-15/16)` --references--> `submitConfiguration()`  [INFERRED]
  docs/08-project-tracker.md → src/server/actions/configuration.ts
- `Decisions` --references--> `submitConfiguration()`  [INFERRED]
  docs/08-project-tracker.md → src/server/actions/configuration.ts
- `Security checklist (V1 gate)` --references--> `requireAdmin()`  [INFERRED]
  docs/09-security-and-deploy.md → src/server/admin.ts
- `Security checklist (V1 gate)` --references--> `submitConfiguration()`  [INFERRED]
  docs/09-security-and-deploy.md → src/server/actions/configuration.ts

## Import Cycles
- None detected.

## Communities (65 total, 7 thin omitted)

### Community 0 - "requireAdmin"
Cohesion: 0.05
Nodes (110): class-variance-authority@^0.7.1, @vercel/blob@^2.9.0, class-variance-authority, radix-ui, react, @vercel/blob, LoginPage(), metadata (+102 more)

### Community 1 - "db.ts"
Cohesion: 0.06
Nodes (92): zod, cell(), GET(), NewLocationPage(), fmt, OrderPage(), usd(), GET() (+84 more)

### Community 2 - "clean"
Cohesion: 0.13
Nodes (21): generateMetadata(), generateStaticParams(), LocationPage(), resolve(), cityJsonLd(), CityView(), DAYS, SCHEMA_DAY (+13 more)

### Community 3 - "crawl.mjs"
Cohesion: 0.12
Nodes (42): args, bestImgSrc(), bgUrl(), bigOf(), browserPass(), CACHE, chain, clean() (+34 more)

### Community 4 - "listingMetadata"
Cohesion: 0.09
Nodes (29): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+21 more)

### Community 5 - "money"
Cohesion: 0.12
Nodes (30): CarsForSale(), Group(), metadata, MILES, one(), PRICES, Query, Results() (+22 more)

### Community 6 - "ModelsListing"
Cohesion: 0.24
Nodes (7): generateMetadata(), Page(), ModelsListing(), ModelsCompare(), Breadcrumb(), PageTitle(), ModelCard

### Community 7 - "actions/orders.ts"
Cohesion: 0.09
Nodes (45): AddToCart(), addWithAnimation(), productPhoto(), unavailable(), useLiveAvailability(), Configurator(), Intent, OptionField() (+37 more)

### Community 8 - "listing-pages.tsx"
Cohesion: 0.13
Nodes (20): generateMetadata(), Page(), generateMetadata(), Page(), CardGrid(), CompareBuilder(), CompareColumn(), TabsListing() (+12 more)

### Community 9 - "(site)/page.tsx"
Cohesion: 0.13
Nodes (20): lucide-react, BODY_TABS, CarSection(), HERO_SLIDES, Home(), MakeGrid(), metadata, ModelGrid() (+12 more)

### Community 10 - "forms.ts"
Cohesion: 0.15
Nodes (19): appointmentSchema, contactSchema, financeSchema, quoteSchema, registrationSchema, Base, LABEL, run() (+11 more)

### Community 11 - "import-shop.mjs"
Cohesion: 0.08
Nodes (19): RFC-4180, ALLOWED, BRANDS, cleanHtml(), counts, files, jobs, notes (+11 more)

### Community 12 - "dependencies"
Cohesion: 0.06
Nodes (31): dependencies, bcryptjs@^3.0.3, chart.js@^4.6.3, clsx@^2.1.1, @hookform/resolvers@^7.0.20, lucide-react@^1.92.0, next@16.5.1, next-auth@^5.0.0-beta.32 (+23 more)

### Community 13 - "[category]/page.tsx"
Cohesion: 0.10
Nodes (31): generateMetadata(), ALL, CategoryPage(), generateMetadata(), lookup(), one(), Query, Results() (+23 more)

### Community 14 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 15 - "devDependencies"
Cohesion: 0.08
Nodes (32): devDependencies, cheerio@^1.2.0, playwright-core@^1.66.0, prisma@^7.10.1, sanitize-html@^2.18.2, sharp@^0.35.6, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3 (+24 more)

### Community 16 - "validators.ts"
Cohesion: 0.06
Nodes (24): checkbox, ConfigurationInput, configurationSchema, coordsSchema, email, honeypot, hoursLines, href (+16 more)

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
Nodes (31): 08 · Project Tracker, 2026-12-16: cart, orders and manual payment (project owner decision), 2026-12-16: header, menus and footer redesign (requested by the project owner), 2026-12-16: reading layout and location phones (requested by the project owner), 2026-12-16: rebrand to Volta Crest (client decision), 2026-12-16: WordPress-style admin (requested by the project owner), 2026-12-28: rebrand to VehiiveX Used Cars (requested by the project owner), All products on the site, mega menu, motion (2026-12-29) (+23 more)

### Community 22 - "V1 — Public site + dashboard (deadline Thu 2026-12-17)"
Cohesion: 0.11
Nodes (18): PARITY LOOP (append to every front-end prompt), prompt.md — Kickoff prompts, V1·0 — Database & tokens (≈45 min), V1·1 — Content crawl (≈90 min), V1·2 — Layout shell (≈60 min), V1·3 — Home page (≈90 min), V1·4 — Catalog pages (≈2 h), V1·5 — Locations & blog & content pages (≈2 h) (+10 more)

### Community 23 - "20261215162211_init/migration.sql"
Cohesion: 0.12
Nodes (25): "AdminUser", AdminUser_email_key, "Category", Category_slug_key, "Location", Location_slug_key, Location_state_idx, "Page" (+17 more)

### Community 24 - "site-header.tsx"
Cohesion: 0.18
Nodes (12): MegaMenu(), MegaPanel, FOOTER_COLUMNS, LEGAL_NAV, Menu, MENUS, MOBILE_NAV, NavItem (+4 more)

### Community 25 - "stores.ts"
Cohesion: 0.33
Nodes (7): findStoreByCoords(), getStores(), km(), nearestByCoords(), nearestByZip(), rad(), Store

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
Cohesion: 0.14
Nodes (12): archivo, barlow, inter, metadata, openSans, roboto, viewport, QuoteLanding() (+4 more)

### Community 30 - "rebrand.mjs"
Cohesion: 0.18
Nodes (9): noPhones(), NUM, PHONE, PHONE_RULES, rebrand(), RULES, SKIP_KEYS, TEL (+1 more)

### Community 31 - "09 · Security, SEO & Deployment"
Cohesion: 0.25
Nodes (7): 09 · Security, SEO & Deployment, Backups & recovery, Deployment, Monitoring (minimal), Performance budget, Security checklist (V1 gate), SEO preservation

### Community 33 - "01 · Project Overview"
Cohesion: 0.20
Nodes (9): 01 · Project Overview, Deadline, Out of scope for V1, Parity requirement, Scope split, Source facts (from the live-site audit, 2026-12-15), Success criteria (V1), What (+1 more)

### Community 34 - "[token]/page.tsx"
Cohesion: 0.17
Nodes (15): dateFmt, metadata, OrderPage(), OrderView(), ProofForm(), COUNTRY_CODES, countryName(), names (+7 more)

### Community 35 - "InventoryListing"
Cohesion: 0.19
Nodes (10): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateStaticParams(), InventoryListing() (+2 more)

### Community 36 - "compare-bikes/page.tsx"
Cohesion: 0.18
Nodes (11): next, GROUPS, metadata, Page(), BikeCompare(), CompareBike, Props, BIKE_SPECS (+3 more)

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
Cohesion: 0.24
Nodes (9): generateMetadata(), LocationsPage(), titleCase(), FinderStore, km(), LocationsFinder(), LocationsMap, MapStore (+1 more)

### Community 44 - "product/[slug]/page.tsx"
Cohesion: 0.27
Nodes (10): jsonLd(), ProductPage(), stripHtml(), videoId(), Props, VideoLoader(), ProductGallery(), ProductTabs() (+2 more)

### Community 45 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, seed, start

### Community 46 - "site-form.tsx"
Cohesion: 0.24
Nodes (9): ACTIONS, FORM_BY_SLUG, SubmissionForm(), Field, FormKey, FORMS, person, zip (+1 more)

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

### Community 53 - "blog-index.tsx"
Cohesion: 0.25
Nodes (11): BlogPage(), metadata, BlogPageN(), generateStaticParams(), generateStaticParams(), LISTINGS, sitemap(), BlogIndex() (+3 more)

### Community 56 - "listing-pages.tsx"
Cohesion: 0.21
Nodes (9): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+1 more)

### Community 57 - "admin-sidebar.tsx"
Cohesion: 0.06
Nodes (65): CartPage(), metadata, CheckoutPage(), metadata, Announcement(), SiteLayout(), Badges, Item (+57 more)

### Community 58 - "leaflet"
Cohesion: 0.50
Nodes (3): leaflet@^1.9.4, leaflet, LocationsMap()

### Community 61 - "next.config.ts"
Cohesion: 0.33
Nodes (4): csp, nextConfig, securityHeaders, REDIRECTS

### Community 62 - "content.ts"
Cohesion: 0.35
Nodes (8): FlatSlugPage(), generateMetadata(), postJsonLd(), PostView(), getContentPage(), getPost(), Post, longDate()

### Community 64 - "src/auth.ts"
Cohesion: 0.18
Nodes (16): next-auth, metadata, NEW_LINKS, PanelLayout(), auth, credentials, handlers, signIn (+8 more)

### Community 66 - "server.js"
Cohesion: 0.33
Nodes (4): app, handle, http, next

## Knowledge Gaps
- **2 isolated node(s):** `RFC-4180`, `{ GET, POST }`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 423 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `compare-bikes/page.tsx` to `requireAdmin`, `db.ts`, `clean`, `money`, `ModelsListing`, `actions/orders.ts`, `listing-pages.tsx`, `(site)/page.tsx`, `forms.ts`, `dependencies`, `[category]/page.tsx`, `devDependencies`, `listings.ts`, `site-header.tsx`, `brand.ts`, `research/page.tsx`, `[token]/page.tsx`, `locations-finder.tsx`, `product/[slug]/page.tsx`, `blog-index.tsx`, `admin-sidebar.tsx`, `content.ts`, `src/auth.ts`, `server.js`?**
  _High betweenness centrality (0.223) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `requireAdmin()` (e.g. with `Day 2 · Wednesday` and `Security checklist (V1 gate)`) actually correct?**
  _`requireAdmin()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `{ GET, POST }` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `requireAdmin` be split into smaller, more focused modules?**
  _Cohesion score 0.05161290322580645 - nodes in this community are weakly interconnected._
- **Why does `react` connect `requireAdmin` to `src/auth.ts`, `db.ts`, `[token]/page.tsx`, `compare-bikes/page.tsx`, `money`, `ModelsListing`, `actions/orders.ts`, `listing-pages.tsx`, `(site)/page.tsx`, `locations-finder.tsx`, `dependencies`, `[category]/page.tsx`, `site-form.tsx`, `devDependencies`, `product/[slug]/page.tsx`, `site-header.tsx`, `admin-sidebar.tsx`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `db.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.059272510435301136 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `(site)/page.tsx` to `src/auth.ts`, `requireAdmin`, `compare-bikes/page.tsx`, `money`, `actions/orders.ts`, `listing-pages.tsx`, `locations-finder.tsx`, `dependencies`, `[category]/page.tsx`, `product/[slug]/page.tsx`, `devDependencies`, `faq-list.tsx`, `blog-index.tsx`, `site-header.tsx`, `admin-sidebar.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._