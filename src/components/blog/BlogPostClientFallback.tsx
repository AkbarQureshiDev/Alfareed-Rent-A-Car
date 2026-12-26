import Link from "next/link";

type BlogPostClientFallbackProps = {
  slug: string;
};

export function BlogPostClientFallback({ slug }: BlogPostClientFallbackProps) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 bg-background px-4 text-center">
      <h1 className="font-heading text-2xl font-semibold text-primary">Article not found</h1>
      <p className="max-w-md text-sm text-muted">
        No article found for &quot;{slug}&quot;. It may have been removed or the link is incorrect.
      </p>
      <Link href="/blog" className="rounded-xl bg-secondary px-5 py-3 text-sm font-semibold !text-white">
        Back to Blog
      </Link>
    </div>
  );
}
