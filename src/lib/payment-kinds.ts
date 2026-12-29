/** The fields each type of payment method asks for (docs/10). Shared by the dashboard, its action and the order page. */
export const PAYMENT_KINDS = ["BANK", "HANDLE", "MOBILE", "REMITTANCE", "CRYPTO", "MANUAL"] as const;
export type PaymentKindName = (typeof PAYMENT_KINDS)[number];

type Field = { key: string; label: string; required?: boolean };

export const KINDS: Record<PaymentKindName, { label: string; qr?: boolean; fields: Field[] }> = {
  BANK: {
    label: "Bank transfer",
    fields: [
      { key: "holder", label: "Account holder", required: true },
      { key: "bank", label: "Bank name", required: true },
      { key: "account", label: "Account number or IBAN", required: true },
      { key: "swift", label: "SWIFT / BIC" },
      { key: "routing", label: "Routing or sort code" },
      { key: "bankAddress", label: "Bank address" },
    ],
  },
  HANDLE: {
    label: "Wallet or payment app",
    qr: true,
    fields: [
      { key: "handle", label: "Email, phone or username", required: true },
      { key: "holder", label: "Account name", required: true },
    ],
  },
  MOBILE: {
    label: "Mobile money",
    fields: [
      { key: "number", label: "Mobile money number", required: true },
      { key: "holder", label: "Registered name", required: true },
      { key: "country", label: "Country" },
    ],
  },
  REMITTANCE: {
    label: "Money transfer service",
    fields: [
      { key: "receiver", label: "Receiver full name", required: true },
      { key: "city", label: "City", required: true },
      { key: "country", label: "Country", required: true },
    ],
  },
  CRYPTO: {
    label: "Cryptocurrency",
    qr: true,
    fields: [
      { key: "address", label: "Wallet address", required: true },
      { key: "network", label: "Network", required: true },
    ],
  },
  MANUAL: { label: "Instructions only", fields: [] },
};

/** The stored JSON as plain strings, limited to the keys this kind knows. */
export function fieldValues(kind: PaymentKindName, stored: unknown): Record<string, string> {
  const source = (typeof stored === "object" && stored !== null ? stored : {}) as Record<string, unknown>;
  return Object.fromEntries(KINDS[kind].fields.flatMap(({ key }) => (typeof source[key] === "string" && source[key] ? [[key, source[key]]] : [])));
}

/** Labels of what still has to be filled in before customers can use the method. */
export function missingDetails(kind: PaymentKindName, values: Record<string, string>, instructions: string): string[] {
  if (kind === "MANUAL") return instructions ? [] : ["Instructions"];
  return KINDS[kind].fields.filter((f) => f.required && !values[f.key]).map((f) => f.label);
}

export function detailRows(kind: PaymentKindName, stored: unknown): { label: string; value: string }[] {
  const values = fieldValues(kind, stored);
  return KINDS[kind].fields.flatMap((f) => (values[f.key] ? [{ label: f.label, value: values[f.key] }] : []));
}
