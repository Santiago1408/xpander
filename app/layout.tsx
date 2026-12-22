import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Toaster from "./toast";
import { siteDesigner } from "./site-credits";
import { siteUrl } from "./site-url";

// Fonts are bundled (latin subset, SIL OFL; licenses in app/fonts) so the site
// never depends on reaching Google Fonts when it builds or runs.
const archivo = localFont({
  variable: "--font-archivo",
  src: [{ path: "./fonts/archivo-latin.woff2", weight: "100 900", style: "normal" }],
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  fallback: ["system-ui", "sans-serif"],
});

const plexMono = localFont({
  variable: "--font-plex-mono",
  src: [
    { path: "./fonts/plex-mono-400-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/plex-mono-500-latin.woff2", weight: "500", style: "normal" },
  ],
  fallback: ["ui-monospace", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "XPANDER",
  description: "Tienda de ropa XPANDER",
  authors: [{ name: siteDesigner.name, url: siteDesigner.url || undefined }],
  creator: siteDesigner.name,
  openGraph: {
    siteName: "XPANDER", locale: "es_BO", type: "website",
    images: [{ url: "/imagen-compartir", width: 1200, height: 630, alt: "XPANDER" }],
  },
  twitter: { card: "summary_large_image" },
  // The tab icon follows the isotipo chosen in "Datos del negocio".
  icons: { icon: "/api/brand/isotipo", apple: "/api/brand/isotipo" },
};

// Applies the visitor's saved scheme, or the system one, before the first paint.
// Inline in <head> so it runs before the body is drawn.
const themeScript = `try{var t=localStorage.getItem("xpander_color_scheme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${archivo.variable} ${plexMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
