import { fetchPaperBySlug } from "@/lib/papers";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const p = await fetchPaperBySlug(params.slug).catch(() => null);
  return { title: p?.title ?? "Research" };
}

export default async function PaperDetailsPage({ params }: { params: { slug: string } }) {
  const paper = await fetchPaperBySlug(params.slug).catch(() => null);

  if (!paper) {
    // استخدم notFound() بدل JSX مخصص
    notFound();
  }

  const hasUrl = typeof paper.url === "string" && paper.url.trim().length > 0;

  return (
    <main className="pb-16">
      {/* Hero صغير */}
      <section className="relative h-48 w-full overflow-hidden">
        <Image
          src="/research-hero-default.jpg"
          alt="Research"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-4xl px-4">
            {paper.category && (
              <div className="rounded-full bg-white/20 px-3 py-1 text-xs text-white backdrop-blur">
                {paper.category}
              </div>
            )}
            <h1 className="mt-2 text-2xl font-extrabold text-white drop-shadow">
              {paper.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Abstract + Reference */}
      <div className="mx-auto mt-8 max-w-5xl px-4">
        {paper.abstract ? (
          <p className="whitespace-pre-line leading-relaxed text-gray-800">
            {paper.abstract}
          </p>
        ) : (
          <p className="italic text-gray-500">No abstract available for this paper.</p>
        )}

        <div className="mt-6 rounded-md border border-gray-200 bg-white p-4">
          <div className="text-sm text-gray-600">Reference</div>

          {hasUrl ? (
            <Link
              href={paper.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block break-all text-blue-600 underline underline-offset-2"
            >
              {paper.url}
            </Link>
          ) : (
            <p className="mt-1 text-sm text-gray-500">No reference URL provided.</p>
          )}
        </div>
      </div>
    </main>
  );
}
