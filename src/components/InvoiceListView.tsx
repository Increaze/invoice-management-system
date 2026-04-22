import type React from "react";
import type { Invoice, InvoiceStatus } from "../data/sampleInvoices";
import { newInvoiceButtonClass, subtleButtonClass } from "../utils/classes";
import { formatCurrency, formatDueDate } from "../utils/invoice";
import { EmptyState } from "./EmptyState";
import { Filter } from "./Filter";
import { StatusBadge } from "./StatusBadge";
import { ArrowRightIcon, PlusIcon } from "./icons";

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
          <h1 className="m-0 text-[clamp(1.9rem,3vw,2.25rem)] font-bold leading-tight text-(--text-strong)">
            Invoices
          </h1>
          <p className="mb-0 mt-1.5 text-[15px] font-medium text-(--text-muted)">
            {totalLabel}
          </p>
        </div>

        <div className="flex items-center gap-4 max-md:w-full max-md:justify-between">
          <Filter
            filterRef={filterRef}
            isOpen={isFilterOpen}
            selectedStatuses={selectedStatuses}
            onToggleFilter={onToggleFilter}
            onToggleStatus={onToggleStatus}
          />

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
                  <span className="text-[15px] text-(--text-muted)">{invoice.clientName}</span>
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
                      <span className="text-[15px] text-(--text-muted)">{invoice.clientName}</span>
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
