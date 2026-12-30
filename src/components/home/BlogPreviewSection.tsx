import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { BLOG_POSTS, formatBlogDate } from "@/features/blog/posts";
import { Badge } from "@/components/ui/Badge";

export function BlogPreviewSection() {
  const previewPosts = BLOG_POSTS.slice(0, 3);

  return (
    <section
      id="blog"
      className="border-t border-[#224F10]/10 bg-[#F6FCEB] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Badge variant="ivory">BLOG &amp; PANDUAN WISATA</Badge>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0D0D0D] sm:text-4xl">
              Inspirasi &amp; Rute{" "}
              <span className="text-[#224F10]">Perjalanan</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#0D0D0D]/70 sm:text-base">
              Artikel panduan liburan Sumatera Barat, Bandung, dan Jakarta untuk
              membantu Anda merencanakan perjalanan terbaik.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#224F10]/20 bg-white px-5 py-2.5 text-xs font-extrabold text-[#224F10] shadow-sm transition-colors hover:bg-[#224F10] hover:text-[#B0E454] sm:text-sm"
          >
            <BookOpen className="h-4 w-4" />
            <span>Semua Artikel Blog</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-3">
          {previewPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-[26px] border border-[#224F10]/12 bg-white shadow-[0_12px_32px_rgba(34,79,16,0.06)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#224F10]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#B0E454] backdrop-blur-sm">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-2.5 text-[11px] font-semibold text-[#0D0D0D]/55">
                    <span>{formatBlogDate(post.publishedAt)}</span>
                    <span>•</span>
                    <span>{post.readTimeMinutes} menit baca</span>
                  </div>
                  <h3 className="mt-2 line-clamp-2 text-lg font-extrabold leading-snug text-[#0D0D0D] transition-colors group-hover:text-[#224F10]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#0D0D0D]/70 sm:text-sm">
                    {post.excerpt}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#224F10]">
                  <span>Baca Panduan</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
