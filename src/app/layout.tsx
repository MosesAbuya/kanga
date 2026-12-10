import type { Metadata } from "next";
import { sans, serif, script } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Kanga High School | Excellence and Faithful Service",
    template: "%s | Kanga High School",
  },
  description: "Kanga Senior School, historically and widely known as Kanga High School, is a public boys' boarding Cluster 1 school in Rongo, Migori County, Kenya.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://kanga.ac.ke"),
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_KE",
    siteName: "Kanga High School",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${script.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
