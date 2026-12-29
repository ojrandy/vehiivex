import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ExternalLink } from "lucide-react";
import { MobileNav, Sidebar } from "@/components/admin/admin-sidebar";
import { CommandMenu } from "@/components/admin/command-menu";
import { NewLeadsBadge, OrdersBadge, UserCard } from "@/components/admin/shell-parts";
import { SITE_NAME } from "@/lib/brand";

export const metadata: Metadata = { title: `Dashboard · ${SITE_NAME}`, robots: { index: false, follow: false } };

function Skeleton() {
  return (
    <div role="status" className="space-y-4">
      <span className="sr-only">Loading…</span>
      <div className="admin-hero h-32 animate-pulse rounded-2xl" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => <div key={i} className="admin-panel h-36 animate-pulse" />)}
      </div>
      <div className="admin-panel h-80 animate-pulse" />
    </div>
  );
}

/** Shell only. Layouts do not re-run on navigation, so every page and action checks the session itself (requireAdmin). */
export default function PanelLayout({ children }: { children: React.ReactNode }) {
  const badge = (
    <Suspense fallback={null}>
      <NewLeadsBadge />
    </Suspense>
  );
  const ordersBadge = (
    <Suspense fallback={null}>
      <OrdersBadge />
    </Suspense>
  );
  return (
    <div className="admin flex min-h-screen">
      <aside className="hidden shrink-0 bg-admin-nav lg:block" aria-label="Sidebar">
        <Suspense fallback={<div className="w-60" />}>
          <Sidebar badge={badge} ordersBadge={ordersBadge} />
        </Suspense>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex h-16 items-center gap-2 border-b bg-card/90 px-3 backdrop-blur md:px-6">
          <Suspense fallback={null}>
            <MobileNav badge={badge} ordersBadge={ordersBadge} />
          </Suspense>
          <CommandMenu />
          <div className="ml-auto flex items-center gap-2">
            <Link href="/" target="_blank" className="admin-btn h-9">
              <ExternalLink className="size-4" aria-hidden />
              <span className="hidden sm:inline">View site</span>
              <span className="sr-only">(opens in a new tab)</span>
            </Link>
            <Suspense fallback={<div className="h-9 w-24" />}>
              <UserCard />
            </Suspense>
          </div>
        </header>
        <main className="min-w-0 flex-1 p-4 md:p-6">
          <div className="mx-auto w-full max-w-[1440px]">
            <Suspense fallback={<Skeleton />}>{children}</Suspense>
          </div>
        </main>
      </div>
    </div>
  );
}
