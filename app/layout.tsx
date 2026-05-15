import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Expiry Tracker — Automate Shopify Markdowns",
  description: "Monitor product expiration dates and automate discount campaigns for your Shopify store. Never waste perishable inventory again."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4b9b9c87-722c-412e-bada-4e260b6516a1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
