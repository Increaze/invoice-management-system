function EmptyIllustration() {
  return (
    <svg
      className="mb-11 w-full max-w-64"
      viewBox="0 0 240 200"
      role="img"
      aria-label="Person holding a megaphone in an open envelope"
    >
      <ellipse cx="116" cy="174" rx="76" ry="16" fill="var(--empty-shadow)" />
      <path d="M54 86H176V160H54z" fill="var(--surface)" stroke="var(--line)" strokeWidth="2" />
      <path d="M54 86l62 47 60-47" fill="none" stroke="var(--line)" strokeWidth="2" />
      <path d="M54 160l49-44" fill="none" stroke="var(--line)" strokeWidth="2" />
      <path d="M176 160l-46-44" fill="none" stroke="var(--line)" strokeWidth="2" />
      <circle cx="127" cy="60" r="23" fill="white" stroke="var(--line)" strokeWidth="2" />
      <path d="M113 79c6-13 20-13 28 0v25h-28V79Z" fill="var(--accent)" />
      <path d="M102 97l16-12 11 22-17 12z" fill="var(--accent)" />
      <path d="M141 84l18-12 10 17-18 12z" fill="var(--text)" />
      <path d="M162 64l22-7 8 14-21 6z" fill="var(--accent)" />
      <path d="M154 77l24-11" stroke="var(--line)" strokeWidth="2" />
      <path d="M137 47c0 8-6 15-10 19-4-4-10-11-10-19 0-6 4-10 10-10s10 4 10 10Z" fill="var(--text)" />
      <path d="M121 60l6 10 5-10" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <path d="M29 102l22-18 11 17-23 7z" fill="var(--surface)" stroke="var(--line)" strokeWidth="2" />
      <path d="M191 110l18 5-15 14-11-12z" fill="var(--surface)" stroke="var(--line)" strokeWidth="2" />
      <path d="M68 51l16-8 9 12-13 11z" fill="var(--surface)" stroke="var(--line)" strokeWidth="2" />
      <path d="M182 45l16 4-9 12-14-7z" fill="var(--surface)" stroke="var(--line)" strokeWidth="2" />
      <path d="M164 24c18 2 31 17 31 35 0 4-1 8-2 12" fill="none" stroke="var(--line)" strokeDasharray="4 4" />
    </svg>
  );
}

export function EmptyState() {
  return (
    <section className="grid min-h-112 place-items-center px-6 py-12 text-center">
      <EmptyIllustration />
      <h2 className="m-0 text-[32px] text-(--text-strong)">There is nothing here</h2>
      <p className="mt-4 max-w-76 leading-7 text-(--text-muted)">
        Create an invoice by clicking the <strong>New Invoice</strong> button and
        get started
      </p>
    </section>
  );
}
