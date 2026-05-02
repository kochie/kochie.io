import { Filigree } from "../chrome/Filigree";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-(--color-bg-deep) text-(--color-text-soft)">
      <div className="max-w-(--container-ui) mx-auto px-4 md:px-8 py-9 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 md:items-end text-sm">
        <div>
          <div className="text-(--color-text) font-medium">
            Kochie Engineering<span className="text-(--color-signal)"> /</span> Studio
          </div>
          <div className="text-xs mt-1.5 text-(--color-text-soft)/70">
            Built in Melbourne · © {new Date().getFullYear()} Robert Koch
          </div>
          <div className="mt-3.5 text-(--color-signal) opacity-70">
            <Filigree width={240} />
          </div>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/products" className="hover:text-(--color-signal)">Products</Link>
          <a href="https://blog.kochie.io" className="hover:text-(--color-signal)">Writing ↗</a>
          <a href="https://me.kochie.io#talks" className="hover:text-(--color-signal)">Talks ↗</a>
          <Link href="/about" className="hover:text-(--color-signal)">About</Link>
          <a href="https://blog.kochie.io/feed/rss.xml" className="hover:text-(--color-signal)">RSS ↗</a>
          <a href="https://github.com/kochie" className="hover:text-(--color-signal)">GitHub ↗</a>
        </nav>
      </div>
    </footer>
  );
}
