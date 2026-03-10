import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'Salus Trust HMO';
const SITE_URL = 'https://www.salustrustng.com';
const DEFAULT_IMAGE = `${SITE_URL}/salus-og.png`;
const DEFAULT_DESCRIPTION =
  'Salus Trust is a Catholic faith-based Health Maintenance Organization (HMO) providing affordable, ethical, and compassionate healthcare plans to every Nigerian.';

export default function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  canonical,
  image = DEFAULT_IMAGE,
  type = 'website',
  jsonLd,
  noIndex = false,
}) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Affordable Health Insurance Plans in Nigeria`;
  const canonicalUrl = canonical ? `${SITE_URL}${canonical}` : undefined;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={image} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_NG" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* JSON-LD Structured Data */}
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
}

// Reusable JSON-LD schema builders
export const schemas = {
  organization: {
    '@context': 'https://schema.org',
    '@type': 'MedicalOrganization',
    name: 'Salus Trust Limited',
    alternateName: 'Salus Trust HMO',
    url: SITE_URL,
    logo: `${SITE_URL}/salus-logo.png`,
    description: DEFAULT_DESCRIPTION,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '6/7 Force Road, Opposite TBS',
      addressLocality: 'Lagos Island',
      addressRegion: 'Lagos',
      addressCountry: 'NG',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+234-805-227-2587',
      contactType: 'customer service',
      availableLanguage: 'English',
    },
    email: 'info@salustrustng.com',
    sameAs: [
      'https://www.facebook.com/salustrust',
      'https://x.com/SALUSTRUST',
      'https://www.instagram.com/salustrust',
      'https://www.linkedin.com/in/salus-trust-limited-a252ab2b0',
    ],
  },

  breadcrumbList: (items) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      ...items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 2,
        name: item.label,
        ...(item.path ? { item: `${SITE_URL}${item.path}` } : {}),
      })),
    ],
  }),

  faqPage: (faqs) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }),

  article: (post) => ({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    image: post.image,
    datePublished: post.date,
    author: {
      '@type': 'Organization',
      name: 'Salus Trust HMO',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Salus Trust HMO',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/salus-logo.png`,
      },
    },
    description: post.excerpt || '',
  }),
};
