import type { ReactNode } from "react";

export function FormSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-12 first:mt-0">
      <h3 className="mb-6 mt-0 font-bold text-(--accent)">{title}</h3>
      {children}
    </section>
  );
}
