import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Tag,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/Badge";
import {
  BLOG_POSTS,
  formatBlogDate,
  getBlogPostBySlug,
} from "@/features/blog/posts";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Artikel Tidak Ditemukan — Kita Tour Indonesia",
    };
  }

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    authors: [{ name: post.author }],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      locale: "id_ID",
      url: `/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [
        {
          url: post.coverImage,
          alt: post.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [post.coverImage],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(
    0,
    3
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.metaDescription,
        image: post.coverImage,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: {
          "@type": "Organization",
          name: post.author,
        },
        publisher: {
          "@type": "Organization",
          name: "Kita Tour Indonesia",
        },
        keywords: post.keywords.join(", "),
        inLanguage: "id-ID",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: "/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: "/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `/blog/${post.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#F6FCEB] pb-20 pt-28 text-[#0D0D0D] sm:pt-32">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <article className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          {/* Breadcrumb & Back */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#224F10] hover:underline sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Semua Artikel</span>
            </Link>
            <Badge variant="forest">{post.category}</Badge>
          </div>

          {/* Article Header */}
          <header className="mt-6">
            <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-[#0D0D0D] sm:text-4xl lg:text-[42px]">
              {post.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#0D0D0D]/60 sm:text-sm">
              <span>{post.author}</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#224F10]" />
                {formatBlogDate(post.publishedAt)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#224F10]" />
                {post.readTimeMinutes} menit baca
              </span>
            </div>
          </header>

          {/* Hero Cover Image */}
          <div className="relative mt-7 h-[240px] w-full overflow-hidden rounded-[28px] border border-[#224F10]/15 shadow-[0_18px_40px_rgba(34,79,16,0.1)] sm:h-[380px]">
            <Image
              src={post.coverImage}
              alt={post.coverAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>

          {/* Lead Excerpt */}
          <p className="mt-8 rounded-2xl border-l-4 border-[#B0E454] bg-white px-5 py-4 text-sm font-medium leading-relaxed text-[#0D0D0D]/80 shadow-sm sm:px-6 sm:text-base">
            {post.excerpt}
          </p>

          {/* Article Sections */}
          <div className="mt-8 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3.5">
                <h2 className="text-xl font-extrabold tracking-tight text-[#224F10] sm:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm leading-relaxed text-[#0D0D0D]/80 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 rounded-2xl border border-[#224F10]/10 bg-white p-5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0D0D0D]/80 sm:text-base"
                      >
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#224F10]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* SEO Topic Tags */}
          <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-[#224F10]/12 pt-6">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0D0D0D]/60">
              <Tag className="h-3.5 w-3.5" />
              Topik:
            </span>
            {post.keywords.map((keyword) => (
              <span
                key={keyword}
                className="rounded-full border border-[#224F10]/15 bg-white px-3 py-1 text-xs font-semibold text-[#224F10]"
              >
                #{keyword}
              </span>
            ))}
          </div>

          {/* Conversion CTA Card */}
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[28px] bg-[#224F10] p-6 text-white shadow-xl sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B0E454]">
                SIAP BERANGKAT?
              </p>
              <h3 className="mt-1.5 text-xl font-extrabold sm:text-2xl">
                {post.relatedPackageLabel}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#EAFFD0]/85 sm:text-sm">
                Cek ketersediaan kursi, pilih tanggal perjalanan, dan gunakan
                kode promo <strong className="text-[#B0E454]">FREEDRONE</strong>{" "}
                untuk bonus dokumentasi udara.
              </p>
            </div>
            <Link
              href={`/booking?dest=${post.relatedDestinationSlug}&promo=FREEDRONE`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#B0E454] px-5 py-3 text-xs font-extrabold text-[#0D0D0D] shadow-lg transition-transform hover:scale-105 sm:text-sm"
            >
              <span>Pesan Paket Sekarang</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </article>

        {/* Related Articles */}
        <section className="mx-auto mt-16 max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 border-t border-[#224F10]/12 pt-10">
            <h2 className="text-xl font-extrabold tracking-tight text-[#0D0D0D] sm:text-2xl">
              Panduan Wisata Lainnya
            </h2>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#224F10] hover:underline sm:text-sm"
            >
              <span>Lihat Semua</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-[#224F10]/12 bg-white shadow-sm transition-transform hover:-translate-y-1"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={related.coverImage}
                    alt={related.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#224F10]">
                      {related.category}
                    </span>
                    <h3 className="mt-1.5 line-clamp-2 text-base font-extrabold leading-snug text-[#0D0D0D] group-hover:text-[#224F10]">
                      {related.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#224F10]">
                    Baca Artikel
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
