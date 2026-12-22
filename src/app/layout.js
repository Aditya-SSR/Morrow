import { DM_Sans, Inter } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata = {
  title: "Morrow — A world where everyone belongs",
  description:
    "Headquartered in Boston, Massachusetts, Morrow operates free elder care houses and children's homes across America alongside solar boreholes, rural clinics, and orphanage schools in East Africa.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${inter.variable}`}>
      <body className="bg-background text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
