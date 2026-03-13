import { Helmet } from "react-helmet-async";

const SITE_NAME = "Nimtim Global Logistics";
const BASE_URL = "https://nimtimlogistics.com";
const DEFAULT_OG_IMAGE = `${BASE_URL}/logo.jpeg`;

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  noindex?: boolean;
}

export function SeoHead({ title, description, path, ogImage, noindex }: SeoHeadProps) {
  const url = `${BASE_URL}${path}`;
  const image = ogImage || DEFAULT_OG_IMAGE;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
    </Helmet>
  );
}

export { SITE_NAME, BASE_URL };
