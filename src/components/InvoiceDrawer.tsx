import { useEffect, useRef, useState } from "react";
import type {
  Invoice,
  InvoiceDraftValues,
  InvoiceStatus,
} from "../data/sampleInvoices";
import { useBodyLock } from "../hooks/useBodyLock";
import { useEscape } from "../hooks/useEscape";
import { useFocusTrap } from "../hooks/useFocusTrap";
import {
  addItemButtonClass,
  darkButtonClass,
  primaryPlainButtonClass,
  subtleButtonClass,
} from "../utils/classes";
import { cn } from "../utils/cn";
import { PAYMENT_TERM_OPTIONS } from "../utils/constants";
import {
  createInitialFormValues,
  formatCurrency,
  validateInvoice,
  updateNestedValue,
} from "../utils/invoice";
import { FormField } from "./FormField";
import { FormSection } from "./FormSection";
import { SelectField } from "./SelectField";
import { TrashIcon } from "./icons";

type InvoiceDrawerProps = {
  invoice: Invoice | null;
  mode: "create" | "edit";
  onClose: () => void;
  onSubmit: (
    values: InvoiceDraftValues,
    mode: InvoiceStatus,
    existingInvoiceId?: string | null,
  ) => void;
};

export function InvoiceDrawer({
  invoice,
  mode,
  onClose,
  onSubmit,
}: InvoiceDrawerProps) {
  const panelRef = useRef<HTMLElement | null>(null);
  const title =
    mode === "edit" && invoice ? `Edit #${invoice.id}` : "New Invoice";
  const [values, setValues] = useState<InvoiceDraftValues>(() =>
    createInitialFormValues(invoice),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  useBodyLock(true);
  useEscape(onClose);
  useFocusTrap(panelRef, true, onClose);

  useEffect(() => {
    setValues(createInitialFormValues(invoice));
    setErrors({});
  }, [invoice, mode]);

  function setField(path: string, value: string) {
    setValues((current) => updateNestedValue(current, path, value));
    setErrors((current) => {
      const next = { ...current };
      delete next[path];
      delete next.items;
      return next;
    });
  }

  function updateItem(
    index: number,
    field: "name" | "quantity" | "price",
    value: string,
  ) {
    setValues((current) => ({
      ...current,
      items: current.items.map((item, itemIndex) =>
        itemIndex === index
          ? {
              ...item,
              [field]: field === "name" ? value : Number(value),
            }
          : item,
      ),
    }));
    setErrors((current) => {
      const next = { ...current };
      delete next[`items.${index}.${field}`];
      delete next.items;
      return next;
    });
  }

  function addItem() {
    setValues((current) => ({
      ...current,
      items: [...current.items, { name: "", quantity: 1, price: 0, total: 0 }],
    }));
  }

  function removeItem(index: number) {
    setValues((current) => ({
      ...current,
      items:
        current.items.length === 1
          ? current.items
          : current.items.filter((_, itemIndex) => itemIndex !== index),
    }));
    setErrors((current) => {
      const next: Record<string, string> = {};
      Object.entries(current).forEach(([key, value]) => {
        if (!key.startsWith("items.")) {
          next[key] = value;
        }
      });
      return next;
    });
  }

  function handleSubmit(nextStatus: InvoiceStatus) {
    const validationErrors = validateInvoice(values, nextStatus);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSubmit(values, nextStatus, invoice?.id || null);
  }

  const submitMode: InvoiceStatus =
    invoice?.status === "paid"
      ? "paid"
      : invoice?.status === "draft"
        ? "draft"
        : "pending";

  return (
    <div className="fixed inset-0 z-40 flex justify-start">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <aside
        className={cn(
          "relative z-1 flex h-screen w-full bg-(--surface) shadow-(--shadow) max-md:max-w-none font-bold",
          mode === "edit" ? "max-w-192.5" : "max-w-180",
          "md:rounded-r-[20px]",
        )}
        ref={panelRef}
        aria-modal="true"
        role="dialog"
        aria-labelledby="invoice-drawer-title"
      >
        <form
          className="flex w-full flex-col"
          onSubmit={(event) => {
            event.preventDefault();
            handleSubmit(submitMode);
          }}
        >
          <header className="px-6 pt-8 md:px-14 md:pt-14">
            <h2
              id="invoice-drawer-title"
              className="m-0 leading-tight text-(--text-strong) text-2xl"
            >
              {title}
            </h2>
          </header>

          <div className="overflow-y-auto px-6 pb-36 pt-6 md:px-14 md:pb-40">
            <FormSection title="Bill From">
              <div className="mb-4">
                <FormField
                  label="Street Address"
                  name="senderAddress.street"
                  value={values.senderAddress.street}
                  error={errors["senderAddress.street"]}
                  onChange={setField}
                />
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <FormField
                  label="City"
                  name="senderAddress.city"
                  value={values.senderAddress.city}
                  error={errors["senderAddress.city"]}
                  onChange={setField}
                />
                <FormField
                  label="Post Code"
                  name="senderAddress.postCode"
                  value={values.senderAddress.postCode}
                  error={errors["senderAddress.postCode"]}
                  onChange={setField}
                />
                <FormField
                  label="Country"
                  name="senderAddress.country"
                  value={values.senderAddress.country}
                  error={errors["senderAddress.country"]}
                  onChange={setField}
                />
              </div>
            </FormSection>

            <FormSection title="Bill To">
              <div className="space-y-3">


              <FormField
                label="Client's Name"
                name="clientName"
                value={values.clientName}
                error={errors.clientName}
                onChange={setField}
              />
              <FormField
                label="Client's Email"
                name="clientEmail"
                value={values.clientEmail}
                error={errors.clientEmail}
                onChange={setField}
                type="email"
              />
              <FormField
                label="Street Address"
                name="clientAddress.street"
                value={values.clientAddress.street}
                error={errors["clientAddress.street"]}
                onChange={setField}
              />
                
              <div className="grid gap-6 md:grid-cols-3">
                <FormField
                  label="City"
                  name="clientAddress.city"
                  value={values.clientAddress.city}
                  error={errors["clientAddress.city"]}
                  onChange={setField}
                />
                <FormField
                  label="Post Code"
                  name="clientAddress.postCode"
                  value={values.clientAddress.postCode}
                  error={errors["clientAddress.postCode"]}
                  onChange={setField}
                />
                <FormField
                  label="Country"
                  name="clientAddress.country"
                  value={values.clientAddress.country}
                  error={errors["clientAddress.country"]}
                  onChange={setField}
                />
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <FormField
                  label="Invoice Date"
                  name="createdAt"
                  value={values.createdAt}
                  error={errors.createdAt}
                  onChange={setField}
                  type="date"
                />
                <SelectField
                  label="Payment Terms"
                  name="paymentTerms"
                  value={String(values.paymentTerms)}
                  onChange={setField}
                >
                  {PAYMENT_TERM_OPTIONS.map((term) => (
                    <option key={term} value={term}>
                      Net {term} Day{term > 1 ? "s" : ""}
                    </option>
                  ))}
                </SelectField>
              </div>

              <FormField
                label="Project Description"
                name="description"
                value={values.description}
                error={errors.description}
                onChange={setField}
              />
                          </div>

            </FormSection>
                        {/* </div> */}


            <section className="mt-12">
              <h3 className="mb-6 mt-0 text-[18px] text-(--text-muted)">
                Item List
              </h3>

              <div className="mb-4 hidden grid-cols-[minmax(0,2fr)_0.8fr_1fr_1fr_auto] gap-4 text-[13px] font-medium text-(--text-muted) md:grid">
                <span>Item Name</span>
                <span>Qty.</span>
                <span>Price</span>
                <span>Total</span>
                <span />
              </div>

              {values.items.map((item, index) => {
                const itemTotal =
                  Number(item.quantity || 0) * Number(item.price || 0);

                return (
                  <div
                    className="mb-4 grid grid-cols-1 items-start gap-4 md:grid-cols-[minmax(0,2fr)_0.8fr_1fr_1fr_auto]"
                    key={`item-${index}`}
                  >
                    <FormField
                      label="Item Name"
                      name={`items.${index}.name`}
                      value={item.name}
                      error={errors[`items.${index}.name`]}
                      onChange={(_, value) => updateItem(index, "name", value)}
                      hideLabelDesktop
                    />
                    <FormField
                      label="Qty."
                      name={`items.${index}.quantity`}
                      value={String(item.quantity)}
                      error={errors[`items.${index}.quantity`]}
                      onChange={(_, value) =>
                        updateItem(index, "quantity", value)
                      }
                      type="number"
                      min="1"
                      hideLabelDesktop
                    />
                    <FormField
                      label="Price"
                      name={`items.${index}.price`}
                      value={String(item.price)}
                      error={errors[`items.${index}.price`]}
                      onChange={(_, value) => updateItem(index, "price", value)}
                      type="number"
                      min="0"
                      step="0.01"
                      hideLabelDesktop
                    />
                    <div className="text-(--text-muted) md:pt-8">
                      <span className="mr-2 inline font-bold md:hidden">
                        Total
                      </span>
                      <strong className="font-bold">
                        {formatCurrency(itemTotal)}
                      </strong>
                    </div>
                    <button
                      type="button"
                      className="text-(--text-soft) transition hover:text-(--danger) focus-visible:text-(--danger) focus-visible:outline-none md:pt-8"
                      aria-label={`Remove ${item.name || "item"} row`}
                      onClick={() => removeItem(index)}
                      disabled={values.items.length === 1}
                    >
                      <TrashIcon />
                    </button>
                  </div>
                );
              })}

              {errors.items ? (
                <p className="mb-4 mt-2 font-bold text-(--danger)">
                  {errors.items}
                </p>
              ) : null}

              <button
                type="button"
                className={addItemButtonClass}
                onClick={addItem}
              >
                + Add New Item
              </button>
            </section>
          </div>

          <footer className="sticky bottom-0 mt-auto flex items-center justify-between gap-4 border-t border-t-[rgba(223,227,250,0.08)] bg-(--surface) px-6 py-6 md:px-14 md:pb-8">
            {mode === "create" ? (
              <>
                <button
                  type="button"
                  className={subtleButtonClass}
                  onClick={onClose}
                >
                  Discard
                </button>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    className={darkButtonClass}
                    onClick={() => handleSubmit("draft")}
                  >
                    Save as Draft
                  </button>
                  <button
                    type="button"
                    className={primaryPlainButtonClass}
                    onClick={() => handleSubmit("pending")}
                  >
                    Save &amp; Send
                  </button>
                </div>
              </>
            ) : (
              <>
                <span />
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    className={subtleButtonClass}
                    onClick={onClose}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className={primaryPlainButtonClass}
                    onClick={() => handleSubmit(submitMode)}
                  >
                    Save Changes
                  </button>
                </div>
              </>
            )}
          </footer>
        </form>
      </aside>
    </div>
  );
}
