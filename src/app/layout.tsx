import type { Metadata } from "next";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { BOOT_SCRIPT } from "@/lib/boot";
import { generalSans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Om Raje — AI product & UX",
  description:
    "Portfolio of Om Raje — entry-level AI product and UX designer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${generalSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
        <noscript>
          <style>
            {
              "[data-reveal],[data-reveal]>*{opacity:1!important;transform:none!important}"
            }
          </style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col font-sans" suppressHydrationWarning>
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}