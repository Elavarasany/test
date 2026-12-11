import { useState } from 'react';
import './SalesReceipt.css';

const DEFAULT_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrD1WExJPuC0VeVbjZ7m4GnqB6LEFgrOF_qS2vITwrDtV2LgZjcuAM6Sina67t3gonHXzFtlfX-4BfYNFS-XE8qSBH7E5a8c_n5slrpSaggxrsce-WlcxVA_i6NFFJTEdZoH3V_phWCHM-M7udDmaAqPwXdG9c1CzR6VuZV2a67g2UTOydxEZyjD8HMcCZWyMclXZVK9sncT0h8czvAV3NiU5QBEKnH8xQJJ9ha9smLEi9ujP33yP1ndX7Q';

const DEFAULT_RECEIPT = {
  invoiceNumber: 'NMK/2026-27/000002',
  dateTimeDisplay: '10 Dec 2026, 11:21 pm',
  customerName: 'elavarasan',
  customerId: 'NMK-0001',
  phone: '9629013209',
  cashier: 'admin',
  items: [
    {
      id: 'item-1',
      frameName: 'Ray-Ban',
      variant: 'Medium / black',
      sku: 'NMK-3-LARGE-BLUE-1796972166696',
      hasLens: true,
      coating: 'mass',
      lensBrand: 'loos',
      lensPrice: 1500,
      qty: 1,
      rate: 3499,
    },
  ],
  prescription: {
    enabled: true,
    visionType: 'Single Vision',
    right: { sph: '-1.00', cyl: '-0.25', axis: '50', add: '—' },
    left: { sph: '-1.00', cyl: '-0.25', axis: '50', add: '—' },
  },
  payments: [{ id: 'pay-1', method: 'CASH', amount: 3499 }],
  discount: 0,
  footerNote: 'Thank you for shopping with NMK Opticals.',
  taxNote: 'POS-generated receipt · No GST charged',
};

function formatINR(amount) {
  const safe = Number.isFinite(amount) ? amount : 0;
  const formatted = Math.abs(safe).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return safe < 0 ? `-₹${formatted}` : `₹${formatted}`;
}

