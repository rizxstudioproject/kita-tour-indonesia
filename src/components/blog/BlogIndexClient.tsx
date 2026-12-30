"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Calendar } from "lucide-react";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  formatBlogDate,
  type BlogCategory,
} from "@/features/blog/posts";
import { Badge } from "@/components/ui/Badge";

export function BlogIndexClient() {
  const [activeCategory, setActiveCategory] = useState<"Semua" | BlogCategory>(
    "Semua"
  );

  const filteredPosts =
    activeCategory === "Semua"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  const [featuredPost, ...otherPosts] = filteredPosts;

  return (
    <main className="min-h-screen bg-[#F6FCEB] pb-20 pt-28 text-[#0D0D0D] sm:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Editorial Hero Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#224F10]/12 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Badge variant="forest">BLOG &amp; PANDUAN WISATA SEO</Badge>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0D0D0D] sm:text-4xl lg:text-5xl">
              Inspirasi Perjalanan{" "}
              <span className="text-[#224F10]">Nusantara</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#0D0D0D]/70 sm:text-base">
              Panduan rute, itinerary terstruktur, serta tips dokumentasi untuk
              destinasi unggulan Sumatera Barat, Bandung, dan Jakarta dari tim
              Kita Tour Indonesia.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="no-scrollbar flex max-w-full flex-nowrap items-center gap-1.5 overflow-x-auto rounded-full border border-[#224F10]/15 bg-white p-1.5 shadow-sm">
            {BLOG_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#224F10] text-[#B0E454]"
                      : "text-[#0D0D0D]/70 hover:text-[#224F10]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Article */}
        {featuredPost && (
          <article className="mt-10 overflow-hidden rounded-[30px] border border-[#224F10]/15 bg-white shadow-[0_20px_50px_rgba(34,79,16,0.08)]">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group grid lg:grid-cols-12"
            >
              <div className="relative min-h-[250px] overflow-hidden sm:min-h-[320px] lg:col-span-6">
                <Image
                  src={featuredPost.coverImage}
                  alt={featuredPost.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 rounded-full bg-[#224F10]/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#B0E454] backdrop-blur-sm">
                  {featuredPost.category}
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-[#0D0D0D]/55">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#224F10]" />
                      {formatBlogDate(featuredPost.publishedAt)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#224F10]" />
                      {featuredPost.readTimeMinutes} menit baca
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl font-extrabold leading-snug tracking-tight text-[#0D0D0D] transition-colors group-hover:text-[#224F10] sm:text-3xl">
                    {featuredPost.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#0D0D0D]/75 sm:text-base">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#224F10]/10 pt-5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#224F10]">
                    <BookOpen className="h-4 w-4" />
                    {featuredPost.author}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B0E454] px-4 py-2 text-xs font-extrabold text-[#0D0D0D] transition-transform group-hover:translate-x-1">
                    Baca Panduan
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </article>
        )}

        {/* Other Articles Grid */}
        {otherPosts.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherPosts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col overflow-hidden rounded-[26px] border border-[#224F10]/12 bg-white shadow-[0_14px_34px_rgba(34,79,16,0.06)] transition-transform duration-300 hover:-translate-y-1"
              >
                <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
                  <div className="relative h-52 w-full overflow-hidden">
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

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-3 text-[11px] font-semibold text-[#0D0D0D]/55">
                        <span>{formatBlogDate(post.publishedAt)}</span>
                        <span>•</span>
                        <span>{post.readTimeMinutes} menit baca</span>
                      </div>

                      <h3 className="mt-2.5 text-lg font-extrabold leading-snug text-[#0D0D0D] transition-colors group-hover:text-[#224F10]">
                        {post.title}
                      </h3>

                      <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#0D0D0D]/70 sm:text-sm">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#224F10]/10 pt-4 text-xs font-extrabold text-[#224F10]">
                      <span>Baca Selengkapnya</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
