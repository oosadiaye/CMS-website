import { Helmet } from "react-helmet-async";

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  );
}

export function OrganizationSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Nimtim Global Logistics",
        url: "https://nimtimlogistics.com",
        logo: "https://nimtimlogistics.com/logo.jpeg",
        description:
          "Nigeria's trusted partner for international shipping, freight forwarding, customs clearance, and door-to-door delivery to 150+ countries.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "4, Aremu Lawal Street, OFF Funsho Owoyemi, Jankara, Ahmadiya, Ojokoro",
          addressLocality: "Lagos",
          addressCountry: "NG",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+2348060757237",
          contactType: "customer service",
          availableLanguage: "English",
        },
        sameAs: [
          "https://www.instagram.com/nimtimlogistics",
        ],
      }}
    />
  );
}

export function LocalBusinessSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Nimtim Global Logistics",
        url: "https://nimtimlogistics.com",
        image: "https://nimtimlogistics.com/logo.jpeg",
        telephone: "+2348060757237",
        email: "info@nimtimlogistics.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "4, Aremu Lawal Street, OFF Funsho Owoyemi, Jankara, Ahmadiya, Ojokoro",
          addressLocality: "Lagos",
          addressCountry: "NG",
        },
        openingHours: "Mo-Fr 08:00-18:00",
        priceRange: "$$",
      }}
    />
  );
}

interface BlogPostingSchemaProps {
  title: string;
  excerpt: string;
  body: string;
  coverImage?: string;
  authorName: string;
  datePublished: string;
  slug: string;
  tags?: string[];
}

export function BlogPostingSchema({
  title,
  excerpt,
  coverImage,
  authorName,
  datePublished,
  slug,
  tags,
}: BlogPostingSchemaProps) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: title,
        description: excerpt,
        image: coverImage || "https://nimtimlogistics.com/logo.jpeg",
        author: {
          "@type": "Person",
          name: authorName,
        },
        publisher: {
          "@type": "Organization",
          name: "Nimtim Global Logistics",
          logo: {
            "@type": "ImageObject",
            url: "https://nimtimlogistics.com/logo.jpeg",
          },
        },
        datePublished,
        mainEntityOfPage: `https://nimtimlogistics.com/blog/${slug}`,
        keywords: tags?.join(", "),
      }}
    />
  );
}

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbSchema({ items }: { items: BreadcrumbItem[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          item: item.url,
        })),
      }}
    />
  );
}
