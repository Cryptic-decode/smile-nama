import Link from "next/link";
import { FlameIcon } from "@/components/FlameIcon";
import { BRAND, NAV_ITEMS } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/5 bg-[#0A0A0A]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-white">
              <FlameIcon className="h-5 w-5 text-[#D44A26]" />
              <span className="heading-font text-lg font-extrabold tracking-tight">
                Smile<span className="text-[#D44A26]">Nama</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-white/40">
              {BRAND.description}
            </p>
            <div className="mt-4 flex items-center gap-4">
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/40 transition-colors hover:text-[#E8B84B]"
              >
                Instagram
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="text-sm text-white/40 transition-colors hover:text-[#E8B84B]"
              >
                Email
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-white/30 uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/40 transition-colors hover:text-white/80"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-white/30 uppercase">
              Hours
            </h3>
            <ul className="mt-4 space-y-2">
              {BRAND.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4 text-sm">
                  <span className="text-white/70">{h.day}</span>
                  <span className="text-white/40">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-white/30 uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li className="text-sm text-white/40">
                {BRAND.address}
              </li>
              <li>
                <a
                  href={`tel:${BRAND.phone}`}
                  className="text-sm text-white/40 transition-colors hover:text-white/80"
                >
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`${BRAND.whatsapp}?text=${encodeURIComponent("Hi Smile Nama! I'd like to place an order")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/15 px-4 py-2 text-sm font-medium text-[#25D366] transition-colors hover:bg-[#25D366]/25"
                >
                  Order on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/5 pt-6 text-center text-xs text-white/20">
          <p>© {new Date().getFullYear()} Smile Nama Lagos.</p>
        </div>
      </div>
    </footer>
  );
}
