interface PlaceholderPageProps {
  title: string;
  path: string;
}

export function PlaceholderPage({ title, path }: PlaceholderPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <p className="text-xs uppercase tracking-wide text-zinc-500">{path}</p>
      <h1 className="mt-2 text-2xl font-semibold text-zinc-900">{title}</h1>
      <p className="mt-4 text-zinc-600">Placeholder — feature UI comes in a later bot lane.</p>
    </div>
  );
}
