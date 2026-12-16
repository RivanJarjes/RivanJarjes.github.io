import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Rivan Jarjes",
  description:
    "Rivan Jarjes – Software Developer Intern at Geotab and Computer Science student at Toronto Metropolitan University.",
  metadataBase: new URL("https://rivanjarjes.com"),
  openGraph: {
    title: "Rivan Jarjes",
    description: "Software Developer Intern at Geotab · CS @ TMU",
    url: "https://rivanjarjes.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable}`}
      >
        {children}
        {/* Cloudflare Web Analytics */}
        <script
          type="module"
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "051f6442b3b444ad91dd00507b81be4a"}'
        />
        {/* End Cloudflare Web Analytics */}
      </body>
    </html>
  );
}
