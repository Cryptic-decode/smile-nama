import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import {
  MENU_CATEGORIES,
  getMenuItemsByCategory,
} from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { MenuPreview } from "@/components/MenuPreview";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Browse our menu of authentic suya, local tea, and combos. Freshly grilled daily.",
};

export default function MenuPage() {
  return (
    <>
      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={IMAGES.banner}
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]/50" />
        </div>
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:py-28">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-widest text-[#D44A26] uppercase">
              Our Menu
            </p>
            <h1 className="heading-font mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              What&apos;s on the Grill
            </h1>
            <p className="mt-3 text-base leading-relaxed text-white/50">
              Browse, tap, and add to your order pad. Every item made fresh to order.
            </p>

            {/* Quick category nav */}
            <div className="mt-8 flex flex-wrap gap-2">
              {MENU_CATEGORIES.map((cat) => (
                <a
                  key={cat.id}
                  href={`#${cat.id}`}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/60 backdrop-blur-sm transition-all hover:bg-white/10 hover:text-white/90"
                >
                  {cat.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Menu Categories ─── */}
      <div className="bg-[#FFF8F0] px-4 py-12 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          {MENU_CATEGORIES.map((category) => {
            const items = getMenuItemsByCategory(category.id);
            if (items.length === 0) return null;

            return (
              <section
                key={category.id}
                id={category.id}
                className="scroll-mt-24"
              >
                <div className="mb-10">
                  <h2 className="heading-font text-2xl font-bold text-[#2A1F1C] sm:text-3xl">
                    {category.label}
                  </h2>
                  <p className="mt-1 text-sm text-[#2A1F1C]/50">
                    {category.description}
                  </p>
                </div>

                <MenuPreview items={items} />

                {category.id !==
                  MENU_CATEGORIES[MENU_CATEGORIES.length - 1].id && (
                  <div className="my-16 border-t border-[#2A1F1C]/8" />
                )}
              </section>
            );
          })}
        </div>
      </div>

      {/* ─── Order CTA ─── */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="heading-font text-3xl font-extrabold tracking-tight text-[#2A1F1C] sm:text-4xl">
            Ready to Order?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#2A1F1C]/60">
            Add items to your order pad, review everything, and place your
            order. We will take it from there.
          </p>
          <p className="mt-2 text-sm text-[#2A1F1C]/40">
            Your order pad opens automatically when you add items.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#D44A26] px-8 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#D44A26]/90 hover:shadow-xl"
          >
            Back to Home <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
