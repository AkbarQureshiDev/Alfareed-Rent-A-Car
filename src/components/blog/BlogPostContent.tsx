import Image from "next/image";
import Link from "next/link";
import { Breadcrumb, CtaBanner } from "@/components/shared";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { blogCategories, blogPosts } from "@/data";
import type { BlogPost } from "@/types";

type BlogPostContentProps = {
  post: BlogPost;
};

type ContextLink = { label: string; href: string; kind: "Service" | "Vehicle" | "Location" | "Category" };

const POST_CONTEXT_LINKS: Record<string, ContextLink[]> = {
  "chauffeur-car-rental-islamabad": [
    { label: "Daily Car Rental", href: "/services/daily-car-rental/", kind: "Service" },
    { label: "Monthly Car Rental", href: "/services/monthly-car-rental/", kind: "Service" },
    { label: "Economy Fleet", href: "/categories/economy/", kind: "Category" },
    { label: "Toyota Corolla", href: "/cars/toyota-corolla/", kind: "Vehicle" },
    { label: "Rent a Car in Islamabad", href: "/rent-a-car/islamabad/", kind: "Location" },
  ],
  "islamabad-weekend-drive": [
    { label: "Rent a Car in Islamabad", href: "/rent-a-car/islamabad/", kind: "Location" },
    { label: "Daily Car Rental", href: "/services/daily-car-rental/", kind: "Service" },
    { label: "Weekly Car Rental", href: "/services/weekly-car-rental/", kind: "Service" },
    { label: "Kia Sportage", href: "/cars/kia-sportage/", kind: "Vehicle" },
    { label: "Honda BR-V", href: "/cars/honda-br-v/", kind: "Vehicle" },
  ],
  "murree-car-rental-tips": [
    { label: "Rent a Car for Murree", href: "/rent-a-car/murree/", kind: "Location" },
    { label: "Tourism Fleet", href: "/categories/tourism/", kind: "Category" },
    { label: "Toyota Fortuner", href: "/cars/toyota-fortuner/", kind: "Vehicle" },
    { label: "Toyota Prado", href: "/cars/toyota-prado/", kind: "Vehicle" },
    { label: "Weekly Car Rental", href: "/services/weekly-car-rental/", kind: "Service" },
  ],
  "corporate-fleet-guide": [
    { label: "Corporate Car Rental", href: "/services/corporate-car-rental/", kind: "Service" },
    { label: "Corporate Fleet", href: "/categories/corporate/", kind: "Category" },
    { label: "Monthly Car Rental", href: "/services/monthly-car-rental/", kind: "Service" },
    { label: "Executive Car Rental", href: "/services/executive-car-rental/", kind: "Service" },
    { label: "Honda Civic 2025", href: "/cars/honda-civic-2025/", kind: "Vehicle" },
    { label: "Rent a Car in Islamabad", href: "/rent-a-car/islamabad/", kind: "Location" },
  ],
  "lahore-city-rental-guide": [
    { label: "Rent a Car in Lahore", href: "/rent-a-car/lahore/", kind: "Location" },
    { label: "Daily Car Rental", href: "/services/daily-car-rental/", kind: "Service" },
    { label: "Hotel Transfer", href: "/services/hotel-transfer/", kind: "Service" },
    { label: "Toyota Corolla", href: "/cars/toyota-corolla/", kind: "Vehicle" },
    { label: "Toyota Fortuner", href: "/cars/toyota-fortuner/", kind: "Vehicle" },
  ],
  "northern-areas-suv-guide": [
    { label: "Tourism Fleet", href: "/categories/tourism/", kind: "Category" },
    { label: "Toyota Prado", href: "/cars/toyota-prado/", kind: "Vehicle" },
    { label: "Toyota Land Cruiser V8", href: "/cars/toyota-land-cruiser-v8/", kind: "Vehicle" },
    { label: "Car Rental for Hunza", href: "/rent-a-car/hunza/", kind: "Location" },
    { label: "Car Rental for Skardu", href: "/rent-a-car/skardu/", kind: "Location" },
    { label: "Car Rental for Kaghan", href: "/rent-a-car/kaghan/", kind: "Location" },
    { label: "Weekly Car Rental", href: "/services/weekly-car-rental/", kind: "Service" },
  ],
  "airport-transfer-checklist": [
    { label: "Airport Pick & Drop", href: "/services/airport-pick-drop/", kind: "Service" },
    { label: "Islamabad Airport (ISB)", href: "/rent-a-car/islamabad-airport/", kind: "Location" },
    { label: "Hotel Transfer", href: "/services/hotel-transfer/", kind: "Service" },
    { label: "Toyota Corolla", href: "/cars/toyota-corolla/", kind: "Vehicle" },
    { label: "Toyota Hiace High Roof", href: "/cars/toyota-hiace-high-roof/", kind: "Vehicle" },
  ],
  "rawalpindi-day-trip-guide": [
    { label: "Rent a Car in Rawalpindi", href: "/rent-a-car/rawalpindi/", kind: "Location" },
    { label: "Saddar Rawalpindi", href: "/rent-a-car/saddar-rawalpindi/", kind: "Location" },
    { label: "Daily Car Rental", href: "/services/daily-car-rental/", kind: "Service" },
    { label: "Suzuki Swift", href: "/cars/suzuki-swift-auto/", kind: "Vehicle" },
    { label: "Rent a Car for Taxila", href: "/rent-a-car/taxila/", kind: "Location" },
  ],
};

