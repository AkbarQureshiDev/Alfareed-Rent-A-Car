import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { blogPosts } from "@/data";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export function HomeBlog() {
  const posts = blogPosts.slice(0, 3);
  const [featured, ...rest] = posts;

  if (!featured) return null;

  return (
    <section
      className={`${poppins.className} bg-white py-14 sm:py-16 lg:py-24`}
    >
      <Container className="max-w-[1200px]">
        {/* Header Row */}
        <Reveal>
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C6066]">
                Journal &amp; Guides
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                Latest Blogs &amp; Travel Guides
              </h2>
            </div>

            <Link
              href="/blog"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-neutral-200 bg-white px-5 py-2.5 text-sm font-semibold !text-[#111111] transition-all duration-200 hover:border-[#111111] hover:bg-[#111111] hover:!text-white active:scale-[0.98]"
            >
              <span>View all articles</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured Post (Left - Larger Spotlight Card) */}
          <Reveal className="lg:col-span-7" delay={50}>
            <Link
              href={`/blog/${featured.slug}`}
              className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-3xl bg-[#111111] shadow-[0_14px_34px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(0,0,0,0.14)] sm:min-h-[440px]"
            >
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 58vw"
                priority
              />

              <div
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 transition-opacity duration-500 group-hover:from-black/95"
                aria-hidden="true"
              />

              <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-2 sm:left-7 sm:right-7 sm:top-7">
                <span className="rounded-full bg-white/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                  Featured
                </span>
                <span className="rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-neutral-200 backdrop-blur-md">
                  {featured.date}
                </span>
              </div>

              <div className="relative z-10 p-6 sm:p-8">
                <h3 className="text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-[15px]">
                  {featured.excerpt}
                </p>

                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
                  <span className="border-b border-white/40 pb-0.5 transition-colors group-hover:border-white">
                    Read full guide
                  </span>
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#111111] transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          {/* Secondary Posts (Right - Properly Proportioned Thumbnails) */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {rest.map((post, index) => (
              <Reveal key={post.slug} delay={(index + 1) * 90} className="flex-1">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200/70 bg-[#f7f7f8] p-3.5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-neutral-300 hover:bg-white hover:shadow-[0_18px_40px_rgba(0,0,0,0.06)] sm:flex-row sm:items-center sm:gap-5 sm:p-4"
                >
                  {/* Fixed Landscape Aspect Ratio Thumbnail */}
                  <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl bg-neutral-200 sm:aspect-[4/3] sm:w-48">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 192px"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-20"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex min-w-0 flex-1 flex-col justify-between px-1 pb-1 pt-4 sm:px-0 sm:py-0.5">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C6066]">
                        {post.date}
                      </p>
                      <h3 className="mt-1.5 line-clamp-2 text-lg font-semibold leading-snug text-[#111111] transition-colors group-hover:text-neutral-700">
                        {post.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-neutral-500">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between pt-1">
                      <span className="text-xs font-semibold text-[#111111] transition-colors group-hover:text-neutral-700">
                        Read article
                      </span>
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#111111] shadow-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-[#111111] group-hover:text-white"
                        aria-hidden="true"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}