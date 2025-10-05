export default function Impact() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-16 md:grid-cols-2">
        <div className="relative rounded-3xl bg-[#0e1621] p-10 text-white">
          <svg className="absolute right-[-60px] top-[-60px] h-64 w-64 opacity-20" viewBox="0 0 200 200">
            <path fill="#ffffff" d="M41.6,-58C54.1,-52.1,64.3,-40.8,70.6,-27.3C76.9,-13.8,79.2,2,75.1,16.2C71,30.3,60.4,42.9,47.7,54.5C35,66.1,20.2,76.7,3.6,80.8C-13.1,84.9,-26.2,82.5,-39.7,75.9C-53.2,69.2,-67.2,58.3,-73.8,44.1C-80.4,29.9,-79.6,12.5,-77.9,-5.1C-76.2,-22.8,-73.7,-40.7,-64.4,-53.2C-55.2,-65.8,-39.1,-72.9,-24,-73.8C-8.9,-74.8,5.2,-69.5,18.5,-64.3C31.9,-59,45.3,-53.9,41.6,-58Z" transform="translate(100 100)" />
          </svg>
          <blockquote className="relative z-10 max-w-md text-3xl font-semibold leading-tight">
            “Turn space research into real-world impact”
          </blockquote>
          <p className="relative z-10 mt-4 max-w-md text-white/80">
            Make complex NASA biology papers simple, visual, and actionable for everyone.
          </p>
        </div>

        <div className="rounded-3xl bg-[#f1f3f6] p-10">
          <h3 className="text-2xl font-semibold text-gray-800">Why it matters</h3>
          <p className="mt-3 max-w-md text-gray-600">
            Make space-biology research simple and useful. Explore concept maps, summaries, and full text in Arabic and English. Access over 600 indexed papers.
          </p>
        </div>
      </div>
    </section>
  );
}
