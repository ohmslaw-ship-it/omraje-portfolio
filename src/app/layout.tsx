import type { Metadata } from "next";
import { PageTransitionProvider } from "@/components/PageTransition";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { site } from "@/content/site";
import { BOOT_SCRIPT } from "@/lib/boot";
import { generalSans } from "@/lib/fonts";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://omraje-portfolio-tau.vercel.app"),
  title: `${site.name} — ${site.role}`,
  description: `${site.name} — ${site.role}. Case studies: Tokenscope, Needfire and AdsGPT Command Center.`,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: `${site.name} — ${site.role}. Case studies: Tokenscope, Needfire and AdsGPT Command Center.`,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: `${site.name} — ${site.role}. Case studies: Tokenscope, Needfire and AdsGPT Command Center.`,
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
          <PageTransitionProvider>{children}</PageTransitionProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}