import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Dinner in the Sky – Gourmet Dining 50 Metres Above the City",
  description:
    "Dinner in the Sky lifts you 50 meters above the everyday. Enjoy a gourmet menu prepared by our chef right before your eyes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jost.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-[#04070d] text-white font-sans selection:bg-sky-500/30 selection:text-sky-200">
        {children}
      </body>
    </html>
  );
}
