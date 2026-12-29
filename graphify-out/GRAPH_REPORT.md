# Graph Report - vehiivexusedcars  (2026-12-29)

## Corpus Check
- 246 files · ~816,360 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: .csv 4, (none) 2, .example 1)

## Summary
- 1345 nodes · 3803 edges · 67 communities (60 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 30 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0f0ac5b9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- requireAdmin
- admin/orders.ts
- clean
- crawl.mjs
- listingMetadata
- react
- TabsListing
- configurator.tsx
- listing-pages.tsx
- shop-picks.ts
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
- payment-methods.ts
- configuration.ts
- 02 · Site Map & Content Inventory
- 10 · Orders & Checkout Spec (manual payment)
- overrides
- brand.ts
- actions/orders.ts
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
- catalog-types.ts
- scripts
- posts.ts
- login-form.tsx
- 06 · Data Model (V1)
- (panel)/layout.tsx
- README.md
- AGENTS.md
- Shop import
- blog-index.tsx
- admin-stats.ts
- home.ts
- listing-pages.tsx
- admin-sidebar.tsx
- leaflet
- { GET, POST }
- next.config.ts
- content.ts
- src/auth.ts
- products.ts
- server.js

## God Nodes (most connected - your core abstractions)
1. `next` - 96 edges
2. `requireAdmin()` - 71 edges
3. `cn()` - 61 edges
4. `react` - 59 edges
5. `listingMetadata()` - 48 edges
6. `Button()` - 45 edges
7. `PageHeader()` - 35 edges
8. `lucide-react` - 35 edges
9. `money()` - 31 edges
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

## Communities (67 total, 7 thin omitted)

### Community 0 - "requireAdmin"
Cohesion: 0.05
Nodes (131): radix-ui@^1.8.4, class-variance-authority, radix-ui, cell(), GET(), fmt, LeadsPage(), STATUSES (+123 more)

### Community 1 - "admin/orders.ts"
Cohesion: 0.14
Nodes (22): blockedSchema, cartLineSchema, checkbox, checkoutSchema, confirmOrderSchema, countryList, dollars, moveOrderSchema (+14 more)

### Community 2 - "clean"
Cohesion: 0.17
Nodes (18): generateMetadata(), generateStaticParams(), LocationPage(), resolve(), cityJsonLd(), CityView(), DAYS, SCHEMA_DAY (+10 more)

### Community 3 - "crawl.mjs"
Cohesion: 0.12
Nodes (42): args, bestImgSrc(), bgUrl(), bigOf(), browserPass(), CACHE, chain, clean() (+34 more)

### Community 4 - "listingMetadata"
Cohesion: 0.09
Nodes (29): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+21 more)

### Community 5 - "react"
Cohesion: 0.06
Nodes (58): lucide-react, react, CarsForSale(), Group(), metadata, MILES, one(), PRICES (+50 more)

### Community 6 - "TabsListing"
Cohesion: 0.20
Nodes (10): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), ModelsListing(), TabsListing() (+2 more)

### Community 7 - "configurator.tsx"
Cohesion: 0.16
Nodes (20): AddToCart(), unavailable(), useLiveAvailability(), QuoteLanding(), Configurator(), Intent, OptionField(), Props (+12 more)

### Community 8 - "listing-pages.tsx"
Cohesion: 0.18
Nodes (13): CardGrid(), CompareBuilder(), CompareColumn(), swatchesBySlug(), Pill(), Props, ProductCard(), Props (+5 more)

### Community 10 - "forms.ts"
Cohesion: 0.12
Nodes (24): ACTIONS, FORM_BY_SLUG, SubmissionForm(), Field, FormKey, FORMS, person, zip (+16 more)

### Community 11 - "import-shop.mjs"
Cohesion: 0.05
Nodes (32): RFC-4180, @neondatabase/serverless@^1.2.2, @neondatabase/serverless, ALLOWED, BRANDS, cleanHtml(), counts, files (+24 more)

### Community 12 - "dependencies"
Cohesion: 0.08
Nodes (26): dependencies, class-variance-authority@^0.7.1, clsx@^2.1.1, @hookform/resolvers@^7.0.20, lucide-react@^1.92.0, next@16.5.1, @prisma/client@^7.10.1, react@19.3.1 (+18 more)

### Community 13 - "[category]/page.tsx"
Cohesion: 0.10
Nodes (30): next, generateMetadata(), ALL, CategoryPage(), generateMetadata(), lookup(), one(), Query (+22 more)

### Community 14 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 15 - "devDependencies"
Cohesion: 0.07
Nodes (37): eslintConfig, devDependencies, cheerio@^1.2.0, eslint@^10, eslint-config-next@16.5.1, playwright-core@^1.66.0, prisma@^7.10.1, sanitize-html@^2.18.2 (+29 more)

