import { dateInputClass, inputClass, labelClass } from "../utils/classes";
import { cn } from "../utils/cn";
import { CalendarIcon } from "./icons";

export type FormFieldProps = {
  label: string;
  name: string;
  value: string;
  error?: string;
  onChange: (name: string, value: string) => void;
  type?: "text" | "email" | "date" | "number";
  min?: string;
  step?: string;
  hideLabelDesktop?: boolean;
};

export function FormField({
  label,
  name,
  value,
  error,
  onChange,
  type = "text",
  min,
  step,
  hideLabelDesktop = false,
}: FormFieldProps) {
  const fieldId = name.replace(/\./g, "-");

  return (
    <label className="grid" htmlFor={fieldId}>
      <span
        className={cn(
          labelClass,
          hideLabelDesktop && "md:absolute md:sr-only",
        )}
      >
        {label}
        {error ? <span className="font-bold text-(--danger)">{error}</span> : null}
      </span>
      {type === "date" ? (
        <div className="relative">
          <input
            id={fieldId}
            className={cn(dateInputClass, "font-bold", error && "border-(--danger)")}
            name={name}
            type={type}
            value={value}
            min={min}
            step={step}
            onChange={(event) => onChange(name, event.target.value)}
          />
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-(--text-muted) font-bold">
            <CalendarIcon />
          </span>
        </div>
      ) : (
        <input
          id={fieldId}
          className={cn(inputClass,"font-bold text-[15px]", error && "border-(--danger)")}
          name={name}
          type={type}
          value={value}
          min={min}
          step={step}
          onChange={(event) => onChange(name, event.target.value)}
        />
      )}
    </label>
  );
}
