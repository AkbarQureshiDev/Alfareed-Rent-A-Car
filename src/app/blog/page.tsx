import type { Metadata } from "next";
import { BlogPageContent } from "@/components/blog/BlogPageContent";
import { blogPosts } from "@/data";
import { SCHEMA_IDS, pageMeta, pageUrl, toIsoDate } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Car Rental Guides & Travel Tips",
  description: "Practical car rental tips, northern route guides, airport checklists & company updates for Pakistan from Al Fareed Rental Car.",
  path: "/blog",
  image: "/og/blog.jpg",
  imageAlt: "Al Fareed Rental Car — Pakistan car rental guides and travel tips",
  keywords: ["car rental tips", "Pakistan travel guide"],
});

export default function BlogPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl("/blog")}#webpage`,
    name: "Pakistan Car Rental Guides and Travel Tips",
    url: pageUrl("/blog"),
    description: "Car rental tips, travel guides, and company updates from Al Fareed Rental Car.",
    isPartOf: { "@id": SCHEMA_IDS.website },
    hasPart: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${pageUrl(`/blog/${post.slug}`)}#article`,
      headline: post.title,
      url: pageUrl(`/blog/${post.slug}`),
      datePublished: toIsoDate(post.date),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <BlogPageContent initialPosts={blogPosts} />
    </>
  );
}
