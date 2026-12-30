# VehiiveX Used Cars

Next.js 16 · React 19 · Prisma + Postgres · Auth.js. Public site plus `/admin` dashboard.

## Run locally
    cp .env.example .env    # fill in DATABASE_URL, AUTH_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD_HASH
    npm install
    npx prisma migrate deploy
    npm run seed
    npm run dev

## Deploy
1. Set the variables from `.env.example` on the host. `NEXT_PUBLIC_SITE_URL` must be set **before** the build. Generate a new `AUTH_SECRET`. Off Vercel also set `AUTH_TRUST_HOST=true`.
2. **Copy `public/media/` (about 530 MB, not in git) to the host before building.** Without it most product photos are missing.
3. `npm ci`, `npx prisma generate`, `npx prisma migrate deploy`, `npm run seed`, `npm run build`. The build needs a reachable database.
4. Start: `npm run start`, or `server.js` in cPanel "Setup Node.js App".
5. Check: home, a car, a product, a blog post, `/sitemap.xml`, `/robots.txt`, `/api/health/`, admin sign-in, one test form (and its email).
6. Submit `/sitemap.xml` in Google Search Console.

See `docs/09-security-and-deploy.md` for the security checklist.