### Community 16 - "validators.ts"
Cohesion: 0.07
Nodes (22): checkbox, ConfigurationInput, configurationSchema, coordsSchema, email, honeypot, hoursLines, href (+14 more)

### Community 17 - "seed.ts"
Cohesion: 0.11
Nodes (20): @prisma/adapter-neon@^7.10.1, @prisma/adapter-pg@^7.10.1, ACCESSORY, CART_SERIES, db, home, INVENTORY, Json (+12 more)

### Community 18 - "faq-list.tsx"
Cohesion: 0.47
Nodes (4): FaqList(), FaqAccordion(), Props, Faq

### Community 19 - "listings.ts"
Cohesion: 0.19
Nodes (21): ModelsCompare(), AccessoryItem, getAccessoryPage(), getCardsPage(), getColumnsPage(), getModelsPage(), getPage(), HEADINGS (+13 more)

### Community 20 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 21 - "08 · Project Tracker"
Cohesion: 0.09
Nodes (22): 08 · Project Tracker, 2026-12-16: cart, orders and manual payment (project owner decision), 2026-12-16: header, menus and footer redesign (requested by the project owner), 2026-12-16: reading layout and location phones (requested by the project owner), 2026-12-16: rebrand to Volta Crest (client decision), 2026-12-16: WordPress-style admin (requested by the project owner), 2026-12-28: rebrand to VehiiveX Used Cars (requested by the project owner), Day 1 · Tuesday (+14 more)

### Community 22 - "V1 — Public site + dashboard (deadline Thu 2026-12-17)"
Cohesion: 0.11
Nodes (18): PARITY LOOP (append to every front-end prompt), prompt.md — Kickoff prompts, V1·0 — Database & tokens (≈45 min), V1·1 — Content crawl (≈90 min), V1·2 — Layout shell (≈60 min), V1·3 — Home page (≈90 min), V1·4 — Catalog pages (≈2 h), V1·5 — Locations & blog & content pages (≈2 h) (+10 more)

### Community 23 - "20261215162211_init/migration.sql"
Cohesion: 0.12
Nodes (25): "AdminUser", AdminUser_email_key, "Category", Category_slug_key, "Location", Location_slug_key, Location_state_idx, "Page" (+17 more)

### Community 24 - "payment-methods.ts"
Cohesion: 0.37
Nodes (16): updateLead(), saveLocation(), saveOrderNote(), savePage(), addPaymentMethod(), expire(), saveBlockedCountries(), savePaymentMethod() (+8 more)

### Community 25 - "configuration.ts"
Cohesion: 0.17
Nodes (13): GET(), globalForPrisma, findStoreByCoords(), findStoreByZip(), pick(), SubmitResult, hits, getStores() (+5 more)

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
Nodes (9): archivo, barlow, inter, metadata, openSans, roboto, viewport, SITE_NAME (+1 more)

### Community 30 - "actions/orders.ts"
Cohesion: 0.21
Nodes (15): getProduct(), optionsTotal(), visibleGroups(), COUNTRY_CODES, countryName(), names, COUPON_END, couponsActive() (+7 more)

### Community 31 - "09 · Security, SEO & Deployment"
Cohesion: 0.25
Nodes (7): 09 · Security, SEO & Deployment, Backups & recovery, Deployment, Monitoring (minimal), Performance budget, Security checklist (V1 gate), SEO preservation

### Community 33 - "01 · Project Overview"
Cohesion: 0.20
Nodes (9): 01 · Project Overview, Deadline, Out of scope for V1, Parity requirement, Scope split, Source facts (from the live-site audit, 2026-12-15), Success criteria (V1), What (+1 more)

### Community 34 - "[token]/page.tsx"
Cohesion: 0.18
Nodes (16): dateFmt, metadata, OrderPage(), OrderView(), ProofForm(), SITE_EMAIL, STATUS_LABEL, sniff() (+8 more)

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

### Community 43 - "locations-finder.tsx"
Cohesion: 0.24
Nodes (9): generateMetadata(), LocationsPage(), titleCase(), FinderStore, km(), LocationsFinder(), LocationsMap, MapStore (+1 more)

### Community 44 - "catalog-types.ts"
Cohesion: 0.14
Nodes (20): Decisions, build(), Crawl, CrawlOption, fromCrawl(), fromRow(), mapOptions(), parseBodyTabs() (+12 more)

### Community 45 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, lint, seed, start

### Community 46 - "posts.ts"
Cohesion: 0.22
Nodes (12): zod, locationSchema, postSchema, deleteLocation(), idSchema, refresh(), setLocationActive(), deletePost() (+4 more)