export function BlogPostContent({ post }: BlogPostContentProps) {
  const category = blogCategories.find((item) => item.slug === post.category);
  const contextLinks = POST_CONTEXT_LINKS[post.slug] ?? [];
  const related = blogPosts
    .filter((item) => item.category === post.category && item.slug !== post.slug)
    .slice(0, 3);

  return (
    <>
      <section className="relative min-h-[360px] w-full overflow-hidden sm:min-h-[440px] lg:min-h-[520px]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          fetchPriority="high"
          unoptimized={!post.image.startsWith("/")}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/45 to-primary/20" />
        <Container className="relative z-10 flex min-h-[360px] flex-col justify-end py-12 sm:min-h-[440px] sm:py-16 lg:min-h-[520px] lg:pb-20">
          <div className="mb-4">
            <Breadcrumb
              variant="light"
              items={[
                { label: "Blog", href: "/blog" },
                ...(category ? [{ label: category.name, href: `/blog/${category.slug}` }] : []),
                { label: post.title, href: `/blog/${post.slug}` },
              ]}
            />
          </div>
          <Reveal>
            {category ? (
              <Link
                href={`/blog/${category.slug}`}
                className="mb-4 inline-block w-fit rounded-full bg-secondary px-4 py-1 text-xs font-semibold uppercase tracking-wider !text-white transition hover:brightness-110"
              >
                {category.name}
              </Link>
            ) : null}
            <h1 className="hero-shadow max-w-3xl font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm text-white/85 sm:text-base">{post.excerpt}</p>
            <p className="mt-6 text-sm font-medium text-white/70">
              By {post.author} • {post.date} • {post.readTime}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="border-b border-primary/8 bg-[#f3f4f5] py-6">
        <Container>
          <nav className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            <Link href="/blog" className="hover:text-primary">
              Blog
            </Link>
            {category ? (
              <>
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                <Link href={`/blog/${category.slug}`} className="hover:text-primary">
                  {category.name}
                </Link>
              </>
            ) : null}
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            <span className="font-medium text-primary line-clamp-1">{post.title}</span>
          </nav>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <article className="lg:col-span-8">
              <Reveal>
                <div className="space-y-5 text-base leading-relaxed text-primary/80 sm:text-lg">
                  {post.content.map((paragraph) => (
                    <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>

              {post.tips && post.tips.length > 0 ? (
                <Reveal delay={80}>
                  <div className="mt-10 rounded-xl border border-secondary/20 bg-secondary/5 p-6 sm:p-8">
                    <h2 className="font-heading text-lg font-semibold text-primary sm:text-xl">
                      Quick tips
                    </h2>
                    <ul className="mt-4 space-y-3">
                      {post.tips.map((tip) => (
                        <li key={tip} className="flex gap-3 text-sm text-primary/75 sm:text-base">
                          <span className="material-symbols-outlined mt-0.5 shrink-0 text-secondary text-[20px]">
                            check_circle
                          </span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ) : null}

              {post.cta ? (
                <Reveal delay={120}>
                  <p className="mt-10 border-l-4 border-accent pl-5 text-base font-medium text-primary sm:text-lg">
                    {post.cta}
                  </p>
                </Reveal>
              ) : null}

              {contextLinks.length > 0 ? (
                <Reveal delay={140}>
                  <div className="mt-10 rounded-2xl border border-primary/10 bg-[#f8f9fb] p-6">
                    <h2 className="font-heading text-lg font-bold text-primary">
                      Recommended Rentals &amp; Destinations
                    </h2>
                    <p className="mt-1 text-xs text-muted">
                      Explore vehicles, services, and locations mentioned in this guide.
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2.5">
                      {contextLinks.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-white px-4 py-2 text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary"
                          >
                            <span>{item.label}</span>
                            <span className="text-[10px] font-medium text-muted">· {item.kind}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ) : null}
            </article>

            <aside className="space-y-8 lg:col-span-4">
              <Reveal delay={60}>
                <div className="luxury-card-shadow rounded-xl border-2 border-secondary bg-white p-6 sm:p-8">
                  <h2 className="border-b border-primary/8 pb-4 font-heading text-lg font-semibold">
                    Categories
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {blogCategories.map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/blog/${item.slug}`}
                          className={`text-sm transition hover:text-secondary ${
                            item.slug === post.category ? "font-semibold text-secondary" : "text-muted"
                          }`}
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {related.length > 0 ? (
                <Reveal delay={100}>
                  <div className="luxury-card-shadow rounded-xl border-2 border-secondary bg-white p-6 sm:p-8">
                    <h2 className="border-b border-primary/8 pb-4 font-heading text-lg font-semibold">
                      Related reads
                    </h2>
                    <div className="mt-5 space-y-5">
                      {related.map((item) => (
                        <Link key={item.slug} href={`/blog/${item.slug}`} className="group flex gap-4">
                          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              className="object-cover transition group-hover:scale-110"
                              sizes="64px"
                            />
                          </div>
                          <div>
                            <h3 className="text-sm font-semibold text-primary transition group-hover:text-secondary">
                              {item.title}
                            </h3>
                            <span className="text-xs text-muted">{item.date}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ) : null}
            </aside>
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Plan your next trip with Al Fareed"
        description="Book a sedan, SUV, or chauffeur for city days, airport transfers, and mountain weekends."
      />
    </>
  );
}
