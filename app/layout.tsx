import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Ken Gonzales — Marketing & Operations Virtual Assistant",
  description:
    "Creative marketing execution and streamlined operations for U.S. founders, podcasters, and agencies.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="bg-black text-white antialiased selection:bg-white selection:text-black font-[family-name:var(--font-inter)]">
        {children}
      </body>
    </html>
  );
}