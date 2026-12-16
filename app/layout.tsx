import type { Metadata } from "next";
import { Outfit, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ToasterProvider } from "@/components/toaster-provider";
import { getSiteUrl } from "@/lib/site";
import type { PortfolioData } from "@/lib/portfolio";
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

async function readSiteData(): Promise<PortfolioData | null> {
  try {
    const p = path.join(process.cwd(), "public", "portfolio.json");
    const raw = await fs.readFile(p, "utf-8");
    return JSON.parse(raw) as PortfolioData;
  } catch {
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await readSiteData();
  const name = data?.personalInfo?.name ?? "Abel Getachew";
  const role = data?.personalInfo?.title ?? "Full-Stack Developer";
  const title = `${name} — ${role}`;
  const description =
    "Full-stack developer in Addis Ababa building Next.js, NestJS, PostgreSQL, offline-first PWAs, and AI workflow automation systems.";
  const siteUrl = getSiteUrl();
  const ogImage = `${siteUrl}/og.png`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${name}`,
    },
    description,
    keywords: [
      name,
      "Full-Stack Developer",
      "Software Engineer",
      "Addis Ababa",
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "AI Workflow Automation",
      "Manifest V3",
    ],
    authors: [{ name, url: siteUrl }],
    creator: name,
    alternates: {
      canonical: "/",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title,
      description,
      siteName: name,
      locale: "en_US",
      type: "website",
      url: siteUrl,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${name} — ${role}`,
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
  const siteUrl = getSiteUrl();

  const rawEmail = data?.contact?.socials?.email?.replace(/^mailto:/i, "");
  const profileUrls = Object.values(data?.contact?.socials ?? {}).filter(
    (value): value is string => typeof value === "string" && value.startsWith("https://"),
  );
  const skillNames = [
    ...(data?.skills?.frontend ?? []).map((s) => s.name),
    ...(data?.skills?.backend ?? []).map((s) => s.name),
    ...(data?.skills?.tools ?? []).map((s) => s.name),
    "AI Workflow Automation",
    "Manifest V3 Extensions",
  ];

  const person = data
    ? {
        "@context": "https://schema.org",
        "@type": "Person",
        name: data.personalInfo.name,
        url: siteUrl,
        image: `${siteUrl}/images/profile.png`,
        jobTitle: data.personalInfo.title,
        description:
          "Full-stack developer in Addis Ababa building Next.js, NestJS, PostgreSQL, offline-first PWAs, and AI workflow automation systems.",
        ...(rawEmail ? { email: rawEmail } : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Addis Ababa",
          addressCountry: "ET",
        },
        worksFor: {
          "@type": "Organization",
          name: "Nexus Technology",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Addis Ababa University",
        },
        knowsAbout: Array.from(new Set(skillNames)),
        sameAs: profileUrls,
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
