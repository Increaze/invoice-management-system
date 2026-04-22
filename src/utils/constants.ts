import type { Address, InvoiceDraftValues, InvoiceStatus } from "../data/sampleInvoices";

export const FILTERS: InvoiceStatus[] = ["draft", "pending", "paid"];
export const PAYMENT_TERM_OPTIONS = [1, 7, 14, 30] as const;
export const FOCUSABLE_SELECTOR =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export const STORAGE_KEYS = {
  invoices: "invoice-app.invoices",
  theme: "invoice-app.theme",
} as const;

const EMPTY_ADDRESS: Address = {
  street: "",
  city: "",
  postCode: "",
  country: "",
};

export const EMPTY_FORM: InvoiceDraftValues = {
  id: "",
  createdAt: new Date().toISOString().slice(0, 10),
  paymentTerms: 30,
  description: "",
  clientName: "",
  clientEmail: "",
  senderAddress: EMPTY_ADDRESS,
  clientAddress: EMPTY_ADDRESS,
  items: [{ name: "", quantity: 1, price: 0, total: 0 }],
};
