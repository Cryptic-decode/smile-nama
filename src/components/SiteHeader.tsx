"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { FlameIcon } from "@/components/FlameIcon";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS } from "@/lib/constants";

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0A0A0A]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 text-[#F0F0F0] transition-opacity hover:opacity-80"
        >
          <FlameIcon className="h-5 w-5 text-[#D44A26]" />
          <span className="heading-font text-lg font-extrabold tracking-tight">
            Smile<span className="text-[#D44A26]">Nama</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-white/50 hover:bg-white/5 hover:text-white/80"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Order CTA (Desktop) */}
        <Link
          href="/menu"
          className="hidden items-center gap-2 rounded-full bg-[#D44A26] px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-[#D44A26]/90 hover:shadow-lg md:inline-flex"
        >
          Browse Menu
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-white transition-colors hover:bg-white/5 md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            className="overflow-hidden border-t border-white/5 bg-[#0a0a0a] md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            aria-label="Mobile navigation"
          >
            <div className="px-4 pb-4 pt-2">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-white/50 hover:bg-white/5 hover:text-white/80"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/menu"
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#D44A26] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#D44A26]/90"
              onClick={() => setIsOpen(false)}
            >
              Browse Menu
            </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
