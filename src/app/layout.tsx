import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { OrderProvider } from "@/contexts/OrderContext";
import { OrderNotepad } from "@/components/OrderNotepad";
import { ScrollToTop } from "@/components/ScrollToTop";
import { FLAME_FAVICON_SVG } from "@/components/FlameIcon";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Smile Nama Lagos — Suya & Local Tea",
    template: "%s | Smile Nama Lagos",
  },
  description:
    "Authentic Nigerian suya and local tea, grilled fresh daily. Order online for pickup or delivery.",
  openGraph: {
    title: "Smile Nama Lagos — Suya & Local Tea",
    description:
      "Authentic Nigerian suya and local tea, grilled fresh daily. Order online for pickup or delivery.",
    type: "website",
    siteName: "Smile Nama Lagos",
  },
  icons: {
    icon: [
      {
        url: `data:image/svg+xml,${FLAME_FAVICON_SVG}`,
        type: "image/svg+xml",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#0A0A0A] text-[#F0F0F0]">
        <OrderProvider>
          <ScrollToTop />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <OrderNotepad />
        </OrderProvider>
      </body>
    </html>
  );
}
