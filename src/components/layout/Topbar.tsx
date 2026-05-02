import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { BookCallButton } from "@/components/booking/BookCallButton";

export function Topbar() {
  return (
    <header className="bg-(--color-bg-deep) text-(--color-text)">
      <div className="max-w-(--container-ui) mx-auto px-8 py-4 flex justify-between items-baseline text-sm">
        <Link href="/" className="font-medium">
          Kochie Engineering<span className="text-(--color-signal)"> /</span> Studio
        </Link>
        <nav className="flex gap-6 items-baseline text-(--color-text-soft)">
          <Link href="/work" className="hover:text-(--color-text)">Work</Link>
          <Link href="/products" className="hover:text-(--color-text)">Products</Link>
          <Link href="/about" className="hover:text-(--color-text)">About</Link>
          <ThemeToggle />
          <BookCallButton className="bg-(--color-signal) text-(--color-bg-deep) px-3 py-1 rounded-sm font-semibold">
            Book a call →
          </BookCallButton>
        </nav>
      </div>
    </header>
  );
}
