export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 text-[13px] text-mute" aria-label="Technology stack">
      {items.map((s) => (
        <li key={s} className="border border-line px-2.5 py-0.5">{s}</li>
      ))}
    </ul>
  );
}
