import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { CopyButton } from "@/components/cart/copy-button";
import { ProofForm } from "@/components/cart/proof-form";
import { SITE_EMAIL, SITE_NAME } from "@/lib/brand";
import { money } from "@/lib/catalog-types";
import { countryName } from "@/lib/countries";
import { detailRows } from "@/lib/payment-kinds";
import { db } from "@/lib/db";
import { STATUS_LABEL } from "@/lib/order-shared";
import { releaseExpired } from "@/server/order-expiry";
import { validToken } from "@/server/orders";

export const metadata: Metadata = { title: `Your order - ${SITE_NAME}`, robots: { index: false, follow: false } };

const dateFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "UTC", timeZoneName: "short" });

async function OrderView({ params }: { params: Promise<{ id: string; token: string }> }) {
  const { id, token } = await params;
  if (!validToken(id, token)) notFound();
  // The expiry check reads the clock, so this render must belong to a request.
  await connection();
  await releaseExpired();
  // Receipt bytes are never selected here.
  const order = await db.order.findUnique({
    where: { id },
    include: { items: true, shipment: { select: { number: true } }, paymentMethod: { select: { name: true, enabled: true, details: true, kind: true, fields: true, qr: true, qrType: true } }, proofs: { select: { id: true, status: true, amountClaimed: true, rejectReason: true, createdAt: true }, orderBy: { createdAt: "desc" } } },
  });
  if (!order) notFound();

  const due = order.amountPaid === 0 ? order.depositDue : order.total - order.amountPaid;
  const canPay = order.status === "AWAITING_PAYMENT" || order.status === "DEPOSIT_PAID";
  // Newest first: an older rejection is not repeated once a later receipt was accepted.
  const lastRejected = order.proofs[0]?.status === "REJECTED" ? order.proofs[0] : undefined;
  // Only the expiry sweep leaves a past hold on a cancelled order; staff cancellation clears it.
  const expired = order.status === "CANCELLED" && order.holdUntil !== null && order.amountPaid === 0;
  // A method switched off after the order (e.g. a compromised account) must not be paid into.
  const method = order.paymentMethod?.enabled ? order.paymentMethod : null;
  const unpriced = order.fulfilment === "DELIVERY" && !order.deliverySet;
  const row = "flex justify-between gap-4 py-1";

  return (
    <div className="mx-auto max-w-[760px] px-5 py-10 md:px-8">
      <p className="text-sm text-label-muted">Order {order.number}</p>
      <h1 className="mt-1 text-[32px] leading-[1.25] font-bold">{STATUS_LABEL[order.status]}</h1>
      <p className="mt-1 text-sm text-label-muted">Placed {dateFmt.format(order.createdAt)}. Keep this page address: it is how you come back to your order.</p>

      {order.status === "NEW" && <p className="mt-6 border border-option-border/60 p-4">We will reply with the payment details. Please do not pay before then.</p>}
      {order.status === "PROOF_SUBMITTED" && <p className="mt-6 border border-option-border/60 p-4">We received your receipt and are checking that the money arrived. This can take a little while.</p>}
      {order.status === "PAID" && <p className="mt-6 border border-option-border/60 p-4">{unpriced ? "Payment for your items received. Thank you! We will confirm the delivery cost and contact you." : `Payment received in full. Thank you! We will arrange ${order.fulfilment === "PICKUP" ? "your pickup" : "delivery"} and contact you.`}</p>}
      {order.status === "DISPATCHED" && <p className="mt-6 border border-option-border/60 p-4">Your order is on its way.</p>}
      {order.status === "DELIVERED" && <p className="mt-6 border border-option-border/60 p-4">Delivered. Thank you for your order.</p>}
      {order.status === "CANCELLED" && <p className="mt-6 border border-option-border/60 p-4">{expired ? `We held this order for 24 hours and received no receipt, so it was cancelled. Already paid? Email your receipt and order number ${order.number} to ${SITE_EMAIL}.` : `This order was cancelled. Questions? Email ${SITE_EMAIL}.`}</p>}

      {order.shipment && (
        <p className="mt-6">
          <Link href={`/track/${order.shipment.number}/`} className="inline-block bg-brand-red px-6 py-3 font-bold text-paper slant hover:bg-brand-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red">Track your delivery ({order.shipment.number})</Link>
        </p>
      )}

      {canPay && (
        <section aria-labelledby="pay-h" className="mt-6 border-2 border-ink p-5">
          <h2 id="pay-h" className="text-xl font-bold">
            Pay {money(due)}
          </h2>
          {order.status === "DEPOSIT_PAID" && <p className="mt-1 text-sm">Deposit received. The balance of {money(due)} is due before dispatch.</p>}
          {order.message && <p className="mt-3 whitespace-pre-wrap">{order.message}</p>}
          {method ? (
            <>
              <h3 className="mt-4 font-semibold">{method.name}</h3>
              <dl className="mt-1 divide-y divide-option-border/60">
                {[...detailRows(method.kind, method.fields), { label: "Payment reference", value: order.number }].map((r) => (
                  <div key={r.label} className="flex items-center justify-between gap-3 py-2">
                    <div className="min-w-0">
                      <dt className="text-xs text-label-muted">{r.label}</dt>
                      <dd className="font-semibold break-all">{r.value}</dd>
                    </div>
                    <CopyButton value={r.value} label={r.label} />
                  </div>
                ))}
              </dl>
              {method.qr && method.qrType && (
                // eslint-disable-next-line @next/next/no-img-element -- stored in the database, shown as a data URL
                <img src={`data:${method.qrType};base64,${Buffer.from(method.qr).toString("base64")}`} alt={`QR code for ${method.name}`} className="mt-3 size-48 object-contain" />
              )}
              <p className="mt-2 whitespace-pre-wrap">{method.details}</p>
              {order.holdUntil && <p className="mt-3 text-sm">Upload your receipt before {dateFmt.format(order.holdUntil)}, or the order is cancelled.</p>}
            </>
          ) : (
            <p role="alert" className="mt-3 font-medium">
              This payment method is not available right now. Please do not send money. Email {SITE_EMAIL} with your order number {order.number}.
            </p>
          )}
          {lastRejected && order.status !== "DEPOSIT_PAID" && <p role="alert" className="mt-3 text-sm font-medium text-destructive">Your last receipt was not accepted: {lastRejected.rejectReason}</p>}
          {method && (
            <>
              <h3 className="mt-6 mb-3 font-semibold">After you pay, upload your receipt</h3>
              <ProofForm id={order.id} token={token} amount={due} />
            </>
          )}
        </section>
      )}

      <section aria-labelledby="items-h" className="mt-8">
        <h2 id="items-h" className="mb-2 text-xl font-bold">Items</h2>
        <ul className="divide-y divide-option-border/60">
          {order.items.map((i) => (
            <li key={i.id} className="py-3">
              <p className={row}>
                <span className="font-semibold">{i.quantity} × {i.name}</span>
                <span>{money(i.unitPrice * i.quantity)}</span>
              </p>
              {(i.options as { group: string; choices: string[] }[]).map((o) => (
                <p key={o.group} className="text-xs text-label-muted">{o.group}: {o.choices.join(", ")}</p>
              ))}
            </li>
          ))}
        </ul>
        <div className="mt-2 border-t border-ink pt-2">
          <p className={row}><span>Subtotal</span><span>{money(order.subtotal)}</span></p>
          {order.discount > 0 && <p className={row}><span>Coupon</span><span>−{money(order.discount)}</span></p>}
          {order.fulfilment === "DELIVERY" && <p className={row}><span>Delivery</span><span>{unpriced ? "to be confirmed" : money(order.deliveryFee)}</span></p>}
          <p className={`${row} text-lg font-bold`}><span>Total{unpriced ? " before delivery" : ""}</span><span>{money(order.total)}</span></p>
          {order.amountPaid > 0 && <p className={row}><span>Paid so far</span><span>{money(order.amountPaid)}</span></p>}
        </div>
      </section>

      <section aria-labelledby="ship-h" className="mt-8 text-sm">
        <h2 id="ship-h" className="mb-2 text-xl font-bold">{order.fulfilment === "PICKUP" ? "Pickup" : "Delivery"}</h2>
        <p>{order.name} · {order.phone}</p>
        {order.address && <p className="whitespace-pre-wrap">{order.address}</p>}
        <p>{countryName(order.country)}</p>
      </section>
    </div>
  );
}

export default function OrderPage({ params }: PageProps<"/order/[id]/[token]">) {
  return (
    <Suspense fallback={<div className="h-96" />}>
      <OrderView params={params} />
    </Suspense>
  );
}
