import type { Metadata, Viewport } from "next";
import { Inter, Poppins, Sora } from "next/font/google";
import Script from "next/script";
import { MaterialSymbolsLoader } from "@/components/layout/MaterialSymbolsLoader";
import { SiteShell } from "@/components/layout/SiteShell";
import { brand } from "@/lib/brand";
import {
  LOGO_HEIGHT,
  LOGO_WIDTH,
  SCHEMA_IDS,
  absoluteUrl,
  defaultKeywords,
  pageUrl,
  siteUrl,
} from "@/lib/seo";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: "variable",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: "variable",
});

const poppins400 = Poppins({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-poppins" });
const poppins500 = Poppins({ subsets: ["latin"], weight: "500", display: "swap", variable: "--font-poppins" });
const poppins600 = Poppins({ subsets: ["latin"], weight: "600", display: "swap", variable: "--font-poppins" });
const poppins700 = Poppins({ subsets: ["latin"], weight: "700", display: "swap", variable: "--font-poppins" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: brand.colors.primary,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: brand.name,
    template: `%s | ${brand.name}`,
  },
  description:
    "Best comfortable, chauffeur-driven car rental services in Rawalpindi & Islamabad — plus 24/7 airport pick & drop in Islamabad (ISB) & Lahore (LHE). From PKR 4,000/day.",
  applicationName: brand.name,
  authors: [{ name: brand.name }],
  creator: brand.name,
  publisher: brand.name,
  keywords: [...defaultKeywords],
  category: "travel",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  // Do NOT set alternates.canonical or openGraph.url in root layout:
  // every page sets its own self-referencing canonical via pageMeta(), and
  // putting "/" here wrongly canonicalizes 404.html / _not-found to the homepage.
  alternates: {
    types: {
      "application/rss+xml": [
        {
          url: `${siteUrl}/feed.xml`,
          title: `${brand.name} — Blog & Travel Guides RSS Feed`,
        },
      ],
    },
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: brand.name,
    title: brand.name,
    description: brand.tagline,
    images: [
      {
        url: absoluteUrl("/og/home.jpg"),
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: `${brand.name} — Chauffeur car rental in Islamabad & Rawalpindi`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@alfareedrental",
    title: brand.name,
    description: brand.tagline,
    images: [absoluteUrl("/og/home.jpg")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.png", sizes: "48x48", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon-32.png"],
  },
  verification: {
    google: "cIcK8_lM5ViCP85BZqIOlyn2Ibsud2vUmNslKJRRijs",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const sameAs = [
    brand.social.facebook,
    brand.social.instagram,
    brand.social.twitter,
    brand.social.pinterest,
    brand.googleBusiness,
  ].filter(Boolean);

  const logoObject = {
    "@type": "ImageObject",
    url: `${siteUrl}/logo.png`,
    width: LOGO_WIDTH,
    height: LOGO_HEIGHT,
  };

  // Canonical AutoRental / LocalBusiness entity — referenced globally via @id.
  // Self-serving AggregateRating is intentionally omitted per Google review-snippet guidelines.
  const businessJsonLd = {
    "@context": "https://schema.org",
    "@type": ["AutoRental", "LocalBusiness"],
    "@id": SCHEMA_IDS.business,
    name: brand.name,
    description: brand.tagline,
    url: pageUrl("/"),
    telephone: brand.phoneE164,
    email: brand.email,
    image: {
      "@type": "ImageObject",
      url: `${siteUrl}/images/hero-home.webp`,
    },
    logo: logoObject,
    address: {
      "@type": "PostalAddress",
      streetAddress: brand.location.streetAddress,
      addressLocality: brand.location.city,
      addressRegion: brand.location.region,
      postalCode: brand.location.postalCode,
      addressCountry: brand.location.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "33.5651",
      longitude: "73.0169",
    },
    hasMap: brand.location.mapsUrl,
    areaServed: [
      { "@type": "City", name: "Islamabad" },
      { "@type": "City", name: "Rawalpindi" },
      { "@type": "City", name: "Lahore" },
      { "@type": "Place", name: "F-6 Islamabad" },
      { "@type": "Place", name: "F-7 Islamabad" },
      { "@type": "Place", name: "F-8 Islamabad" },
      { "@type": "Place", name: "Blue Area Islamabad" },
      { "@type": "Place", name: "G-11 Islamabad" },
      { "@type": "Place", name: "G-13 Islamabad" },
      { "@type": "Place", name: "B-17 Islamabad" },
      { "@type": "Place", name: "DHA Islamabad" },
      { "@type": "Place", name: "Bahria Town Rawalpindi & Islamabad" },
      { "@type": "Place", name: "Gulberg Greens Islamabad" },
      { "@type": "Place", name: "PWD Islamabad" },
      { "@type": "Place", name: "Saddar Rawalpindi" },
      { "@type": "Airport", name: "Islamabad International Airport (ISB)" },
      { "@type": "Airport", name: "Allama Iqbal International Airport (LHE)" },
    ],
    priceRange: "$$",
    currenciesAccepted: "PKR",
    paymentAccepted: "Cash, Credit Card, Bank Transfer, JazzCash, EasyPaisa",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    parentOrganization: { "@id": SCHEMA_IDS.organization },
    sameAs,
  };

  // Organization — publisher entity
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": SCHEMA_IDS.organization,
    name: brand.name,
    url: pageUrl("/"),
    logo: logoObject,
    foundingDate: "2018",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: brand.phoneE164,
      contactType: "customer service",
      areaServed: "PK",
      availableLanguage: ["English", "Urdu"],
    },
    sameAs,
  };

  // WebSite — omits SearchAction because /cars/ does not implement ?q= server/query search
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SCHEMA_IDS.website,
    url: pageUrl("/"),
    name: brand.name,
    description: brand.tagline,
    publisher: { "@id": SCHEMA_IDS.organization },
  };

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        {/* Material Symbols — preconnects in head, loaded async via MaterialSymbolsLoader */}
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <noscript>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=optional"
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className={`${sora.variable} ${inter.variable} ${poppins400.variable}`} suppressHydrationWarning>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18444721583"
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', 'AW-18444721583');
            ${
              process.env.NEXT_PUBLIC_GA4_ID
                ? `gtag('config', '${process.env.NEXT_PUBLIC_GA4_ID}', { send_page_view: true });`
                : ""
            }
          `}
        </Script>
        <MaterialSymbolsLoader />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
