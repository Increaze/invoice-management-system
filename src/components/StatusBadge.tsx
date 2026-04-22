import type { InvoiceStatus } from "../data/sampleInvoices";
import { cn } from "../utils/cn";
import { statusLabel } from "../utils/invoice";

export function StatusBadge({ status }: { status: InvoiceStatus }) {
  const badgeClass = {
    paid: "bg-(--badge-paid-bg) text-(--badge-paid-text)",
    pending: "bg-(--badge-pending-bg) text-(--badge-pending-text)",
    draft: "bg-(--badge-draft-bg) text-(--badge-draft-text)",
  }[status];

  return (
    <span
      className={cn(
        "inline-flex min-w-26 items-center justify-center gap-2.25 rounded-md px-4 py-3.25 font-bold",
        badgeClass,
      )}
    >
      <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
      <span>{statusLabel(status)}</span>
    </span>
  );
}
