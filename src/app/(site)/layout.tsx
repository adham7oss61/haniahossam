import { CustomCursor } from "@/components/custom-cursor";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { CONTACT, settings } from "@/lib/fallback-data";

export const dynamic = "force-dynamic";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: CONTACT.name,
  jobTitle: CONTACT.title,
  email: CONTACT.email,
  telephone: CONTACT.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Alexandria",
    addressCountry: "Egypt",
  },
  sameAs: [CONTACT.linkedin, CONTACT.instagram],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: settings.siteName,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  description: settings.seoDescription,
};

const portfolioJsonLd = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: settings.siteTitle,
  creator: {
    "@type": "Person",
    name: CONTACT.name,
  },
  about: CONTACT.positioning,
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="public-site">
      <SiteNav />
      <CustomCursor />
      <main className="pt-28 lg:pt-36">{children}</main>
      <SiteFooter />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([personJsonLd, websiteJsonLd, portfolioJsonLd]),
        }}
      />
    </div>
  );
}
