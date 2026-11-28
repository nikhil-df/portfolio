import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "lenis/dist/lenis.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LoadingProvider } from "@/components/loader/loading-provider";
import { Navbar } from "@/components/navbar";
import { portfolioData } from "@/lib/information";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Excon local font (Variable)
const excon = localFont({
  src: "../../public/fonts/excon/WEB/fonts/Excon-Variable.woff2",
  variable: "--font-excon",
  display: "swap",
  preload: true,
});

// Boska local font (Variable)
const boska = localFont({
  src: [
    {
      path: "../../public/fonts/Boska_Complete/Fonts/WEB/fonts/Boska-Variable.woff2",
      weight: "200 900",
      style: "normal",
    },
    {
      path: "../../public/fonts/Boska_Complete/Fonts/WEB/fonts/Boska-VariableItalic.woff2",
      weight: "200 900",
      style: "italic",
    },
  ],
  variable: "--font-boska",
  display: "swap",
  preload: true,
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const getSiteUrl = () => {
  let url =
    process.env.VERCEL_URL ||
    "http://localhost:3000";
  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = `https://${url}`;
  }
  return url;
};

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${portfolioData.personalInfo.fullName} | ${portfolioData.personalInfo.headline}`,
    template: `%s | ${portfolioData.personalInfo.fullName}`,
  },
  description: portfolioData.personalInfo.bio,
  keywords: [
    "Nikhil ",
    "Nikhil",
    "",
    "noobie-sys",
    "Creative Developer",
    "Frontend Developer",
    "Web Designer",
    "Portfolio",
    "Next.js Portfolio",
    "React Developer",
    "Three.js Portfolio",
    "GSAP Animations",
  ],
  authors: [{ name: portfolioData.personalInfo.fullName }],
  creator: portfolioData.personalInfo.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${portfolioData.personalInfo.fullName} | ${portfolioData.personalInfo.headline}`,
    description: portfolioData.personalInfo.bio,
    siteName: `${portfolioData.personalInfo.fullName} Portfolio`,
    images: [
      {
        url: "/social-media.png",
        width: 1200,
        height: 630,
        alt: `${portfolioData.personalInfo.fullName} - Social Preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.personalInfo.fullName} | ${portfolioData.personalInfo.headline}`,
    description: portfolioData.personalInfo.bio,
    creator: "@developer_Nikhil7",
    images: ["/social-media.png"],
  },
  icons: {
    icon: [
      {
        url: "/favicon_io/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon_io/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      { url: "/favicon.ico" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      {
        url: "/favicon_io/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/favicon_io/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-loading="true"
      className={` ${excon.variable} ${boska.variable}  h-screen antialiased`}
    >
      <body className="h-screen flex flex-col bg-background text-foreground ">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={true}
          storageKey="theme"
        >
          <LoadingProvider>
            <Navbar />
            {children}
          </LoadingProvider>
          <Analytics />
          <SpeedInsights />
        </ThemeProvider>
      </body>
    </html>
  );
}
