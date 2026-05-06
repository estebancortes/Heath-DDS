import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { HomeIntroProvider } from "@/providers/home-intro-provider";
import { SmoothScrollProvider } from "@/providers/smooth-scroll-provider";
import "./globals.css";

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Heath Hendrickson, DDS",
  description:
    "A cinematic authority platform for Heath Hendrickson, DDS, centered on dentist training, wisdom teeth care, and freedom through mastery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bodyFont.variable} ${displayFont.variable} bg-ivory font-sans text-ink antialiased`}
      >
        <HomeIntroProvider>
          <SmoothScrollProvider>
            <div id="site-shell">{children}</div>
          </SmoothScrollProvider>
        </HomeIntroProvider>
      </body>
    </html>
  );
}
