import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-20">
      <div className="max-w-md text-center">
        <p className="text-8xl font-extrabold text-white/10">404</p>
        <h1 className="heading-font mt-4 text-2xl font-bold text-white">
          Not on the grill today.
        </h1>
        <p className="mt-2 text-sm text-white/40">
          Let&apos;s get you back to the good stuff.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#D44A26] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#D44A26]/90"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
