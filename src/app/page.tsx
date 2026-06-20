import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND, REVIEWS, getPopularItems, STATS } from "@/lib/constants";
import { IMAGES } from "@/lib/images";
import { MenuPreview } from "@/components/MenuPreview";
import { AnimatedCounter } from "@/components/AnimatedCounter";

export default function HomePage() {
  const popularItems = getPopularItems();

  return (
    <>
      {/* ─── Hero ─── */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={IMAGES.banner}
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-20 pt-24 sm:px-6 sm:pt-28 lg:pb-28">
          <div className="max-w-2xl">
            <h1 className="heading-font text-[clamp(2.8rem,8vw,5rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
              Suya, grilled to{" "}
              <span className="text-[#D44A26]">perfection</span>
              <br />
              every single day.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/50 sm:text-lg">
              {BRAND.description}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D44A26] px-8 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#D44A26]/90 hover:shadow-xl hover:shadow-[#D44A26]/20"
              >
                Browse Menu <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-8 py-3.5 text-sm font-semibold text-white/70 transition-all hover:border-white/30 hover:text-white"
              >
                Visit Us
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-6 text-sm text-white/40">
              <span>Lagos, Nigeria</span>
              <span className="flex items-center gap-1.5">
                <span className="text-[#E8B84B]">★</span>
                <span className="text-white/60">4.9</span>
                <span>({STATS[0].value}+ orders)</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Stats (Animated) ─── */}
      <section className="bg-[#FFF8F0]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {STATS.map((stat) => (
              <AnimatedCounter
                key={stat.label}
                value={stat.value}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── Popular Items ─── */}
      <section className="bg-[#FFF8F0] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-widest text-[#D44A26] uppercase">
              From the Grill
            </p>
            <h2 className="heading-font mt-3 text-3xl font-extrabold tracking-tight text-[#2A1F1C] sm:text-4xl">
              Most Popular
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2A1F1C]/60">
              Our customers favourite picks. Tap to add to your order.
            </p>
          </div>

          <div className="mt-10">
            <MenuPreview items={popularItems} />
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full border border-[#2A1F1C]/20 px-6 py-3 text-sm font-semibold text-[#2A1F1C]/70 transition-all hover:border-[#D44A26]/40 hover:text-[#D44A26]"
            >
              View Full Menu <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── About ─── */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={IMAGES.storefront}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#D44A26] uppercase">
                Our Story
              </p>
              <h2 className="heading-font mt-3 text-3xl font-extrabold tracking-tight text-[#2A1F1C] sm:text-4xl">
                Suya the Way It Should Be
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#2A1F1C]/60">
                At Smile Nama Lagos, we bring the rich tradition of Northern
                Nigerian suya everywhere we go. Every stick is hand-spiced
                with our signature yaji blend, grilled over open charcoal, and
                served with a smile.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#2A1F1C]/50">
                We believe great suya brings people together. Whether you&apos;re
                grabbing a quick bite after work or settling in with friends for
                the evening, there&apos;s always room for one more stick.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── How to Order ─── */}
      <section className="bg-[#FFF8F0] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-widest text-[#D44A26] uppercase">
              How It Works
            </p>
            <h2 className="heading-font mt-3 text-3xl font-extrabold tracking-tight text-[#2A1F1C] sm:text-4xl">
              Order in Three Steps
            </h2>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {[
              {
                title: "Browse & Add",
                desc: "Explore our menu and add everything you want. Suya, tea, extras and combos. Take your pick.",
              },
              {
                title: "Review Your Pad",
                desc: "Open your order pad to tweak quantities, add notes and check your total before you confirm.",
              },
              {
                title: "Place Order",
                desc: "Confirm your order and we will start grilling. We will reach out shortly after to confirm.",
              },
            ].map((item) => (
              <div key={item.title} className="group">
                <div className="h-0.5 w-12 bg-[#D44A26] transition-all group-hover:w-20" />
                <h3 className="heading-font mt-6 text-lg font-bold text-[#2A1F1C]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2A1F1C]/60">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#D44A26] px-8 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#D44A26]/90 hover:shadow-xl hover:shadow-[#D44A26]/20"
            >
              Start Your Order <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Reviews ─── */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-widest text-[#D44A26] uppercase">
              Testimonials
            </p>
            <h2 className="heading-font mt-3 text-3xl font-extrabold tracking-tight text-[#2A1F1C] sm:text-4xl">
              What Our Customers Say
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {REVIEWS.map((review) => (
              <div
                key={review.name}
                className="rounded-2xl border border-[#2A1F1C]/8 bg-[#FFF8F0] p-6"
              >
                <p className="text-sm leading-relaxed text-[#2A1F1C]/70">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <span key={i} className="text-[#E8B84B]">★</span>
                    ))}
                  </div>
                  <span className="text-xs text-[#2A1F1C]/40">{review.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Final CTA ─── */}
      <section className="bg-gradient-to-br from-[#D44A26] to-[#b83d1e] py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="heading-font text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Ready for the Best Suya Around?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">
            Freshly grilled, expertly spiced, and waiting for you.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-[#D44A26] shadow-lg transition-all hover:bg-white/90"
            >
              Browse Menu <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-8 py-3.5 text-sm font-semibold text-white/80 transition-all hover:border-white/50 hover:text-white"
            >
              Find Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
