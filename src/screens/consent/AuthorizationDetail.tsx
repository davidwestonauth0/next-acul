import React from "react";

type Money = { value?: string | number; currency?: string };
type Breakdown = {
  subtotal?: string | number;
  shipping?: string | number;
  tax?: string | number;
  discount?: string | number;
  currency?: string;
  [key: string]: string | number | undefined;
};
type Item = {
  product_name?: string;
  product_id?: string;
  sku?: string;
  quantity?: number | string;
  unit_price?: string | number;
  size?: string;
  color?: string;
  [key: string]: string | number | undefined;
};
type Merchant = { name?: string; id?: string };

type PurchaseDetail = {
  type?: string;
  merchant?: Merchant;
  amount?: Money;
  breakdown?: Breakdown;
  items?: Item[];
  locations?: string[];
  actions?: string[];
  [key: string]: unknown;
};

const PURCHASE_FIELDS = new Set([
  "type",
  "merchant",
  "amount",
  "breakdown",
  "items",
  "locations",
  "actions",
]);

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

const formatMoney = (value: string | number | undefined, currency?: string) => {
  if (value === undefined || value === null || value === "") return "";
  const num = typeof value === "string" ? Number(value) : value;
  if (Number.isNaN(num)) return String(value);
  if (currency) {
    try {
      return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency,
      }).format(num);
    } catch {
      // fall through
    }
  }
  return num.toFixed(2);
};

const titleCase = (s: string) =>
  s
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());

const humanizeType = (t?: string) =>
  t ? titleCase(t).replace(/\bPurchase\b/, "purchase") : "Authorisation";

const looksLikePurchase = (d: Record<string, unknown>) =>
  isRecord(d.amount) || isRecord(d.merchant) || Array.isArray(d.items);

const PurchaseSummary: React.FC<{ detail: PurchaseDetail }> = ({ detail }) => {
  const merchant = detail.merchant ?? {};
  const amount = detail.amount ?? {};
  const breakdown = detail.breakdown ?? {};
  const currency = amount.currency ?? breakdown.currency;
  const items = detail.items ?? [];
  const breakdownRows = (
    [
      ["Subtotal", breakdown.subtotal],
      ["Shipping", breakdown.shipping],
      ["Tax", breakdown.tax],
      ["Discount", breakdown.discount],
    ] as Array<[string, string | number | undefined]>
  ).filter(([, v]) => v !== undefined && v !== "");

  return (
    <div className="rounded border border-border bg-card mb-5 overflow-hidden">
      {(merchant.name || merchant.id) && (
        <div className="px-4 py-3 border-b border-border bg-muted/40">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Merchant
          </p>
          <p className="text-sm font-medium text-foreground">
            {merchant.name ?? merchant.id}
          </p>
        </div>
      )}

      {items.length > 0 && (
        <ul className="divide-y divide-border">
          {items.map((item, i) => {
            const subtitleParts = [
              item.size && `Size ${item.size}`,
              item.color && `Color ${item.color}`,
              item.sku,
            ].filter(Boolean) as string[];
            const lineTotal =
              item.quantity !== undefined && item.unit_price !== undefined
                ? Number(item.quantity) * Number(item.unit_price)
                : undefined;
            return (
              <li key={i} className="px-4 py-3 flex items-start gap-3 text-sm">
                <span className="text-muted-foreground tabular-nums w-8 shrink-0">
                  {item.quantity ?? 1}×
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-foreground">
                    {item.product_name ?? item.product_id ?? "Item"}
                  </p>
                  {subtitleParts.length > 0 && (
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {subtitleParts.join(" · ")}
                    </p>
                  )}
                </div>
                <span className="text-foreground tabular-nums">
                  {formatMoney(lineTotal ?? item.unit_price, currency)}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      {(breakdownRows.length > 0 || amount.value !== undefined) && (
        <div className="px-4 py-3 border-t border-border bg-muted/30 text-sm">
          {breakdownRows.map(([label, value]) => (
            <div key={label} className="flex justify-between py-0.5 text-muted-foreground">
              <span>{label}</span>
              <span className="tabular-nums">{formatMoney(value, currency)}</span>
            </div>
          ))}
          {amount.value !== undefined && (
            <div className="flex justify-between pt-2 mt-2 border-t border-border text-foreground font-medium">
              <span>Total</span>
              <span className="tabular-nums">
                {formatMoney(amount.value, currency)}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const renderValue = (value: unknown): React.ReactNode => {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return <span className="text-foreground">{String(value)}</span>;
  }
  if (Array.isArray(value)) {
    return (
      <ul className="space-y-0.5">
        {value.map((v, i) => (
          <li key={i} className="text-foreground">
            {typeof v === "object" ? JSON.stringify(v) : String(v)}
          </li>
        ))}
      </ul>
    );
  }
  if (isRecord(value)) {
    return (
      <dl className="space-y-0.5">
        {Object.entries(value).map(([k, v]) => (
          <div key={k} className="flex gap-2 text-xs">
            <dt className="text-muted-foreground">{titleCase(k)}:</dt>
            <dd className="text-foreground">{String(v)}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return null;
};

const GenericDetail: React.FC<{ detail: Record<string, unknown> }> = ({ detail }) => {
  const entries = Object.entries(detail).filter(([k]) => k !== "type");
  if (entries.length === 0) return null;
  return (
    <div className="rounded border border-border bg-card mb-5">
      <dl className="divide-y divide-border">
        {entries.map(([key, value]) => (
          <div key={key} className="px-4 py-3 grid grid-cols-3 gap-3 text-sm">
            <dt className="text-muted-foreground col-span-1">{titleCase(key)}</dt>
            <dd className="col-span-2">{renderValue(value)}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

const ContextRow: React.FC<{ label: string; values?: string[] }> = ({ label, values }) => {
  if (!values || values.length === 0) return null;
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs text-muted-foreground mb-1">
      <span className="uppercase tracking-[0.18em]">{label}</span>
      <span className="text-foreground break-all">{values.join(", ")}</span>
    </div>
  );
};

export const AuthorizationDetailCard: React.FC<{ detail: Record<string, unknown> }> = ({ detail }) => {
  const purchase = looksLikePurchase(detail);
  const extras = Object.fromEntries(
    Object.entries(detail).filter(([k]) => !PURCHASE_FIELDS.has(k))
  );

  return (
    <section className="mb-5">
      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mb-2">
        {humanizeType(typeof detail.type === "string" ? detail.type : undefined)}
      </p>

      {purchase ? (
        <PurchaseSummary detail={detail as PurchaseDetail} />
      ) : (
        <GenericDetail detail={detail} />
      )}

      <ContextRow label="For" values={detail.locations as string[] | undefined} />
      <ContextRow label="Allows" values={detail.actions as string[] | undefined} />

      {purchase && Object.keys(extras).length > 0 && (
        <GenericDetail detail={extras} />
      )}

      <details className="mt-2 text-xs">
        <summary className="cursor-pointer text-muted-foreground hover:text-foreground select-none">
          View technical details
        </summary>
        <pre className="mt-2 font-mono text-[11px] text-muted-foreground whitespace-pre-wrap break-words bg-muted/40 p-3 rounded border border-border">
          {JSON.stringify(detail, null, 2)}
        </pre>
      </details>
    </section>
  );
};
