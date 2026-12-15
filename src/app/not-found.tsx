import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        404
      </p>
      <h1 className="text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        The route you requested does not exist. Head back to the QubeGrid theme
        customizer.
      </p>
      <Button asChild>
        <Link href="/customize">Open Customizer</Link>
      </Button>
    </main>
  );
}

