import { cn } from "../utils/cn";

export function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={cn("transition duration-200", open && "rotate-180")}
      width="11"
      height="7"
      viewBox="0 0 11 7"
      fill="none"
      aria-hidden="true"
    >
      <path d="M1 1L5.5 5.5L10 1" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function PlusIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 11 11"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5.5 1V10"
        stroke="#7C5DFA"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M1 5.5H10"
        stroke="#7C5DFA"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArrowRightIcon() {
  return (
    <svg
      width="7"
      height="10"
      viewBox="0 0 7 10"
      fill="none"
      aria-hidden="true"
    >
      <path d="M1 1L5 5L1 9" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function ArrowLeftIcon() {
  return (
    <svg
      width="7"
      height="10"
      viewBox="0 0 7 10"
      fill="none"
      aria-hidden="true"
    >
      <path d="M6 1L2 5L6 9" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function TrashIcon() {
  return (
    <svg
      width="13"
      height="16"
      viewBox="0 0 13 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M11.38 2.44H8.54L7.73.82A1.44 1.44 0 0 0 6.43 0H6.15c-.56 0-1.07.31-1.3.82L4.04 2.44H1.2A1.2 1.2 0 0 0 0 3.64c0 .66.54 1.2 1.2 1.2h.14l.63 9.3C2.05 15.16 2.95 16 4.06 16h4.46c1.1 0 2.01-.84 2.09-1.86l.63-9.3h.14c.66 0 1.2-.54 1.2-1.2 0-.66-.54-1.2-1.2-1.2Zm-5.1-1.2h.02l.6 1.2H5.69l.6-1.2Zm3.03 12.8a.8.8 0 0 1-.79.72H4.06a.8.8 0 0 1-.8-.72l-.61-9.2h6.98l-.62 9.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function CalendarIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14 2.75h-1.5V1.5a.75.75 0 1 0-1.5 0v1.25h-6V1.5a.75.75 0 1 0-1.5 0v1.25H2a1.5 1.5 0 0 0-1.5 1.5v8.25A1.5 1.5 0 0 0 2 14h12a1.5 1.5 0 0 0 1.5-1.5V4.25A1.5 1.5 0 0 0 14 2.75Zm0 9.75H2V6.5h12v6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function MoonIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14.2 13.9C10.8 13.9 8 11.1 8 7.7c0-1.4.5-2.7 1.2-3.8C5.5 4.2 2.6 7.3 2.6 11.1c0 4.1 3.3 7.4 7.4 7.4 2.8 0 5.3-1.5 6.6-3.8-.7.2-1.5.2-2.4.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SunIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="4" fill="currentColor" />
      <path
        d="M10 1.5V4M10 16V18.5M18.5 10H16M4 10H1.5M15.7 4.3L14 6M6 14L4.3 15.7M15.7 15.7L14 14M6 6L4.3 4.3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}


