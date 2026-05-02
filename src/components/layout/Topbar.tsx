import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { BookCallButton } from "@/components/booking/BookCallButton";

export function Topbar() {
  return (
    <header className="bg-(--color-bg-deep) text-(--color-text)">
      <div className="max-w-(--container-ui) mx-auto px-4 md:px-8 py-3 md:py-4 text-sm">
        {/* Two-row on mobile, single-row on desktop. Brand always lives in
            the top-left, theme toggle + Book-a-call always top-right. The
            page nav is a second row on mobile so it can never compete with
            the brand or the primary CTA for horizontal space. */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 md:gap-y-0">
          <Link href="/" className="font-medium whitespace-nowrap order-1">
            <span className="hidden sm:inline">Kochie Engineering</span>
            <span className="sm:hidden">kochie.io</span>
            <span className="text-(--color-signal)"> /</span> Studio
          </Link>
          <div className="flex items-center gap-3 md:gap-5 order-2 md:order-3">
            <ThemeToggle />
            <BookCallButton className="bg-(--color-signal) text-(--color-bg-deep) px-3 py-1 rounded-sm font-semibold whitespace-nowrap">
              Book a call <span className="hidden sm:inline">→</span>
            </BookCallButton>
          </div>
          <nav className="flex gap-5 md:gap-6 items-baseline text-(--color-text-soft) order-3 md:order-2 w-full md:w-auto">
            <Link href="/work" className="hover:text-(--color-text)">Work</Link>
            <Link href="/products" className="hover:text-(--color-text)">Products</Link>
            <Link href="/about" className="hover:text-(--color-text)">About</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
