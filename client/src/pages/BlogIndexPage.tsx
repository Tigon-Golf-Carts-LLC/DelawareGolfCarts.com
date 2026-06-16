import { Link, useParams } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import BlogSEO from "@/components/BlogSEO";
import { getAllPosts } from "@/data/blog/posts";
import { POSTS_PER_PAGE, SITE_URL } from "@/data/blog/types";

function formatDate(iso: string): string {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogIndexPage() {
  const params = useParams();
  const rawPage = params.page ? parseInt(params.page, 10) : 1;
  const posts = getAllPosts();
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const currentPage = Number.isNaN(rawPage) || rawPage < 1 ? 1 : Math.min(rawPage, totalPages);

  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const pagePosts = posts.slice(start, start + POSTS_PER_PAGE);

  const canonicalUrl =
    currentPage === 1 ? `${SITE_URL}/blog` : `${SITE_URL}/blog/page/${currentPage}`;
  const prevUrl =
    currentPage > 1
      ? currentPage === 2
        ? `${SITE_URL}/blog`
        : `${SITE_URL}/blog/page/${currentPage - 1}`
      : undefined;
  const nextUrl =
    currentPage < totalPages ? `${SITE_URL}/blog/page/${currentPage + 1}` : undefined;

  const pageTitle =
    currentPage === 1
      ? "Delaware Golf Carts Blog: Guides, Tips & City Insights"
      : `Delaware Golf Carts Blog - Page ${currentPage}`;
  const pageDescription =
    "Expert golf cart guides for Delaware: buying, renting, street-legal LSV laws, battery service, financing, and city-by-city insights from Delaware Golf Carts.";

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Delaware Golf Carts Blog",
    url: `${SITE_URL}/blog`,
    description: pageDescription,
    publisher: {
      "@type": "Organization",
      name: "Delaware Golf Carts",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/attached_assets/Delaware Golf Carts (1)_1756223019614.png`,
      },
    },
    blogPost: pagePosts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE_URL}/blog/${p.slug}`,
      datePublished: p.publishDate,
      image: `${SITE_URL}${p.heroImage}`,
    })),
  };

  const pageHref = (page: number) => (page === 1 ? "/blog" : `/blog/page/${page}`);

  return (
    <>
      <BlogSEO
        title={pageTitle}
        description={pageDescription}
        canonicalUrl={canonicalUrl}
        image="/attached_assets/generated_images/blog-de-buyers-guide.png"
        imageAlt="Delaware Golf Carts blog featuring electric golf carts across Delaware"
        type="website"
        prevUrl={prevUrl}
        nextUrl={nextUrl}
        jsonLd={itemListJsonLd}
      />

      <div className="min-h-screen bg-gray-50">
        {/* Hero */}
        <section className="bg-gradient-to-r from-theme-primary to-blue-700 text-white py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Delaware Golf Carts Blog</h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-blue-100">
              Expert guides on buying, renting, and owning electric golf carts across Delaware —
              from street-legal LSV laws to city-by-city insights.
            </p>
          </div>
        </section>

        {/* Posts grid */}
        <section className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pagePosts.map((post) => (
              <article key={post.slug} className="h-full">
                <Card className="h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow">
                  <Link href={`/blog/${post.slug}`} className="block">
                    <img
                      src={post.heroImage}
                      alt={post.heroImageAlt}
                      loading="lazy"
                      className="w-full h-52 object-cover"
                    />
                  </Link>
                  <CardContent className="flex flex-col flex-grow p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge className="bg-theme-orange hover:bg-theme-orange text-white">
                        {post.targetCity ?? post.category}
                      </Badge>
                    </div>
                    <h2 className="text-xl font-bold text-theme-primary mb-2">
                      <Link href={`/blog/${post.slug}`} className="hover:text-theme-orange">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-gray-600 text-sm mb-4 flex-grow">{post.excerpt}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <time
                        dateTime={post.publishDate}
                        className="flex items-center gap-1 text-xs text-gray-500"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(post.publishDate)}
                      </time>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 text-theme-orange font-medium text-sm hover:text-orange-600"
                      >
                        Read more <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              className="flex items-center justify-center gap-2 mt-12"
              aria-label="Blog pagination"
            >
              {currentPage > 1 ? (
                <Link href={pageHref(currentPage - 1)} aria-label="Previous page">
                  <Button variant="outline" size="icon">
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                </Link>
              ) : (
                <Button variant="outline" size="icon" disabled aria-label="Previous page">
                  <ChevronLeft className="w-4 h-4" />
                </Button>
              )}

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Link key={page} href={pageHref(page)} aria-label={`Page ${page}`}>
                  <Button
                    variant={page === currentPage ? "default" : "outline"}
                    size="icon"
                    aria-current={page === currentPage ? "page" : undefined}
                    className={page === currentPage ? "bg-theme-primary" : ""}
                  >
                    {page}
                  </Button>
                </Link>
              ))}

              {currentPage < totalPages ? (
                <Link href={pageHref(currentPage + 1)} aria-label="Next page">
                  <Button variant="outline" size="icon">
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </Link>
              ) : (
                <Button variant="outline" size="icon" disabled aria-label="Next page">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              )}
            </nav>
          )}
        </section>
      </div>
    </>
  );
}
