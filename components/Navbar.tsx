import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2 font-display text-xl font-bold">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-cyan opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent-cyan" />
          </span>
          Pulse
        </Link>
        <nav className="flex items-center gap-5">
          <Link
            href="/events"
            className="text-sm text-muted transition-colors hover:text-foreground"
          >
            Events
          </Link>
          <Link
            href="/login"
            className="rounded-lg border border-border px-3.5 py-1.5 text-sm text-muted transition-colors hover:border-accent-violet/50 hover:text-foreground"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
