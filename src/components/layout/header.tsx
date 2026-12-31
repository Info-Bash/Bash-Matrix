"use client";

import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { navLinks } from "@/content/home";

function subscribeScroll(onChange: () => void) {
  addEventListener("scroll", onChange, { passive: true });
  return () => removeEventListener("scroll", onChange);
}

export function Header() {
  const scrolled = useSyncExternalStore(subscribeScroll, () => scrollY > 8, () => false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50" onKeyDown={(e) => e.key === "Escape" && close()}>
      {/* separate layer: a filter on the header itself would stop the menus from blurring */}
      <div aria-hidden className={`border-line bg-background/80 absolute inset-0 -z-10 border-b backdrop-blur-lg transition-opacity duration-300 ${scrolled || open ? "opacity-100" : "opacity-0"}`} />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-5 sm:px-8">
        <Link href="/" aria-label="BASH MATRIX home"><Logo /></Link>

        <nav
          id="main-nav"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} glass max-xl:bg-surface/95 max-xl:max-h-[70dvh] max-xl:overflow-y-auto absolute inset-x-4 top-full flex-col gap-1 rounded-2xl border p-4 xl:static xl:flex xl:h-12 xl:flex-row xl:items-center xl:rounded-full xl:p-1`}
        >
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={close}
              aria-current={(href === "/" ? pathname === "/" : label === "Services" && pathname.startsWith("/services")) || undefined}
              className="hover:text-accent aria-[current]:border-accent aria-[current]:shadow-glow flex items-center gap-1 rounded-full border border-transparent px-5 py-2.5 text-sm xl:h-full xl:px-4 2xl:px-5 font-medium transition-colors"
            >
              {label}
              {label === "Services" && <ChevronDown aria-hidden className="size-4" />}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link href="/#contact" className="btn-glow hidden h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold md:flex">
            Let’s Talk <ArrowRight aria-hidden className="text-accent size-4" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="main-nav"
            aria-label="Menu"
            className="border-line grid size-11 cursor-pointer place-items-center rounded-full border xl:hidden"
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  );
}
