import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { TrackForm } from "@/components/track/track-form";
import { SITE_EMAIL, SITE_PHONE, SITE_PHONE_HREF, SITE_NAME } from "@/lib/brand";
import { parseNumber } from "@/lib/tracking";

export const metadata: Metadata = { title: `Track your delivery - ${SITE_NAME}`, description: "Enter your tracking number to see where your vehicle or order is.", alternates: { canonical: "/track/" } };

async function Lookup({ searchParams }: { searchParams: PageProps<"/track">["searchParams"] }) {
  const { n } = await searchParams;
  const given = typeof n === "string" ? n.slice(0, 20) : "";
  const number = parseNumber(given);
  if (number) redirect(`/track/${number}/`);
  return <TrackForm value={given} error={given ? "Tracking numbers are 8 characters and start with VX." : undefined} />;
}

export default function TrackPage({ searchParams }: PageProps<"/track">) {
  return (
    <div className="mx-auto max-w-[640px] px-5 py-14 md:py-20">
      <h1 className="headline text-[34px] leading-[1.15] md:text-[44px]">Track your delivery</h1>
      <p className="mt-3 mb-8 text-label-muted">Your tracking number is in the email we sent when your delivery was booked.</p>
      <Suspense fallback={<TrackForm />}>
        <Lookup searchParams={searchParams} />
      </Suspense>
      <p className="mt-8 text-sm">
        No number yet, or something looks wrong? Email <a className="font-semibold text-brand-red underline" href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a> or call <a className="font-semibold text-brand-red underline" href={SITE_PHONE_HREF}>{SITE_PHONE}</a>.
      </p>
    </div>
  );
}
