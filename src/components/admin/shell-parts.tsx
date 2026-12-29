import { LogOut } from "lucide-react";
import { db } from "@/lib/db";
import { UNPRICED_DELIVERY } from "@/lib/order-shared";
import { getSession } from "@/server/admin";
import { logout } from "@/server/actions/admin/auth";

/**
 * Count of NEW leads next to "Leads" in the sidebar. The layout streams it independently of the page,
 * so it checks the session itself.
 */
export async function NewLeadsBadge() {
  const session = await getSession();
  if (!session?.user) return null;
  const n = await db.submission.count({ where: { status: "NEW" } }).catch(() => 0);
  if (!n) return null;
  return <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground tabular-nums">{n > 99 ? "99+" : n}</span>;
}

/** Orders that need an action: new ones, receipts to check, and paid deliveries still to be priced. */
export async function OrdersBadge() {
  const session = await getSession();
  if (!session?.user) return null;
  const n = await db.order.count({ where: { OR: [{ status: { in: ["NEW", "PROOF_SUBMITTED"] } }, UNPRICED_DELIVERY] } }).catch(() => 0);
  if (!n) return null;
  return <span className="rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground tabular-nums">{n > 99 ? "99+" : n}</span>;
}

/** Who is signed in, and sign-out, at the right end of the top bar. */
export async function UserCard() {
  const session = await getSession();
  const email = session?.user?.email ?? "";
  const name = email.split("@")[0] || "admin";
  return (
    <div className="flex items-center gap-2 border-l pl-2 md:pl-3">
      <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-admin-bar text-sm font-bold text-white uppercase ring-2 ring-primary ring-offset-1">{name.charAt(0)}</span>
      <span className="hidden min-w-0 leading-tight md:block">
        <span className="block max-w-40 truncate text-sm font-semibold">{name}</span>
        <span className="block text-[11px] text-muted-foreground">Administrator</span>
      </span>
      <form action={logout}>
        <button type="submit" aria-label="Sign out" title="Sign out" className="admin-icon-btn size-9">
          <LogOut className="size-4" aria-hidden />
        </button>
      </form>
    </div>
  );
}
