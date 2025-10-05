"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { Paper, Category } from "@/lib/papers";
import Link from "next/link";

type Props = {
  papers: Paper[];
  category: Category;
  qInit?: string;
};

const PER_PAGE = 6;

const CATEGORY_META: Record<Category, { title: string; subtitle: string; hero: string }> = {
  All:          { title: "All Research",   subtitle: "Browse everything in one view.",                               hero: "/research-hero-default.jpg" },
  Health:       { title: "Health",         subtitle: "Human biology in microgravity.",                                hero: "/research-hero-health.jpg" },
  Agriculture:  { title: "Agriculture",    subtitle: "Plants, hydroponics, LED spectra, and water reuse.",           hero: "/research-hero-agriculture.jpg" },
  Environment:  { title: "Environment",    subtitle: "Climate, ecosystems, materials & radiation.",                  hero: "/research-hero-environment.jpg" },
  "Smart Cities":{ title: "Smart Cities",  subtitle: "Sensors, planning, and sustainability.",                       hero: "/research-hero-smart.jpg" },
  Other:        { title: "Other",          subtitle: "Additional topics from space-biology.",                        hero: "/research-hero-default.jpg" },
};

export default function ResearchView({ papers, category, qInit }: Props) {
  const meta = CATEGORY_META[category];
  const [sortBy, setSortBy] = useState<"relevance" | "newest" | "oldest">("relevance");
  const [page, setPage] = useState(1);
  const [q, setQ] = useState(qInit ?? "");

  // فرز بسيط (CSV ما فيه تواريخ؛ بنستعيض بترتيب أبجدي كبديل)
  const sorted = useMemo(() => {
    const base = papers.filter((p) => (q ? p.title.toLowerCase().includes(q.toLowerCase()) : true));
    if (sortBy === "relevance") return base;
    const byTitle = [...base].sort((a, b) => a.title.localeCompare(b.title));
    return sortBy === "newest" ? byTitle.reverse() : byTitle; // بديل شكلي
  }, [papers, sortBy, q]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PER_PAGE));
  const start = (page - 1) * PER_PAGE;
  const pageItems = sorted.slice(start, start + PER_PAGE);

  return (
    <div className="pb-16">
      {/* Ask AI + Search bar */}
      <div className="mx-auto max-w-6xl px-4">
        <div className="mt-6 flex flex-col items-center justify-between gap-3 md:mt-8 md:flex-row">
          <Link href="#" className="h-11 rounded-full bg-black px-6 text-sm font-semibold text-white hover:bg-black/90">
            Ask AI
          </Link>
          <div className="flex w-full max-w-xl items-center gap-2 rounded-full border border-black/30 px-4 py-1.5">
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setPage(1); }}
              placeholder="Search by keyword, tag, or author..."
              className="h-9 w-full rounded-full outline-none"
            />
          </div>
        </div>
      </div>

      {/* Category hero */}
      <section className="relative mt-6 h-60 w-full overflow-hidden md:h-72">
        <Image src={meta.hero} alt={meta.title} fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        <div className="absolute left-0 top-0 flex h-full w-full items-center">
          <div className="mx-auto w-full max-w-6xl px-4">
            <h1 className="text-4xl font-extrabold text-white drop-shadow md:text-5xl">{meta.title}</h1>
            <p className="mt-2 max-w-2xl text-white/90">{meta.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Sort buttons */}
      <div className="mx-auto mt-6 max-w-6xl px-4">
        <div className="flex flex-wrap items-center gap-2">
          {(["relevance", "newest", "oldest"] as const).map((key) => (
            <button
              key={key}
              className={`h-9 rounded-full border px-3 text-sm ${
                sortBy === key ? "border-black bg-black text-white" : "border-gray-300 bg-white text-gray-700"
              }`}
              onClick={() => { setSortBy(key); setPage(1); }}
            >
              {key[0].toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="mx-auto mt-6 max-w-6xl px-4">
        <div className="grid gap-3">
          {pageItems.map((p) => (
            <Link
              key={p.slug}
              href={`/research/${p.slug}`}
              className="block rounded-md border border-gray-200 px-4 py-3 hover:bg-gray-50"
            >
              <div className="text-base font-semibold text-gray-900">{p.title}</div>
              <div className="mt-0.5 text-sm text-gray-500">Open access on PMC • {p.category}</div>
            </Link>
          ))}
          {pageItems.length === 0 && (
            <p className="py-10 text-center text-sm text-gray-500">No results match your filters.</p>
          )}
        </div>
      </div>

      {/* Pagination */}
      <div className="mx-auto mt-8 max-w-6xl px-4">
        <div className="flex items-center justify-end gap-2">
          <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
            className="h-8 w-8 rounded-full text-center text-sm disabled:opacity-40" aria-label="Prev">‹</button>
          {Array.from({ length: totalPages }).slice(0, 5).map((_, idx) => {
            const n = idx + 1;
            return (
              <button key={n} onClick={() => setPage(n)}
                className={`h-8 w-8 rounded-full text-center text-sm ${page === n ? "bg-[#0b1230] text-white" : "text-gray-700 hover:bg-gray-100"}`}>
                {n}
              </button>
            );
          })}
          <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
            className="h-8 w-8 rounded-full text-center text-sm disabled:opacity-40" aria-label="Next">›</button>
        </div>
      </div>
    </div>
  );
}
