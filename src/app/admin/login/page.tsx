import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, BarChart3, Inbox, ShoppingBag } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";
import { Speedometer } from "@/components/admin/speedometer";
import { SITE_NAME } from "@/lib/brand";
import { getSession } from "@/server/admin";

export const metadata: Metadata = { title: `Sign in · ${SITE_NAME}`, robots: { index: false, follow: false } };

const FEATURES = [
  { icon: BarChart3, text: "Sales and lead trends at a glance" },
  { icon: ShoppingBag, text: "Orders and receipts in one queue" },
  { icon: Inbox, text: "Every enquiry, followed up" },
];

/** Someone already signed in goes straight to the dashboard. */
async function SkipIfSignedIn() {
  const session = await getSession();
  if (session?.user?.email) redirect("/admin/");
  return null;
}

export default function LoginPage() {
  return (
    <div className="admin grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
      <Suspense fallback={null}>
        <SkipIfSignedIn />
      </Suspense>

      <aside className="relative hidden overflow-hidden bg-admin-bar text-admin-nav-ink lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Image src="/images/company/showroom.jpg" alt="" fill priority sizes="55vw" className="object-cover opacity-30" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-admin-bar via-admin-bar/80 to-admin-bar/40" />
        <div aria-hidden className="absolute -top-10 right-16 h-[120%] w-10 rotate-[18deg] bg-primary" />
        <div aria-hidden className="absolute -top-10 right-2 h-[120%] w-4 rotate-[18deg] bg-primary/50" />

        <Image src="/images/brand/logo-on-dark.png" alt={SITE_NAME} width={1751} height={851} priority className="relative h-auto w-52" />
        <div className="relative max-w-md">
          <Speedometer className="-ml-6 h-48 w-72" />
          <p className="headline text-4xl leading-tight">Run the whole lot from one screen.</p>
          <ul className="mt-6 space-y-3 text-sm text-admin-nav-muted">
            {FEATURES.map((f) => (
              <li key={f.text} className="flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-lg bg-white/10 text-white"><f.icon className="size-4" aria-hidden /></span>
                {f.text}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-xs text-admin-nav-muted">Staff access only.</p>
      </aside>

      <main className="flex flex-col items-center justify-center bg-card p-6">
        <div className="page-in w-full max-w-sm">
          <Image src="/images/brand/logo.png" alt={SITE_NAME} width={1751} height={851} priority className="mx-auto mb-8 h-auto w-48 lg:hidden" />
          <h1 className="text-3xl">Welcome back.</h1>
          <p className="mt-2 mb-8 text-sm text-muted-foreground">Sign in to your {SITE_NAME} dashboard.</p>
          <LoginForm />
          <Link href="/" className="mt-8 flex items-center justify-center gap-1.5 text-sm text-muted-foreground outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring">
            <ArrowLeft className="size-4" aria-hidden /> Back to the website
          </Link>
        </div>
      </main>
    </div>
  );
}
