import type { Invoice, InvoiceDraftValues, InvoiceItem, InvoiceStatus } from "../data/sampleInvoices";
import { EMPTY_FORM } from "./constants";

export function addDays(dateString: string, days: number): string {
  const value = new Date(dateString);
  value.setDate(value.getDate() + Number(days));
  return value.toISOString().slice(0, 10);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 2,
  }).format(Number(amount || 0));
}

export function formatDueDate(dateString: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(dateString));
}

export function statusLabel(status: InvoiceStatus): string {
  return `${status.charAt(0).toUpperCase()}${status.slice(1)}`;
}

export function createItem(
  item: Partial<InvoiceItem> | Partial<InvoiceDraftValues["items"][number]> = {},
) {
  const quantity = Number(item.quantity ?? 1);
  const price = Number(item.price ?? 0);

  return {
    name: item.name ?? "",
    quantity,
    price,
    total: quantity * price,
  };
}

export function generateInvoiceId(): string {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const randomLetters = `${letters[Math.floor(Math.random() * letters.length)]}${letters[Math.floor(Math.random() * letters.length)]}`;
  const randomNumbers = `${Math.floor(1000 + Math.random() * 9000)}`;
  return `${randomLetters}${randomNumbers}`;
}

export function hydrateInvoice(invoice: Partial<Invoice>): Invoice {
  const items = (
    invoice.items?.length
      ? invoice.items
      : [{ name: "", quantity: 1, price: 0, total: 0 }]
  ).map(createItem);
  const createdAt = invoice.createdAt || new Date().toISOString().slice(0, 10);
  const paymentTerms = Number(invoice.paymentTerms ?? 30);
  const total = items.reduce((sum, item) => sum + item.total, 0);

  return {
    id: invoice.id || generateInvoiceId(),
    createdAt,
    paymentTerms,
    description: invoice.description || "",
    paymentDue: invoice.paymentDue || addDays(createdAt, paymentTerms),
    clientName: invoice.clientName || "",
    clientEmail: invoice.clientEmail || "",
    status: invoice.status || "draft",
    senderAddress: {
      street: invoice.senderAddress?.street || "",
      city: invoice.senderAddress?.city || "",
      postCode: invoice.senderAddress?.postCode || "",
      country: invoice.senderAddress?.country || "",
    },
    clientAddress: {
      street: invoice.clientAddress?.street || "",
      city: invoice.clientAddress?.city || "",
      postCode: invoice.clientAddress?.postCode || "",
      country: invoice.clientAddress?.country || "",
    },
    items,
    total: Number(invoice.total ?? total) || total,
  };
}

export function createInvoicePayload(
  values: InvoiceDraftValues,
  mode: InvoiceStatus,
): Invoice {
  const items = values.items.map(createItem);
  const total = items.reduce((sum, item) => sum + item.total, 0);
  const createdAt = values.createdAt;
  const paymentTerms = Number(values.paymentTerms);

  return hydrateInvoice({
    ...values,
    id: values.id || generateInvoiceId(),
    paymentTerms,
    paymentDue: addDays(createdAt, paymentTerms),
    status: mode,
    items,
    total,
  });
}

export function createInitialFormValues(invoice: Invoice | null): InvoiceDraftValues {
  if (!invoice) {
    return {
      ...EMPTY_FORM,
      senderAddress: { ...EMPTY_FORM.senderAddress },
      clientAddress: { ...EMPTY_FORM.clientAddress },
      items: EMPTY_FORM.items.map((item) => ({ ...item })),
    };
  }

  return {
    id: invoice.id,
    createdAt: invoice.createdAt,
    paymentTerms: invoice.paymentTerms,
    description: invoice.description,
    clientName: invoice.clientName,
    clientEmail: invoice.clientEmail,
    senderAddress: { ...invoice.senderAddress },
    clientAddress: { ...invoice.clientAddress },
    items: invoice.items.map((item) => ({
      name: item.name,
      quantity: item.quantity,
      price: item.price,
      total: item.total,
    })),
  };
}

export function updateNestedValue<T>(object: T, path: string, value: string): T {
  const keys = path.split(".");
  const next = structuredClone(object) as Record<string, unknown>;
  let pointer: Record<string, unknown> = next;

  for (let index = 0; index < keys.length - 1; index += 1) {
    pointer = pointer[keys[index]] as Record<string, unknown>;
  }

  const leafKey = keys[keys.length - 1];
  pointer[leafKey] = path === "paymentTerms" ? Number(value) : value;
  return next as T;
}

export function validateInvoice(
  values: InvoiceDraftValues,
  nextStatus: InvoiceStatus,
): Record<string, string> {
  if (nextStatus === "draft") {
    return {};
  }

  const errors: Record<string, string> = {};
  const requiredFields = [
    "senderAddress.street",
    "senderAddress.city",
    "senderAddress.postCode",
    "senderAddress.country",
    "clientName",
    "clientEmail",
    "clientAddress.street",
    "clientAddress.city",
    "clientAddress.postCode",
    "clientAddress.country",
    "createdAt",
    "description",
  ];

  requiredFields.forEach((field) => {
    const value = field.split(".").reduce<unknown>((result, key) => {
      if (
        result &&
        typeof result === "object" &&
        key in (result as Record<string, unknown>)
      ) {
        return (result as Record<string, unknown>)[key];
      }
      return "";
    }, values);

    if (!String(value || "").trim()) {
      errors[field] = "Required";
    }
  });

  if (values.clientEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.clientEmail)) {
    errors.clientEmail = "Invalid email";
  }

  if (!values.items.length) {
    errors.items = "At least one item is required";
  }

  values.items.forEach((item, index) => {
    if (!item.name.trim()) {
      errors[`items.${index}.name`] = "Required";
    }
    if (Number(item.quantity) <= 0) {
      errors[`items.${index}.quantity`] = "Must be > 0";
    }
    if (Number(item.price) <= 0) {
      errors[`items.${index}.price`] = "Must be > 0";
    }
  });

  return errors;
}
