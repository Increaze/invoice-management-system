import type { ReactNode } from "react";
import { inputClass, labelClass } from "../utils/classes";
import { cn } from "../utils/cn";
import { ChevronIcon } from "./icons";

export function SelectField({
  label,
  name,
  value,
  onChange,
  children,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
  children: ReactNode;
}) {
  const fieldId = name.replace(/\./g, "-");

  return (
    <label className="grid gap-2.5" htmlFor={fieldId}>
      <span className={labelClass}>{label}</span>
      <div className="relative">
        <select
          id={fieldId}
          className={cn(inputClass, "pr-11")}
          name={name}
          value={value}
          onChange={(event) => onChange(name, event.target.value)}
        >
          {children}
        </select>
        <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-(--accent)">
          <ChevronIcon open={false} />
        </span>
      </div>
    </label>
  );
}
