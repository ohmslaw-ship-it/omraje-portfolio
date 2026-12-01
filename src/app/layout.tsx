import type { Metadata } from "next";
import Intro from "@/components/Intro";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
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
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{if(localStorage.getItem('omraje:intro')!=='seen'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.setAttribute('data-intro','pending');setTimeout(function(){d.removeAttribute('data-intro')},4000)}}catch(e){}})();",
          }}
        />
        <noscript>
          <style>
            {
              "[data-reveal],[data-reveal]>*{opacity:1!important;transform:none!important}"
            }
          </style>
        </noscript>
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <SmoothScrollProvider>
          {children}
          <Intro />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}