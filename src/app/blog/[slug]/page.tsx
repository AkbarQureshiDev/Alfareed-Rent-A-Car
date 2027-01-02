import type { Metadata } from "next";
import { BlogCategoryContent } from "@/components/blog/BlogCategoryContent";
import { BlogPostClientFallback } from "@/components/blog/BlogPostClientFallback";
import { BlogPostContent } from "@/components/blog/BlogPostContent";
import {
  blogCategories,
  blogPosts,
  getBlogCategory,
  getBlogPost,
  getPostsByCategory,
} from "@/data";
import { pageMeta, articleJsonLd, pageUrl, toIsoDate } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  const categoryParams = blogCategories.map((category) => ({
    slug: category.slug,
  }));
  const postParams = blogPosts.map((post) => ({ slug: post.slug }));
  return [...categoryParams, ...postParams];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (post) {
    const metaTitle =
      post.title.length <= 42
        ? post.title
        : post.slug === "chauffeur-car-rental-islamabad"
          ? "Chauffeur Car Rental Guide Pakistan"
          : post.slug === "rawalpindi-day-trip-guide"
            ? "Rawalpindi Day Trip Rental Guide"
            : post.title;
    return pageMeta({
      title: metaTitle,
      description: post.excerpt,
      path: `/blog/${post.slug}`,
      keywords: [
        post.title.toLowerCase(),
        "car rental blog Pakistan",
        "Pakistan travel guide",
      ],
      image: `/og/blog-${post.slug}.jpg`,
      imageAlt: `${post.title} — Al Fareed Rental Car Travel Guide`,
      datePublished: toIsoDate(post.date),
      author: post.author,
    });
  }

  const category = getBlogCategory(slug);
  if (category) {
    return pageMeta({
      title:
        `${category.name} — Tips & Guides`.length <= 40
          ? `${category.name} — Tips & Guides`
          : `${category.name}`,
      description: `${category.name} articles and tips from Al Fareed Rental Car. Expert advice on renting a car in Pakistan.`,
      path: `/blog/${category.slug}`,
      image: `/og/blog-cat-${category.slug}.jpg`,
      imageAlt: `${category.name} — Al Fareed Rental Car`,
      keywords: [category.name.toLowerCase(), "car rental blog Pakistan"],
    });
  }

  return { title: "Blog" };
}

export default async function BlogSlugPage({ params }: Props) {
  const { slug } = await params;

  const post = getBlogPost(slug);
  if (post) {
    const schema = articleJsonLd({
      headline: post.title,
      description: post.excerpt,
      url: pageUrl(`/blog/${post.slug}`),
      image: post.image,
      datePublished: post.date,
      authorName: post.author,
    });

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        <BlogPostContent post={post} />
      </>
    );
  }

  const category = getBlogCategory(slug);
  if (category) {
    return (
      <BlogCategoryContent
        category={category}
        posts={getPostsByCategory(category.slug)}
      />
    );
  }

  return <BlogPostClientFallback slug={slug} />;
}
