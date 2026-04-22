import { cn } from "./cn";

export const panelClass =
  "rounded-[20px] bg-(--surface) shadow-(--shadow)";

const buttonBase =
  "inline-flex h-12 items-center justify-center rounded-full text-[15px] font-bold leading-none transition focus-visible:outline-none";

export const primaryButtonClass = cn(
  buttonBase,
  "bg-(--accent) text-white hover:bg-(--accent-hover) focus-visible:bg-(--accent-hover)",
);

export const primaryPlainButtonClass = cn(primaryButtonClass, "px-6");
export const newInvoiceButtonClass = cn(primaryButtonClass, "gap-4 px-[18px] pl-[8px]");
export const subtleButtonClass = cn(
  buttonBase,
  "bg-(--button-subtle-bg) px-6 text-(--button-subtle-text) hover:bg-(--button-subtle-hover-bg) focus-visible:bg-(--button-subtle-hover-bg)",
);
export const darkButtonClass = cn(
  buttonBase,
  "bg-(--button-dark-bg) px-6 text-white hover:bg-(--button-dark-hover-bg) focus-visible:bg-(--button-dark-hover-bg)",
);
export const dangerButtonClass = cn(
  buttonBase,
  "bg-(--danger) px-6 text-white hover:bg-(--danger-hover) focus-visible:bg-(--danger-hover)",
);
export const addItemButtonClass = cn(
  buttonBase,
  "w-full bg-(--button-subtle-bg) px-5 text-(--button-subtle-text) hover:bg-(--button-subtle-hover-bg) focus-visible:bg-(--button-subtle-hover-bg)",
);
export const inputClass =
  "h-12 w-full rounded-[4px] border border-(--field-border) bg-(--field-bg) px-5 text-[15px] font-bold text-(--text-strong) outline-none transition placeholder:text-(--text-soft) hover:border-(--accent) focus:border-(--accent) focus:shadow-[0_0_0_1px_var(--accent)]";
export const labelClass =
  "mb-[10px] flex items-center justify-between gap-4 text-sm font-bold text-(--text-muted)";
export const dateInputClass = cn(
  inputClass,
  "pr-11 font-bold [color-scheme:light_dark] [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-0 [&::-webkit-calendar-picker-indicator]:h-12 [&::-webkit-calendar-picker-indicator]:w-12 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0",
);
