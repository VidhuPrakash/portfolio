import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/next";
import NextTopLoader from "nextjs-toploader";
import { personalInfo, seo } from "@/lib/data";
const display = Big_Shoulders({
  subsets: ["latin"],
  weight: "800",
  variable: "--font-display",
});
const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

const { url: site, title, description } = seo;

export const viewport: Viewport = { themeColor: "#100e0d" };

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title,
  description,
  authors: [{ name: personalInfo.name, url: site }],
  creator: personalInfo.name,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  alternates: { canonical: "/" },
  openGraph: { type: "profile", locale: "en_IN", url: "/", title, description, siteName: personalInfo.name },
  twitter: { card: "summary_large_image", title, description },
};

// Runs before first paint: the intro plays once per browser session, and any tap, key or scroll skips it.
const introOnce = `try{var d=document.documentElement;if(sessionStorage.getItem("intro"))d.dataset.seen="";else{sessionStorage.setItem("intro","1");["pointerdown","keydown","wheel","touchstart"].forEach(function(e){addEventListener(e,function(){d.dataset.skip=""},{once:true,passive:true})})}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introOnce }} />
      </head>
      {/* Browser extensions (ClickUp and others) add attributes here before React loads. */}
      <body suppressHydrationWarning>
        <Analytics />
        <NextTopLoader color="var(--accent)" showSpinner={false} showForHashAnchor={false} />
        <ThemeProvider defaultTheme="dark" enableSystem={true} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
