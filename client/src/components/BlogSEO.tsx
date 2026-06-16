import { Helmet } from "react-helmet-async";

interface BlogSEOProps {
  title: string;
  description: string;
  canonicalUrl: string;
  image: string;
  imageAlt: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  tags?: string[];
  prevUrl?: string;
  nextUrl?: string;
  jsonLd?: Record<string, unknown>;
}

export default function BlogSEO({
  title,
  description,
  canonicalUrl,
  image,
  imageAlt,
  type = "website",
  publishedTime,
  modifiedTime,
  author,
  tags = [],
  prevUrl,
  nextUrl,
  jsonLd,
}: BlogSEOProps) {
  const absoluteImage = image.startsWith("http")
    ? image
    : `https://delawaregolfcarts.com${image}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      {prevUrl && <link rel="prev" href={prevUrl} />}
      {nextUrl && <link rel="next" href={nextUrl} />}

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta property="og:site_name" content="Delaware Golf Carts" />
      <meta property="og:locale" content="en_US" />
      {type === "article" && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === "article" && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {type === "article" && author && (
        <meta property="article:author" content={author} />
      )}
      {type === "article" &&
        tags.map((tag) => (
          <meta property="article:tag" content={tag} key={tag} />
        ))}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />
      <meta name="twitter:image:alt" content={imageAlt} />

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
}
