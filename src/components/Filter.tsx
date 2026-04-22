import type React from "react";
import type { InvoiceStatus } from "../data/sampleInvoices";
import { FILTERS } from "../utils/constants";
import { cn } from "../utils/cn";
import { statusLabel } from "../utils/invoice";
import { ChevronIcon } from "./icons";

type FilterProps = {
  filterRef: React.RefObject<HTMLDivElement | null>;
  isOpen: boolean;
  selectedStatuses: InvoiceStatus[];
  onToggleFilter: () => void;
  onToggleStatus: (status: InvoiceStatus) => void;
};

export function Filter({
  filterRef,
  isOpen,
  selectedStatuses,
  onToggleFilter,
  onToggleStatus,
}: FilterProps) {
  return (
    <div className="relative" ref={filterRef}>
      <button
        type="button"
        className="inline-flex items-center gap-3 py-2 text-[15px] font-bold text-(--text-strong) transition hover:text-(--accent) focus-visible:text-(--accent) focus-visible:outline-none"
        aria-expanded={isOpen}
        aria-haspopup="true"
        onClick={onToggleFilter}
      >
        <span className="font-bold">Filter by status</span>
        <ChevronIcon open={isOpen} />
      </button>

      {isOpen ? (
        <div
          className="absolute right-0 top-[calc(100%+1rem)] z-10 min-w-48 rounded-lg bg-(--surface) px-6 py-5 shadow-(--shadow)"
          role="menu"
          aria-label="Filter invoices by status"
        >
          {FILTERS.map((status, index) => (
            <label
              className={cn(
                "flex cursor-pointer items-center gap-4 rounded-md px-2 py-2 font-bold text-(--text-strong) transition hover:bg-(--button-subtle-bg)",
                index > 0 && "mt-2",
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
  );
}
