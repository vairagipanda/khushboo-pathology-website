import { SITE } from "../data/site";

type SeoProps = {
  title: string;
  description: string;
  path: string;
};

/**
 * Per-page SEO. React 19 hoists <title>/<meta>/<link> rendered from
 * components into <head>, so every route gets crawlable metadata.
 */
export const Seo = ({ title, description, path }: SeoProps) => {
  const url = `${SITE.siteUrl}${path}`;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
    </>
  );
};
