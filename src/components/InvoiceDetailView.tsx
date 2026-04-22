import type { Invoice } from "../data/sampleInvoices";
import {
  dangerButtonClass,
  panelClass,
  primaryPlainButtonClass,
  subtleButtonClass,
} from "../utils/classes";
import { cn } from "../utils/cn";
import { formatCurrency, formatDueDate } from "../utils/invoice";
import { StatusBadge } from "./StatusBadge";
import { ArrowLeftIcon } from "./icons";

type InvoiceDetailViewProps = {
  invoice: Invoice;
  onBack: () => void;
  onDelete: () => void;
  onEdit: () => void;
  onMarkAsPaid: () => void;
};

export function InvoiceDetailView({
  invoice,
  onBack,
  onDelete,
  onEdit,
  onMarkAsPaid,
}: InvoiceDetailViewProps) {
  return (
    <section className="grid gap-8">
      <button
        type="button"
        className="inline-flex items-center gap-3 py-2 text-[15px] font-bold text-(--text-strong) transition hover:text-(--accent) focus-visible:text-(--accent) focus-visible:outline-none"
        onClick={onBack}
      >
        <ArrowLeftIcon />
        <span>Go back</span>
      </button>

      <div className={cn(panelClass, "flex items-center justify-between gap-4 px-8 py-6 max-md:flex-col max-md:items-stretch max-md:px-6")}>
        <div className="flex flex-wrap items-center gap-4 max-md:justify-between">
          <span className="text-[15px] text-(--text-muted)">Status</span>
          <StatusBadge status={invoice.status} />
        </div>

        <div className="flex flex-wrap items-center gap-3 max-md:justify-between">
          <button type="button" className={subtleButtonClass} onClick={onEdit}>
            Edit
          </button>
          <button type="button" className={dangerButtonClass} onClick={onDelete}>
            Delete
          </button>
          <button
            type="button"
            className={primaryPlainButtonClass}
            onClick={onMarkAsPaid}
            disabled={invoice.status !== "pending"}
          >
            Mark as Paid
          </button>
        </div>
      </div>

      <article className={cn(panelClass, "p-12 max-md:p-6")}>
        <div className="grid gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <h1 className="m-0 leading-tight text-(--text-strong)">#{invoice.id}</h1>
            <p className="mb-0 mt-2 text-(--text-muted)">{invoice.description}</p>
          </div>

          <address className="grid gap-0.5 text-right text-[15px] text-(--text-muted) max-md:text-left">
            <span>{invoice.senderAddress.street}</span>
            <span>{invoice.senderAddress.city}</span>
            <span>{invoice.senderAddress.postCode}</span>
            <span>{invoice.senderAddress.country}</span>
          </address>
        </div>

        <div className="mt-9 grid gap-8 md:grid-cols-3">
          <div className="grid gap-8">
            <div>
              <p className="mb-3 mt-0 text-[15px] text-(--text-muted)">Invoice Date</p>
              <strong className="text-(--text-strong)">{formatDueDate(invoice.createdAt)}</strong>
            </div>
            <div>
              <p className="mb-3 mt-0 text-[15px] text-(--text-muted)">Payment Due</p>
              <strong className="text-(--text-strong)">{formatDueDate(invoice.paymentDue)}</strong>
            </div>
          </div>

          <div>
            <p className="mb-3 mt-0 text-[15px] text-(--text-muted)">Bill To</p>
            <strong className="text-(--text-strong)">{invoice.clientName}</strong>
            <address className="mt-4 grid gap-0.5 text-[15px] text-(--text-muted)">
              <span>{invoice.clientAddress.street}</span>
              <span>{invoice.clientAddress.city}</span>
              <span>{invoice.clientAddress.postCode}</span>
              <span>{invoice.clientAddress.country}</span>
            </address>
          </div>

          <div>
            <p className="mb-3 mt-0 text-[15px] text-(--text-muted)">Sent to</p>
            <strong className="text-(--text-strong)">{invoice.clientEmail}</strong>
          </div>
        </div>

        <div className="mt-12 overflow-hidden rounded-lg">
          <div className="bg-(--surface-soft) p-8">
            <div className="mb-8 hidden grid-cols-[2fr_0.5fr_1fr_1fr] gap-4 text-[15px] text-(--text-muted) md:grid md:justify-items-end [&>*:first-child]:justify-self-start">
              <span>Item Name</span>
              <span>QTY.</span>
              <span>Price</span>
              <span>Total</span>
            </div>

            {invoice.items.map((item) => (
              <div
                key={`${invoice.id}-${item.name}`}
                className="grid items-center gap-3 rounded-lg py-2 md:grid-cols-[2fr_0.5fr_1fr_1fr] md:gap-4 md:justify-items-end [&>*:first-child]:justify-self-start [&+&]:mt-4"
              >
                <strong className="text-(--text-strong)">{item.name}</strong>
                <span className="font-bold text-(--text-muted)">{item.quantity}</span>
                <span className="font-bold text-(--text-muted)">{formatCurrency(item.price)}</span>
                <strong className="text-(--text-strong)">{formatCurrency(item.total)}</strong>
              </div>
            ))}
          </div>

          <div className="flex items-center font-medium justify-between gap-4 bg-(--surface-strong) p-8 text-white">
            <span>Amount Due</span>
            <strong className="text-[30px]">{formatCurrency(invoice.total)}</strong>
          </div>
        </div>
      </article>
    </section>
  );
}
