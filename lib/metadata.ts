import type { Metadata, Viewport } from "next";
import { site } from "@/lib/data";

export const viewport: Viewport = {
  themeColor: site.paper,
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | ${site.jobTitle}`,
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};
