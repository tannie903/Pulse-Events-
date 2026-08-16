import Link from "next/link";
import Navbar from "@/components/Navbar";
import PulseDivider from "@/components/PulseDivider";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-5 py-20 text-center">
        {/* Ambient glow for visual depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--accent-violet) 0%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[65%] top-[60%] h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--accent-cyan) 0%, transparent 70%)",
          }}
        />

        <div className="relative flex flex-col items-center gap-6">
          {/* Big logo mark */}
          <span className="relative flex h-20 w-20 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-cyan opacity-40" />
            <span className="relative inline-flex h-16 w-16 rounded-full bg-gradient-to-br from-accent-violet to-accent-cyan shadow-[0_0_60px_-5px_var(--accent-cyan)]" />
          </span>

          <h1 className="font-display text-6xl font-bold tracking-tight sm:text-7xl">
            <span className="bg-gradient-to-r from-accent-violet via-[#c48ca8] to-accent-cyan bg-clip-text text-transparent">
              Pulse
            </span>
          </h1>

          <p className="max-w-md text-lg text-muted sm:text-xl">
            Where campus events come alive.
          </p>

          <p className="max-w-lg text-sm leading-relaxed text-muted/90">
            Talks, workshops, fests, and matches from every corner of campus — discovered,
            tracked, and registered for in one place. Built by the MSc Society Web Development
            Team.
          </p>

          <div className="mt-4 w-full max-w-xs">
            <PulseDivider />
          </div>

          <Link
            href="/events"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-accent-violet to-accent-cyan px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-accent-violet/20 transition-transform hover:scale-105"
          >
            Explore Events →
          </Link>
        </div>
      </main>
      <footer className="border-t border-border py-8 text-center text-xs text-muted">
        Built with Pulse — the MSc Society events platform.
      </footer>
    </>
  );
}
