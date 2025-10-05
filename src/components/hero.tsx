import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/background.png"
          alt="Space"
          fill
          priority
          className="object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      <div className="mx-auto max-w-4xl px-4 pb-28 pt-36 text-center text-white">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
          Explore Space Biology Research
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-white/85">
          Browse by category, search by keyword, or ask AI
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="#"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-white/90"
          >
            Ask AI
          </Link>
          <button className="rounded-full border border-white/70 bg-transparent px-6 py-3 text-sm font-medium text-white hover:bg-white/10">
            Search by keyword, tag, or author…
          </button>
        </div>
      </div>
    </section>
  );
}
