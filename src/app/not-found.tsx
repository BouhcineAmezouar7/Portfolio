import Link from "next/link";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";

export default function NotFound() {
  return (
    <main className="relative isolate min-h-[calc(100svh-64px)] overflow-hidden bg-[#070707] text-[#f2efe7] sm:min-h-[calc(100svh-80px)]">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(242,239,231,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(242,239,231,.16) 1px, transparent 1px)",
          backgroundSize: "clamp(44px, 6vw, 88px) clamp(44px, 6vw, 88px)",
        }}
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-64px)] w-full max-w-[1800px] flex-col justify-between px-4 pb-6 pt-7 min-[380px]:px-5 sm:min-h-[calc(100svh-80px)] sm:px-8 sm:pb-8 sm:pt-10 lg:px-10 lg:pb-10">
        <div className="flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.16em] text-white/40 sm:text-[10px]">
          <span>Error / 404</span>
          <span className="flex items-center gap-2 text-right">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff3b1f]" />
            Page unavailable
          </span>
        </div>

        <div className="relative z-10 my-auto py-12 sm:py-16">
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#ff3b1f] sm:mb-7 sm:text-[11px]">
            You&apos;ve reached the end of the thread
          </p>

          <h1 className="relative font-display text-[clamp(7.5rem,29vw,31rem)] font-black uppercase leading-[0.68] tracking-[-0.095em]">
            404
            <span
              aria-hidden="true"
              className="absolute left-[67%] top-[2%] h-[0.09em] w-[0.09em] rounded-full bg-[#ff3b1f]"
            />
          </h1>
        </div>

        <div className="relative z-10 flex flex-col justify-between gap-8 border-t border-white/15 pt-6 sm:flex-row sm:items-end sm:gap-12 sm:pt-8">
          <div className="max-w-md">
            <h2 className="font-display text-2xl font-bold uppercase leading-none tracking-[-0.045em] sm:text-3xl">
              This page got lost.
            </h2>
            <p className="mt-3 max-w-sm font-mono text-[11px] leading-[1.8] text-white/45 sm:text-xs">
              The address may have changed, or the page may no longer exist.
              Let&apos;s get you back somewhere useful.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link
              href="/"
              className="group inline-flex min-h-11 items-center gap-3 bg-[#ff3b1f] px-5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#070707] transition-colors hover:bg-[#f2efe7]"
            >
              <FiArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
              Back home
            </Link>
            <Link
              href="/projects"
              className="group inline-flex min-h-11 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-white/60 transition-colors hover:text-[#ff3b1f]"
            >
              View projects
              <FiArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
