import { Dashboard } from "@/components/admin/dashboard/dashboard";
import { dashboardData } from "@/lib/dashboard-data";
import { requireAdmin } from "@/server/admin";

export default async function Overview() {
  await requireAdmin();
  const data = await dashboardData();
  const hour = Number(new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: "America/New_York" }).format(new Date()));
  return <Dashboard data={data} greeting={hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"} />;
}
