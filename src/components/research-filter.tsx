"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES, Category } from "@/lib/papers";
import { useState, useEffect } from "react";

export default function ResearchFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [q, setQ] = useState(searchParams.get("q") ?? "");
  const currentCat = (searchParams.get("category") ?? "All") as Category;

  // تحديث شريط البحث في الـURL بدون reload
  useEffect(() => {
    setQ(searchParams.get("q") ?? "");
  }, [searchParams]);

  function setParam(key: string, value?: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value.length > 0) params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-4">
      {/* فلاتر الكاتيجوري */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = currentCat === cat;
          return (
            <button
              key={cat}
              onClick={() => setParam("category", cat === "All" ? undefined : cat)}
              className={`rounded-full px-4 py-2 text-sm ${
                active
                  ? "bg-black text-white"
                  : "bg-white text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* بحث بالكلمة المفتاحية */}
      <div className="flex items-center gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && setParam("q", q.trim() || undefined)}
          placeholder="Search title…"
          className="h-10 w-full max-w-md rounded-md border border-gray-300 px-3 text-sm outline-none focus:ring-2 focus:ring-black/30"
        />
        <button
          onClick={() => setParam("q", q.trim() || undefined)}
          className="h-10 rounded-md bg-black px-4 text-sm font-semibold text-white"
        >
          Search
        </button>
      </div>
    </div>
  );
}
