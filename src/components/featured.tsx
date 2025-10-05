import Image from "next/image";

const cards = [
  { img: "/bg.png", title: "Paper title goes here", desc: "Short abstract preview. Keep to 2–3 lines." },
  { img: "/bg (3).png", title: "Paper title goes here", desc: "Short abstract preview. Keep to 2–3 lines." },
  { img: "/bg (2).png", title: "Paper title goes here", desc: "Short abstract preview. Keep to 2–3 lines." },
  { img: "/bg (1).png", title: "Paper title goes here", desc: "Short abstract preview. Keep to 2–3 lines." },
];

export default function Featured() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800">Featured Research</h2>
          <p className="mt-2 text-gray-500">Hand-picked space biology papers to explore now.</p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {cards.map((c, i) => (
            <article key={i} className="flex items-start gap-4">
              <div className="relative h-24 w-24 overflow-hidden rounded-xl">
                <Image src={c.img} alt="" fill className="object-cover" />
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-800">{c.title}</h4>
                <p className="mt-1 text-sm text-gray-500">{c.desc}</p>
              </div>
              <button className="rounded-full border border-gray-300 px-4 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50">
                Open
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
