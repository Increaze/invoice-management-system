import { useEffect, useMemo, useRef, useState } from "react";
import type { Invoice, InvoiceDraftValues, InvoiceStatus } from "./data/sampleInvoices";
import { sampleInvoices } from "./data/sampleInvoices";
import { Sidebar } from "./components/Sidebar";
import { InvoiceListView } from "./components/InvoiceListView";
import { InvoiceDetailView } from "./components/InvoiceDetailView";
import { InvoiceDrawer } from "./components/InvoiceDrawer";
import { DeleteModal } from "./components/DeleteModal";
import { getStoredInvoices, getStoredTheme } from "./utils/storage";
import { STORAGE_KEYS } from "./utils/constants";
import { createInvoicePayload, hydrateInvoice } from "./utils/invoice";
import { cn } from "./utils/cn";

type DrawerState = {
  open: boolean;
  mode: "create" | "edit";
  invoiceId: string | null;
};

function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => getStoredTheme());
  const [invoices, setInvoices] = useState<Invoice[]>(() => getStoredInvoices());
  const [selectedStatuses, setSelectedStatuses] = useState<InvoiceStatus[]>([]);
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [drawerState, setDrawerState] = useState<DrawerState>({
    open: false,
    mode: "create",
    invoiceId: null,
  });
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const filterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.invoices, JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    function handlePointer(event: MouseEvent) {
      const target = event.target;
      if (
        filterRef.current &&
        target instanceof Node &&
        !filterRef.current.contains(target)
      ) {
        setIsFilterOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsFilterOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const filteredInvoices = useMemo(() => {
    if (selectedStatuses.length === 0) {
      return invoices;
    }

    return invoices.filter((invoice) => selectedStatuses.includes(invoice.status));
  }, [invoices, selectedStatuses]);

  const selectedInvoice = useMemo(
    () => invoices.find((invoice) => invoice.id === selectedInvoiceId) || null,
    [invoices, selectedInvoiceId],
  );

  const totalLabel =
    filteredInvoices.length === 0
      ? "No invoices"
      : `There ${filteredInvoices.length === 1 ? "is" : "are"} ${filteredInvoices.length} total ${
          filteredInvoices.length === 1 ? "invoice" : "invoices"
        }`;

  const isDev = (import.meta as any).env.DEV;

  function toggleTheme() {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }

  function toggleStatus(status: InvoiceStatus) {
    setSelectedStatuses((current) =>
      current.includes(status)
        ? current.filter((entry) => entry !== status)
        : [...current, status],
    );
  }

  function openCreateDrawer() {
    setDrawerState({ open: true, mode: "create", invoiceId: null });
  }

  function showEmptyState() {
    setInvoices([]);
    setSelectedInvoiceId(null);
    setDrawerState({ open: false, mode: "create", invoiceId: null });
    setDeleteTargetId(null);
    window.localStorage.setItem(STORAGE_KEYS.invoices, JSON.stringify([]));
  }

  function restoreSampleData() {
    const restored = sampleInvoices.map(hydrateInvoice);
    setInvoices(restored);
    setSelectedInvoiceId(null);
    window.localStorage.setItem(STORAGE_KEYS.invoices, JSON.stringify(restored));
  }

  function openEditDrawer(invoiceId: string) {
    setDrawerState({ open: true, mode: "edit", invoiceId });
  }

  function closeDrawer() {
    setDrawerState((current) => ({ ...current, open: false }));
  }

  function handleDeleteInvoice(invoiceId: string) {
    setInvoices((current) => current.filter((invoice) => invoice.id !== invoiceId));
    if (selectedInvoiceId === invoiceId) {
      setSelectedInvoiceId(null);
    }
    setDeleteTargetId(null);
  }

  function handleMarkAsPaid(invoiceId: string) {
    setInvoices((current) =>
      current.map((invoice) =>
        invoice.id === invoiceId && invoice.status === "pending"
          ? { ...invoice, status: "paid" }
          : invoice,
      ),
    );
  }

  function handleSaveInvoice(
    values: InvoiceDraftValues,
    mode: InvoiceStatus,
    existingInvoiceId: string | null = null,
  ) {
    const payload = createInvoicePayload(values, mode);

    setInvoices((current) => {
      if (existingInvoiceId) {
        return current.map((invoice) =>
          invoice.id === existingInvoiceId
            ? { ...payload, id: existingInvoiceId }
            : invoice,
        );
      }

      return [payload, ...current];
    });

    setSelectedInvoiceId(existingInvoiceId || payload.id);
    closeDrawer();
  }

  const activeDrawerInvoice =
    drawerState.mode === "edit"
      ? invoices.find((invoice) => invoice.id === drawerState.invoiceId) || null
      : null;

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar theme={theme} onToggleTheme={toggleTheme} />

      <main
        className={cn(
          "mx-auto my-8 w-full max-w-212.5 px-6 pb-12 md:my-18 md:max-w-235 md:px-8 md:pb-16 lg:px-16",
          drawerState.open && "pointer-events-none",
        )}
      >
        {selectedInvoice ? (
          <InvoiceDetailView
            invoice={selectedInvoice}
            onBack={() => setSelectedInvoiceId(null)}
            onDelete={() => setDeleteTargetId(selectedInvoice.id)}
            onEdit={() => openEditDrawer(selectedInvoice.id)}
            onMarkAsPaid={() => handleMarkAsPaid(selectedInvoice.id)}
          />
        ) : (
          <InvoiceListView
            filterRef={filterRef}
            invoices={filteredInvoices}
            isDev={isDev}
            isFilterOpen={isFilterOpen}
            selectedStatuses={selectedStatuses}
            totalLabel={totalLabel}
            onOpenCreate={openCreateDrawer}
            onRestoreSampleData={restoreSampleData}
            onSelectInvoice={setSelectedInvoiceId}
            onShowEmptyState={showEmptyState}
            onToggleFilter={() => setIsFilterOpen((current) => !current)}
            onToggleStatus={toggleStatus}
          />
        )}
      </main>

      {drawerState.open ? (
        <InvoiceDrawer
          invoice={activeDrawerInvoice}
          mode={drawerState.mode}
          onClose={closeDrawer}
          onSubmit={handleSaveInvoice}
        />
      ) : null}

      {deleteTargetId ? (
        <DeleteModal
          invoiceId={deleteTargetId}
          onCancel={() => setDeleteTargetId(null)}
          onConfirm={() => handleDeleteInvoice(deleteTargetId)}
        />
      ) : null}
    </div>
  );
}

export default App;
