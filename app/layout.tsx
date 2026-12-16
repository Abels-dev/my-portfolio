import type { Metadata } from "next";
import { Outfit, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ToasterProvider } from "@/components/toaster-provider";
import fs from "node:fs/promises";
import path from "node:path";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Read basic site data from public/portfolio.json to populate metadata and JSON-LD
async function readSiteData() {
  try {
    const p = path.join(process.cwd(), "public", "portfolio.json");
    const raw = await fs.readFile(p, "utf-8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function getSiteUrl() {
  if (process.env.SITE_URL) return process.env.SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await readSiteData();
  const title = data?.personalInfo?.name ? `${data.personalInfo.name} | Portfolio` : "Abel Getachew | Portfolio";
  const description = data?.about?.description?.[0] ?? "Portfolio website for Abel Getachew";
  const siteUrl = getSiteUrl();
  const ogImage = `${siteUrl}/og.png`;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: data?.personalInfo?.name ?? "Portfolio",
      type: "website",
      url: siteUrl,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${data?.personalInfo?.name ?? "Portfolio"} — Preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const data = await readSiteData();
  const person = data
    ? {
        "@context": "https://schema.org",
        "@type": "Person",
        name: data.personalInfo?.name ?? "",
        url: getSiteUrl(),
        jobTitle: data.personalInfo?.title ?? "",
        description: data.about?.description?.[0] ?? "",
        sameAs: Object.values(data.contact?.socials ?? {}).filter(Boolean),
      }
    : null;

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          <ToasterProvider />
        </ThemeProvider>
        {person ? (
          <script
            key="ld-json"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
          />
        ) : null}
      </body>
    </html>
  );
}
