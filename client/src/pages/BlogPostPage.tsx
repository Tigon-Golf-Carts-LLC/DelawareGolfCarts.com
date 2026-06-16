import { Link, useParams } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight, Phone, ChevronLeft } from "lucide-react";
import BlogSEO from "@/components/BlogSEO";
import MarkdownContent from "@/components/MarkdownContent";
import NotFound from "@/pages/not-found";
import { getPostBySlug, getRelatedPosts } from "@/data/blog/posts";
import { SITE_URL } from "@/data/blog/types";

function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug ?? "";
  const post = getPostBySlug(slug);

  if (!post) {
    return <NotFound />;
  }

  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;
  const absoluteImage = `${SITE_URL}${post.heroImage}`;
  const related = getRelatedPosts(post);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
    headline: post.title,
    description: post.metaDescription,
    image: [absoluteImage],
    datePublished: post.publishDate,
    dateModified: post.modifiedDate,
    author: { "@type": "Organization", name: post.author, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: "Delaware Golf Carts",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/attached_assets/Delaware Golf Carts (1)_1756223019614.png`,
      },
    },
    keywords: [post.primaryKeyword, ...post.semanticKeywords].join(", "),
    articleSection: post.category,
  };

  return (
    <>
      <BlogSEO
        title={post.seoTitle}
        description={post.metaDescription}
        canonicalUrl={canonicalUrl}
        image={post.heroImage}
        imageAlt={post.heroImageAlt}
        type="article"
        publishedTime={`${post.publishDate}T08:00:00-05:00`}
        modifiedTime={`${post.modifiedDate}T08:00:00-05:00`}
        author={post.author}
        tags={post.tags}
        jsonLd={jsonLd}
      />

      <div className="min-h-screen bg-white">
        {/* Hero image */}
        <div className="relative w-full h-64 md:h-96">
          <img
            src={post.heroImage}
            alt={post.heroImageAlt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
            <div className="max-w-3xl mx-auto">
              <Badge className="bg-theme-orange hover:bg-theme-orange text-white mb-3">
                {post.targetCity ?? post.category}
              </Badge>
            </div>
          </div>
        </div>

        <article className="max-w-3xl mx-auto px-4 py-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-sm text-theme-primary hover:text-theme-orange mb-6"
          >
            <ChevronLeft className="w-4 h-4" /> Back to Blog
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold text-theme-primary mb-4">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8 border-b border-gray-200 pb-6">
            <time dateTime={post.publishDate} className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {formatDate(post.publishDate)}
            </time>
            <span>By {post.author}</span>
          </div>

          <MarkdownContent content={post.body} />

          {/* CTA */}
          <div className="mt-10 rounded-xl bg-theme-primary text-white p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">Ready to Ride?</h2>
            <p className="mb-6 text-blue-100">
              Buy, rent, or service your golf cart with Delaware's premier dealership.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:1-844-844-6638">
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                  <Phone className="w-5 h-5 mr-2" /> Call 1-844-844-6638
                </Button>
              </a>
              <Link href="/contact">
                <Button size="lg" className="bg-white text-theme-primary hover:bg-gray-100">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </article>

        {/* Related posts */}
        {related.length > 0 && (
          <section className="bg-gray-50 py-12 px-4">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-2xl font-bold text-theme-primary mb-6 text-center">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((rel) => (
                  <article key={rel.slug}>
                    <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
                      <Link href={`/blog/${rel.slug}`} className="block">
                        <img
                          src={rel.heroImage}
                          alt={rel.heroImageAlt}
                          loading="lazy"
                          className="w-full h-40 object-cover"
                        />
                      </Link>
                      <CardContent className="flex flex-col flex-grow p-5">
                        <h3 className="text-lg font-semibold text-theme-primary mb-2">
                          <Link href={`/blog/${rel.slug}`} className="hover:text-theme-orange">
                            {rel.title}
                          </Link>
                        </h3>
                        <p className="text-gray-600 text-sm mb-3 flex-grow">{rel.excerpt}</p>
                        <Link
                          href={`/blog/${rel.slug}`}
                          className="inline-flex items-center gap-1 text-theme-orange font-medium text-sm hover:text-orange-600 mt-auto"
                        >
                          Read more <ArrowRight className="w-4 h-4" />
                        </Link>
                      </CardContent>
                    </Card>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
