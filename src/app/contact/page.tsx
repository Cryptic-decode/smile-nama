import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Smile Nama Lagos. Find our location, hours, and place an order.",
};

export default function ContactPage() {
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
              Get in Touch
            </p>
            <h1 className="heading-font mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Contact &amp; Location
            </h1>
            <p className="mt-3 text-base leading-relaxed text-white/50">
              Find us, call us, or place an order online.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Contact Grid ─── */}
      <section className="bg-[#FFF8F0] px-4 py-12 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left: Contact Info */}
            <div className="space-y-5">
              {/* Order Online */}
              <div className="rounded-2xl border border-[#2A1F1C]/8 bg-white p-6">
                <h2 className="heading-font text-lg font-bold text-[#2A1F1C]">
                  Order Online
                </h2>
                <p className="mt-1 text-sm text-[#2A1F1C]/50">
                  Browse our menu and place your order here
                </p>
                <Link
                  href="/menu"
                  className="mt-4 flex w-full items-center justify-center rounded-xl bg-[#D44A26] py-3 text-sm font-bold text-white transition-all hover:bg-[#D44A26]/90"
                >
                  Start Your Order
                </Link>
              </div>

              {/* Call Us */}
              <div className="rounded-2xl border border-[#2A1F1C]/8 bg-white p-6">
                <h2 className="heading-font text-lg font-bold text-[#2A1F1C]">
                  Call Us
                </h2>
                <p className="mt-1 text-sm text-[#2A1F1C]/50">
                  For quick inquiries
                </p>
                <a
                  href={`tel:${BRAND.phone}`}
                  className="mt-4 flex w-full items-center justify-center rounded-xl border border-[#2A1F1C]/10 py-3 text-sm font-semibold text-[#2A1F1C]/60 transition-all hover:border-[#D44A26]/30 hover:text-[#D44A26]"
                >
                  {BRAND.phoneDisplay}
                </a>
              </div>

              {/* Location */}
              <div className="rounded-2xl border border-[#2A1F1C]/8 bg-white p-6">
                <h2 className="heading-font text-lg font-bold text-[#2A1F1C]">
                  Location
                </h2>
                <p className="mt-1 text-sm text-[#2A1F1C]/50">{BRAND.address}</p>
                <a
                  href={`https://maps.google.com/?q=Smile+Nama+Lagos`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D44A26] transition-colors hover:text-[#D44A26]/80"
                >
                  Open in Google Maps &#8594;
                </a>
              </div>

              {/* Hours */}
              <div className="rounded-2xl border border-[#2A1F1C]/8 bg-white p-6">
                <h2 className="heading-font text-lg font-bold text-[#2A1F1C]">
                  Hours
                </h2>
                <dl className="mt-3 space-y-2">
                  {BRAND.hours.map((h) => (
                    <div key={h.day} className="flex justify-between text-sm">
                      <dt className="text-[#2A1F1C]/70">{h.day}</dt>
                      <dd className="text-[#2A1F1C]/50">{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right: Image Map */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-auto lg:h-[600px]">
                <Image
                  src={IMAGES.suyaEating}
                  alt="Enjoying suya at Smile Nama"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="rounded-xl border border-white/10 bg-[#141414]/90 p-4 backdrop-blur-sm">
                    <p className="text-sm font-bold text-white">Smile Nama Lagos</p>
                    <p className="mt-1 text-xs text-white/50">
                      {BRAND.address}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {BRAND.hours.slice(0, 2).map((h) => (
                        <span
                          key={h.day}
                          className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-medium text-white/50"
                        >
                          {h.day}: {h.time}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-2 text-center text-xs text-white/30">
                Interactive map coming soon
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Follow Us ─── */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="heading-font text-3xl font-extrabold tracking-tight text-[#2A1F1C] sm:text-4xl">
            Follow Us
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#2A1F1C]/60">
            See what is coming off the grill. Follow us on Instagram for
            daily updates and specials.
          </p>
          <a
            href={BRAND.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D44A26] to-[#E8B84B] px-8 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:shadow-xl"
          >
            Follow @smile_nama_lagos
          </a>
        </div>
      </section>
    </>
  );
}