### Community 47 - "login-form.tsx"
Cohesion: 0.27
Nodes (7): three@^0.187.0, three, LoginPage(), metadata, LoginForm(), Speedometer(), login()

### Community 48 - "06 · Data Model (V1)"
Cohesion: 0.50
Nodes (3): 06 · Data Model (V1), Notes, Product configurator (`Product.options` JSON)

### Community 49 - "(panel)/layout.tsx"
Cohesion: 0.36
Nodes (9): metadata, NEW_LINKS, PanelLayout(), Sidebar(), subscribe(), NewLeadsBadge(), OrdersBadge(), UserCard() (+1 more)

### Community 50 - "README.md"
Cohesion: 0.50
Nodes (3): Deploy on Vercel, Getting Started, Learn More

### Community 53 - "blog-index.tsx"
Cohesion: 0.31
Nodes (7): BlogPage(), metadata, BlogPageN(), generateStaticParams(), BlogIndex(), blogPageCount(), POSTS_PER_PAGE

### Community 54 - "admin-stats.ts"
Cohesion: 0.29
Nodes (6): chart.js@^4.6.3, chart.js, ChartKind, dayKey, dayLabel, Point

### Community 55 - "home.ts"
Cohesion: 0.38
Nodes (5): getHome(), getTabs(), Home, HomeCard, isHome()

### Community 56 - "listing-pages.tsx"
Cohesion: 0.21
Nodes (9): generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page(), generateMetadata(), Page() (+1 more)

### Community 57 - "admin-sidebar.tsx"
Cohesion: 0.06
Nodes (69): CartPage(), metadata, CheckoutPage(), metadata, Announcement(), SiteLayout(), Badges, Item (+61 more)

### Community 58 - "leaflet"
Cohesion: 0.50
Nodes (3): leaflet@^1.9.4, leaflet, LocationsMap()

### Community 61 - "next.config.ts"
Cohesion: 0.33
Nodes (4): csp, nextConfig, securityHeaders, REDIRECTS

### Community 62 - "content.ts"
Cohesion: 0.19
Nodes (16): FlatSlugPage(), generateMetadata(), generateStaticParams(), sitemap(), postJsonLd(), PostView(), ContentPage, fromJson() (+8 more)

### Community 64 - "src/auth.ts"
Cohesion: 0.20
Nodes (11): bcryptjs@^3.0.3, next-auth@^5.0.0-beta.32, bcryptjs, next-auth, auth, credentials, handlers, signIn (+3 more)

### Community 65 - "products.ts"
Cohesion: 0.38
Nodes (5): productSchema, deleteProduct(), idSchema, refresh(), setProductPublished()

### Community 66 - "server.js"
Cohesion: 0.33
Nodes (4): app, handle, http, next

## Knowledge Gaps
- **2 isolated node(s):** `RFC-4180`, `{ GET, POST }`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 417 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `[category]/page.tsx` to `requireAdmin`, `admin/orders.ts`, `clean`, `react`, `TabsListing`, `configurator.tsx`, `listing-pages.tsx`, `dependencies`, `devDependencies`, `listings.ts`, `payment-methods.ts`, `configuration.ts`, `brand.ts`, `actions/orders.ts`, `research/page.tsx`, `[token]/page.tsx`, `compare-bikes/page.tsx`, `locations-finder.tsx`, `catalog-types.ts`, `posts.ts`, `login-form.tsx`, `(panel)/layout.tsx`, `blog-index.tsx`, `home.ts`, `admin-sidebar.tsx`, `content.ts`, `products.ts`, `server.js`?**
  _High betweenness centrality (0.246) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `requireAdmin()` (e.g. with `Day 2 · Wednesday` and `Security checklist (V1 gate)`) actually correct?**
  _`requireAdmin()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-4180`, `{ GET, POST }` to the rest of the system?**
  _2 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `requireAdmin` be split into smaller, more focused modules?**
  _Cohesion score 0.05119980993110002 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `requireAdmin`, `[token]/page.tsx`, `compare-bikes/page.tsx`, `configurator.tsx`, `listing-pages.tsx`, `forms.ts`, `locations-finder.tsx`, `dependencies`, `[category]/page.tsx`, `devDependencies`, `login-form.tsx`, `(panel)/layout.tsx`, `listings.ts`, `admin-stats.ts`, `admin-sidebar.tsx`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `admin/orders.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13666666666666666 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `requireAdmin`, `configurator.tsx`, `listing-pages.tsx`, `locations-finder.tsx`, `dependencies`, `[category]/page.tsx`, `devDependencies`, `(panel)/layout.tsx`, `faq-list.tsx`, `blog-index.tsx`, `admin-sidebar.tsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._