export function CustomizeSkeleton() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4">
        <div className="flex items-center gap-3">
          <div className="h-7 w-7 animate-pulse rounded-md bg-muted" />
          <div className="h-4 w-32 animate-pulse rounded bg-muted" />
        </div>
        <div className="h-8 w-40 animate-pulse rounded-lg bg-muted" />
        <div className="flex items-center gap-2">
          <div className="h-8 w-20 animate-pulse rounded-md bg-muted" />
          <div className="h-8 w-16 animate-pulse rounded-md bg-muted" />
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-[410px] shrink-0 flex-col border-r border-border p-4 lg:flex">
          <div className="mb-4 grid grid-cols-5 gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-12 animate-pulse rounded-md bg-muted"
              />
            ))}
          </div>
          <div className="space-y-4">
            <div className="h-36 animate-pulse rounded-lg bg-muted/70" />
            <div className="h-48 animate-pulse rounded-lg bg-muted/70" />
          </div>
        </aside>

        <main className="preview-canvas-bg flex-1 p-6">
          <div className="mx-auto h-full max-w-5xl animate-pulse rounded-xl border border-border bg-card/60" />
        </main>
      </div>
    </div>
  );
}

