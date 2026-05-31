import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "DayTradingLabs | The Trader Community",
  description:
    "Helping traders master psychology, risk management, and funded trading through a serious community of elite traders.",
  openGraph: {
    title: "DayTradingLabs | The Trader Community",
    description: "We build traders. Not dreamers.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body className="bg-background text-text font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
