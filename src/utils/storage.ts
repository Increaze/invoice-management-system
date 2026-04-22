import { sampleInvoices, type Invoice } from "../data/sampleInvoices";
import { STORAGE_KEYS } from "./constants";
import { hydrateInvoice } from "./invoice";

export function getStoredTheme(): "light" | "dark" {
  const value = window.localStorage.getItem(STORAGE_KEYS.theme);
  return value === "dark" ? "dark" : "light";
}

export function getStoredInvoices(): Invoice[] {
  const stored = window.localStorage.getItem(STORAGE_KEYS.invoices);

  if (!stored) {
    return sampleInvoices.map(hydrateInvoice);
  }

  try {
    const parsed = JSON.parse(stored) as Invoice[];
    return parsed.map(hydrateInvoice);
  } catch {
    return sampleInvoices.map(hydrateInvoice);
  }
}
