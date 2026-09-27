import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/next";
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vidhuprakash.dev"),
  title:
    "Vidhu Prakash T P - Full Stack Developer | Freelancer | Software Development Engineer",
  description:
    "Experienced Full Stack Developer based in Kerala, India, specializing in React, Next.js, Node.js, and modern web technologies. Creating innovative digital solutions with clean code and creative design.",
  keywords: [
    "full stack developer kerala",
    "web developer kerala",
    "freelance developer kerala",
    "full stack developer",
    "web development",
    "React developer",
    "Next.js expert",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "portfolio",
    "software engineer",
    "frontend developer",
    "backend developer",
  ],
  authors: [{ name: "Vidhu Prakash T P", url: "https://vidhuprakash.dev" }],
  creator: "Vidhu Prakash T P",
  publisher: "Vidhu Prakash T P",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.vidhuprakash.dev",
    title: "Vidhu Prakash T P - Full Stack Developer",
    description:
      "Experienced Full Stack Developer creating innovative digital solutions with modern web technologies.",
    siteName: "Vidhu Prakash Portfolio",
    images: [
      {
        url: "/profile-image.jpg",
        width: 1200,
        height: 630,
        alt: "Vidhu Prakash T P - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vidhu Prakash T P - Full Stack Developer",
    description:
      "Experienced Full Stack Developer creating innovative digital solutions with modern web technologies.",
    images: ["/profile-image.jpg"],
  },
  alternates: {
    canonical: "https://www.vidhuprakash.dev",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <meta name="theme-color" content="#ff6b6b" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Vidhu Prakash T P",
              jobTitle: "Software Engineer",
              url: "https://www.vidhuprakash.dev",
              image: "https://www.vidhuprakash.dev/profile-image.jpg",
              address: {
                "@type": "PostalAddress",
                addressRegion: "Kerala",
                addressCountry: "IN",
              },
              sameAs: [
                "https://linkedin.com/in/fullstackdev-vidhuprakashtp",
                "https://github.com/VidhuPrakash",
                "https://www.instagram.com/vidhu.prakashhh",
                "https://www.facebook.com/vidhu.prakashhh/",
              ],
            }),
          }}
        />
      </head>
      <body>
        <Analytics />
        <ThemeProvider
          defaultTheme="dark"
          enableSystem={true}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
