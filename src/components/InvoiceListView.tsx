import type React from "react";
import type { Invoice, InvoiceStatus } from "../data/sampleInvoices";
import {
  newInvoiceButtonClass,
  subtleButtonClass,
} from "../utils/classes";
import { cn } from "../utils/cn";
import { formatCurrency, formatDueDate, statusLabel } from "../utils/invoice";
import { FILTERS } from "../utils/constants";
import { EmptyState } from "./EmptyState";
import { StatusBadge } from "./StatusBadge";
import { ArrowRightIcon, ChevronIcon, PlusIcon } from "./icons";

type InvoiceListViewProps = {
  filterRef: React.RefObject<HTMLDivElement | null>;
  invoices: Invoice[];
  isDev: boolean;
  isFilterOpen: boolean;
  selectedStatuses: InvoiceStatus[];
  totalLabel: string;
  onOpenCreate: () => void;
  onRestoreSampleData: () => void;
  onSelectInvoice: (invoiceId: string | null) => void;
  onShowEmptyState: () => void;
  onToggleFilter: () => void;
  onToggleStatus: (status: InvoiceStatus) => void;
};

export function InvoiceListView({
  filterRef,
  invoices,
  isDev,
  isFilterOpen,
  selectedStatuses,
  totalLabel,
  onOpenCreate,
  onRestoreSampleData,
  onSelectInvoice,
  onShowEmptyState,
  onToggleFilter,
  onToggleStatus,
}: InvoiceListViewProps) {
  return (
    <section className="w-full">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-6 ">
        <div>
          <h1 className="m-0 text-[clamp(1.9rem,3vw,2.25rem)] leading-tight font-bold text-(--text-strong)">
            Invoices
          </h1>
          <p className="mb-0 mt-1.5 text-[15px] font-medium text-(--text-muted)">
            {totalLabel}
          </p>
        </div>

        <div className="flex items-center gap-4 max-md:w-full max-md:justify-between">
          <div className="relative" ref={filterRef}>
            <button
              type="button"
              className="inline-flex items-center gap-3 py-2 text-[15px] font-bold text-(--text-strong) transition hover:text-(--accent) focus-visible:text-(--accent) focus-visible:outline-none"
              aria-expanded={isFilterOpen}
              aria-haspopup="true"
              onClick={onToggleFilter}
            >
              <span className="font-bold">Filter by status</span>
              <ChevronIcon open={isFilterOpen} />
            </button>

            {isFilterOpen ? (
              <div
                className="absolute right-0 top-[calc(100%+1rem)] z-10 min-w-48 rounded-lg bg-(--surface) px-6 py-5 shadow-(--shadow)"
                role="menu"
                aria-label="Filter invoices by status"
              >
                {FILTERS.map((status, index) => (
                  <label
                    className={cn(
                      "flex cursor-pointer items-center gap-4 font-bold text-(--text-strong)",
                      index > 0 && "mt-4",
                    )}
                    key={status}
                  >
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-[#7C5DFA]"
                      checked={selectedStatuses.includes(status)}
                      onChange={() => onToggleStatus(status)}
                    />
                    <span>{statusLabel(status)}</span>
                  </label>
                ))}
              </div>
            ) : null}
          </div>

          <button type="button" className={newInvoiceButtonClass} onClick={onOpenCreate}>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white">
              <PlusIcon />
            </span>
            <span className="max-[767px]:hidden font-bold">New Invoice</span>
            <span className="hidden max-[767px]:inline">New</span>
          </button>
        </div>
      </header>

      {invoices.length > 0 ? (
        <ul className="m-0 grid list-none gap-4 p-0">
          {invoices.map((invoice) => (
            <li key={invoice.id}>
              <button
                type="button"
                className="w-full rounded-lg border border-transparent bg-(--surface) px-6 py-6 text-left shadow-(--shadow) transition hover:border-(--accent) focus-visible:border-(--accent) focus-visible:outline-none max-md:px-5"
                onClick={() => onSelectInvoice(invoice.id)}
              >
                <div className="hidden items-center gap-4 md:grid md:grid-cols-[0.9fr_1.2fr_1.2fr_1fr_auto_auto]">
                  <span className="font-bold text-(--text-strong)">#{invoice.id}</span>
                  <span className="text-[15px] text-(--text-muted)">
                    Due {formatDueDate(invoice.paymentDue)}
                  </span>
                  <span className="text-[15px] text-(--text-muted)">
                    {invoice.clientName}
                  </span>
                  <span className="justify-self-end font-bold text-(--text-strong)">
                    {formatCurrency(invoice.total)}
                  </span>
                  <StatusBadge status={invoice.status} />
                  <span className="text-(--accent)">
                    <ArrowRightIcon />
                  </span>
                </div>

                <div className="grid gap-2 md:hidden">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-bold text-(--text-strong)">#{invoice.id}</span>
                    <span className="font-bold text-(--text-strong)">
                      {formatCurrency(invoice.total)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="grid gap-1">
                      <span className="text-[15px] text-(--text-muted)">
                        Due {formatDueDate(invoice.paymentDue)}
                      </span>
                      <span className="text-[15px] text-(--text-muted)">
                        {invoice.clientName}
                      </span>
                    </div>
                    <StatusBadge status={invoice.status} />
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState />
      )}

      {isDev ? (
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className={subtleButtonClass} onClick={onShowEmptyState}>
            View Empty State
          </button>
          <button type="button" className={subtleButtonClass} onClick={onRestoreSampleData}>
            Restore Sample Data
          </button>
        </div>
      ) : null}
    </section>
  );
}
