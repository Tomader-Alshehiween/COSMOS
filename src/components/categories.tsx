import Image from "next/image";
import Link from "next/link";

const items = [
  { icon: "/Rocket.png", title: "Everything in one view", subtitle: "All", category: "All" },
  { icon: "/Rocket (1).png", title: "Plants, water reuse, LEDs", subtitle: "Agriculture", category: "Agriculture" },
  { icon: "/Rocket (3).png", title: "Human biology in microgravity", subtitle: "Health", category: "Health" },
  { icon: "/021---UFO.png", title: "Climate, ecosystems, materials", subtitle: "Environment", category: "Environment" },
  { icon: "/Rocket (4).png", title: "Sensors, planning, sustainability", subtitle: "Smart Cities", category: "Smart Cities" },
  { icon: "/Rocket (5).png", title: "Ultra Rocket", subtitle: "clear filters", category: "clear filters" },
];

export default function Categories() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800">Browse by Category</h2>
          <p className="mt-2 text-gray-500">Filter research by topic, or jump right in.</p>
        </div>

        <div className="mt-10 grid gap-10 sm:grid-cols-2 md:grid-cols-3">
          {items.map((it) => (
            <Link
              key={it.title}
              href={`/research${it.category !== "All" ? `?category=${encodeURIComponent(it.category)}` : ""}`}
              className="flex flex-col items-center text-center transition hover:scale-105"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center">
                <Image src={it.icon} alt="" width={48} height={48} />
              </div>
              <div className="text-gray-800">{it.title}</div>
              <div className="text-sm text-gray-500">{it.subtitle}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