export default function SalesReceipt({
  receipt = DEFAULT_RECEIPT,
  logoUrl = DEFAULT_LOGO_URL,
}) {
  const [logoError, setLogoError] = useState(false);

  const subtotal = receipt.items.reduce(
    (sum, item) => sum + Math.max(0, item.qty) * Math.max(0, item.rate),
    0
  );
  const discountAmount = Math.min(subtotal, Math.max(0, receipt.discount || 0));
  const grandTotal = Math.max(0, subtotal - discountAmount);
  const paidTotal = receipt.payments.reduce(
    (sum, p) => sum + Math.max(0, p.amount || 0),
    0
  );
  const balanceDue = Math.max(0, grandTotal - paidTotal);

  return (
    <main className="min-h-screen flex items-start justify-center p-gutter-md bg-light-surface font-body text-light-on-surface antialiased">
      <article
        id="receipt-sheet"
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-paper p-gutter-lg shadow-sm max-w-2xl w-full min-h-[960px] flex flex-col justify-between gap-gutter-lg"
      >
        <div className="flex flex-col gap-gutter-md flex-1">
          {/* Store Masthead */}
          <header className="pb-gutter-md border-b border-light-outline-variant flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              {!logoError ? (
                <img
                  src={logoUrl}
                  alt="NMK Opticals — Karthikeyan Vision Center"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-14 w-auto shrink-0 rounded-sm object-contain"
                />
              ) : (
                <div className="h-14 w-14 shrink-0 rounded-sm bg-accent border border-light-outline-variant flex items-center justify-center text-light-primary">
                  <svg
                    viewBox="0 0 48 48"
                    className="w-9 h-9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="14" cy="25" r="8" />
                    <circle cx="34" cy="25" r="8" />
                    <path d="M22 25c1.2-1.8 2.8-1.8 4 0" />
                    <path d="M6 24l3-7M42 24l-3-7" />
                  </svg>
                </div>
              )}

              <div className="flex flex-col gap-gutter-xs">
                <h1 className="font-display text-headline-lg text-light-primary tracking-wide">
                  NMK OPTICALS
                </h1>
                <p className="font-body text-body-sm text-light-on-surface-variant uppercase tracking-widest">
                  Karthikeyan Vision Center
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:items-end gap-gutter-xs shrink-0">
              <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
                POS SALES RECEIPT
              </span>
              <span className="font-mono text-mono-md text-light-primary tabular-nums">
                {receipt.invoiceNumber}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                {receipt.dateTimeDisplay}
              </span>
            </div>
          </header>

          {/* Customer & Cashier Tonal Strip */}
          <section
            aria-label="Receipt metadata"
            className="bg-accent rounded-sm px-gutter-md py-gutter-sm"
          >
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-gutter-md gap-y-gutter-sm">
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <dt className="font-body text-body-sm text-light-on-surface-variant">
                  Customer
                </dt>
                <dd className="font-title text-title-sm text-light-on-surface truncate">
                  {receipt.customerName || 'Walk-in Customer'}
                </dd>
              </div>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <dt className="font-body text-body-sm text-light-on-surface-variant">
                  Customer ID
                </dt>
                <dd className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                  {receipt.customerId || '—'}
                </dd>
              </div>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <dt className="font-body text-body-sm text-light-on-surface-variant">
                  Phone
                </dt>
                <dd className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                  {receipt.phone || '—'}
                </dd>
              </div>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <dt className="font-body text-body-sm text-light-on-surface-variant">
                  Cashier
                </dt>
                <dd className="font-title text-title-sm text-light-on-surface truncate">
                  {receipt.cashier || 'admin'}
                </dd>
              </div>
            </dl>
          </section>

          {/* Line Items Table */}
          <section aria-label="Line items" className="pt-gutter-xs">
            <div className="w-full overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-light-outline-variant">
                    <th className="py-gutter-sm pr-gutter-md font-label text-label-md uppercase text-light-on-surface-variant">
                      ITEM
                    </th>
                    <th className="py-gutter-sm px-gutter-md font-label text-label-md text-right uppercase text-light-on-surface-variant">
                      QTY
                    </th>
                    <th className="py-gutter-sm px-gutter-md font-label text-label-md text-right uppercase text-light-on-surface-variant">
                      RATE
                    </th>
                    <th className="py-gutter-sm pl-gutter-md font-label text-label-md text-right uppercase text-light-on-surface-variant">
                      TOTAL
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {receipt.items.map((item) => (
                    <tr key={item.id}>
                      <td className="py-gutter-md pr-gutter-md">
                        <div className="flex flex-col gap-gutter-xs">
                          <span className="font-title text-title-sm text-light-on-surface">
                            {item.frameName}
                          </span>
                          {(item.variant || item.sku) && (
                            <span className="font-body text-body-sm text-light-on-surface-variant">
                              {item.variant}
                              {item.variant && item.sku ? ' · ' : ''}
                              {item.sku && (
                                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                                  {item.sku}
                                </span>
                              )}
                            </span>
                          )}
                          {item.hasLens && (
                            <div className="inline-flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                              <span className="font-body text-body-sm text-light-on-surface-variant bg-accent px-gutter-sm py-gutter-xs rounded-sm">
                                Coating:{' '}
                                <strong className="font-title text-light-on-surface">
                                  {item.coating}
                                </strong>{' '}
                                · Lens Brand:{' '}
                                <strong className="font-title text-light-on-surface">
                                  {item.lensBrand}
                                </strong>{' '}
                                ·{' '}
                                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                                  {formatINR(item.lensPrice)}
                                </span>
                              </span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="py-gutter-md px-gutter-md text-right tabular-nums align-top font-mono text-mono-md text-light-on-surface">
                        {item.qty}
                      </td>
                      <td className="py-gutter-md px-gutter-md text-right tabular-nums align-top font-mono text-mono-md text-light-on-surface">
                        {formatINR(item.rate)}
                      </td>
                      <td className="py-gutter-md pl-gutter-md text-right tabular-nums align-top font-mono text-mono-md text-light-on-surface">
                        {formatINR(item.qty * item.rate)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Power Details */}
          {receipt.prescription?.enabled && (
            <section
              aria-label="Power details"
              className="pt-gutter-sm flex flex-col gap-gutter-sm"
            >
              <div className="flex items-center justify-between gap-gutter-md">
                <h2 className="font-title text-title-sm text-light-on-surface">
                  Power details
                </h2>
                <span className="font-label text-label-md text-light-secondary bg-accent px-gutter-sm py-gutter-xs rounded-sm">
                  {receipt.prescription.visionType}
                </span>
              </div>

              <div className="w-full border border-light-outline-variant rounded-sm overflow-hidden">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="bg-accent border-b border-light-outline-variant">
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md uppercase text-light-on-surface-variant">
                        EYE
                      </th>
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md uppercase text-light-on-surface-variant">
                        SPH
                      </th>
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md uppercase text-light-on-surface-variant">
                        CYL
                      </th>
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md uppercase text-light-on-surface-variant">
                        AXIS
                      </th>
                      <th className="py-gutter-sm px-gutter-md font-label text-label-md uppercase text-light-on-surface-variant">
                        ADD
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    <tr>
                      <td className="py-gutter-sm px-gutter-md font-label text-label-md text-light-primary">
                        RIGHT (OD)
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-mono text-mono-sm tabular-nums">
                        {receipt.prescription.right.sph}
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-mono text-mono-sm tabular-nums">
                        {receipt.prescription.right.cyl}
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-mono text-mono-sm tabular-nums">
                        {receipt.prescription.right.axis}
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        {receipt.prescription.right.add}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-gutter-sm px-gutter-md font-label text-label-md text-light-primary">
                        LEFT (OS)
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-mono text-mono-sm tabular-nums">
                        {receipt.prescription.left.sph}
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-mono text-mono-sm tabular-nums">
                        {receipt.prescription.left.cyl}
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-mono text-mono-sm tabular-nums">
                        {receipt.prescription.left.axis}
                      </td>
                      <td className="py-gutter-sm px-gutter-md font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                        {receipt.prescription.left.add}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>

        {/* Bottom Anchored Summary */}
        <div className="flex flex-col gap-gutter-md">
          <section
            aria-label="Payment and totals"
            className="pt-gutter-md border-t border-light-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg items-start"
          >
            {/* Payment Details */}
            <div className="bg-accent rounded-sm p-gutter-md flex flex-col gap-gutter-sm">
              <h2 className="font-title text-title-sm text-light-on-surface">
                Payment details
              </h2>
              {receipt.payments.map((payment) => (
                <div
                  key={payment.id}
                  className="flex items-center justify-between gap-gutter-md"
                >
                  <span className="font-label text-label-md uppercase text-light-on-surface-variant">
                    {payment.method}
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    {formatINR(payment.amount)}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs border-t border-light-outline-variant">
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Paid now
                </span>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {formatINR(paidTotal)}
                </span>
              </div>
              {balanceDue > 0 && (
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-body text-body-sm text-light-error">
                    Balance due
                  </span>
                  <span className="font-mono text-mono-sm text-light-error tabular-nums">
                    {formatINR(balanceDue)}
                  </span>
                </div>
              )}
            </div>

            {/* Totals Breakdown */}
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex items-baseline justify-between gap-gutter-md">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Subtotal
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {formatINR(subtotal)}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-gutter-md pb-gutter-sm border-b border-light-primary">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Discount
                </span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  – {formatINR(discountAmount)}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-gutter-md pt-gutter-xs">
                <span className="font-title text-title-md text-light-on-surface">
                  Grand total
                </span>
                <span className="font-display text-headline-lg text-light-primary tabular-nums">
                  {formatINR(grandTotal)}
                </span>
              </div>
            </div>
          </section>

          {/* Receipt Footer */}
          <footer className="pt-gutter-md border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-gutter-xs">
            <p className="font-title text-title-sm text-light-on-surface">
              {receipt.footerNote}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {receipt.taxNote}
            </p>
          </footer>
        </div>
      </article>
    </main>
  );
}