import { CATEGORIES, fetchPapers, type Category } from "@/lib/papers";
import ResearchCard from "@/components/ResearchCard";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Footer from "@/components/footer";

export default async function ResearchPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;

  const all = await fetchPapers();
  const selected = (category as Category) ?? "All";
  const query = (q ?? "").toLowerCase();

  const filtered = all.filter((p) => {
    const okCat = selected === "All" || p.category === selected;
    const okQ =
      !query ||
      p.title.toLowerCase().includes(query) ||
      p.url.toLowerCase().includes(query);
    return okCat && okQ;
  });

  return (
    <>
      <Navbar />
      <Hero />

      {/* قسم العنوان والوصف */}
      <section className="w-full bg-gray-100 py-12 px-6">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2 text-left">
          Agriculture
        </h1>
        <p className="text-lg text-gray-700 text-left">
          Plants, hydroponics, LED spectra, and water reuse.
        </p>
      </section>

      <main className="pt-2 flex flex-wrap items-start gap-2 bg-white">
        {/* الفلاتر */}
        <div className="mt-6 ml-6 flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat: Category) => {
            const active = cat === selected;
            return (
              <a
                key={cat}
                href={`/research?category=${encodeURIComponent(cat)}`}
                className={`rounded-full px-3 py-1 text-sm border ${
                  active
                    ? "bg-black text-white"
                    : "bg-white text-black hover:bg-gray-200"
                }`}
              >
                {cat}
              </a>
            );
          })}
        </div>

        {/* النتائج */}
        <div className="m-6 gap-6">
          {filtered.map((p, i) => (
            <ResearchCard key={`${p.slug}-${i}`} paper={p} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-10 text-center text-gray-500">No papers found.</p>
        )}
      </main>

      <Footer />
    </>
  );
}
