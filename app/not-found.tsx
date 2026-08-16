import Link from "next/link";
import PulseDivider from "@/components/PulseDivider";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-sm text-accent-cyan">404</p>
      <h1 className="mt-2 font-display text-2xl font-bold">This page went quiet</h1>
      <p className="mt-2 max-w-sm text-sm text-muted">
        No pulse here. The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <div className="my-6 w-40">
        <PulseDivider />
      </div>
      <Link
        href="/"
        className="rounded-lg bg-gradient-to-r from-accent-violet to-accent-cyan px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
      >
        Back to events
      </Link>
    </div>
  );
}
