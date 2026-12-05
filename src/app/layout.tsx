import type { Metadata, Viewport } from "next";

import { Navbar } from "@/components/navbar";
import { slugs } from "@/lib/content";
import { site } from "@/lib/site";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s · ${site.name}` },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

// The former site was addressed as `/?support`, which is what the App Store listing and old links still use. A static host ignores
// what follows the `?` and answers with the home page: this sends the visitor on to the page, before anything is drawn.
const oldAddresses = () =>
  `(function(){var q=location.search.slice(1).split("&")[0].split("=")[0].replace(/^\\/+|\\/+$/g,"");` +
  `if(location.pathname==="/"&&${JSON.stringify(slugs())}.indexOf(q)>=0)location.replace("/"+q+"/"+location.hash)})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{ __html: oldAddresses() }} />
      </head>
      <body className="flex min-h-dvh flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
