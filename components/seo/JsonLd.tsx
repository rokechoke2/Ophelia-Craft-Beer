import { siteConfig } from "@/config/site.config";
import { translate } from "@/lib/i18n";

const { site, business, seo } = siteConfig;

export function JsonLd() {
  const locale = site.defaultLocale;

  const data = {
    "@context": "https://schema.org",
    "@type": "BarOrPub",
    name: business.legalName ?? business.name,
    description: translate(seo.description, locale),
    url: site.url,
    ...(business.phone && { telephone: business.phone }),
    ...(business.email && { email: business.email }),
    ...(business.address && { address: business.address }),
    ...(business.menuUrl && {
      hasMenu: new URL(business.menuUrl, site.url).toString(),
    }),
    ...(business.instagram && {
      sameAs: [`https://instagram.com/${business.instagram.replace(/^@/, "")}`],
    }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
