import type { Metadata } from "next";
import { Manrope, Unbounded } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-unbounded",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bolalarharakati-chortoq.uz"),
  title: {
    default: "Bolalar Harakati — Chortoq tumani",
    template: "%s | Bolalar Harakati — Chortoq tumani",
  },
  description:
    "O'zbekiston Bolalar Tashkiloti Chortoq tumani filiali — ilm-fan, sport, san'at va IT yo'nalishlarida yoshlarni birlashtiruvchi rasmiy sahifa.",
  keywords: [
    "Bolalar Harakati",
    "Chortoq tumani",
    "O'zbekiston Bolalar Tashkiloti",
    "yoshlar tashkiloti",
  ],
  openGraph: {
    type: "website",
    locale: "uz_UZ",
    siteName: "Bolalar Harakati — Chortoq tumani",
    title: "Bolalar Harakati — Chortoq tumani",
    description:
      "Ilm-fan, sport, san'at va IT yo'nalishlarida tuman yoshlarini birlashtiramiz.",
  },
  icons: {
    icon:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%23143C2B'/%3E%3Ctext x='50' y='68' font-size='58' text-anchor='middle'%3E%F0%9F%8C%BF%3C/text%3E%3C/svg%3E",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#143C2B",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" className={`${manrope.variable} ${unbounded.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Asosiy kontentga o&apos;tish
        </a>
        {children}
      </body>
    </html>
  );
}
