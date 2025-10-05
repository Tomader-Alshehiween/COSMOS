import Image from "next/image";

export default function Medina() {
  return (
    <section className="bg-[#f7f8fb]">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-16 md:grid-cols-2">
        <div className="flex flex-col justify-center">
          <h3 className="text-2xl font-semibold text-gray-800">Medina Connection</h3>
          <p className="mt-3 max-w-sm text-gray-600">
            See how space-biology research turns into local solutions for Medina’s smart, green future.
          </p>
          <button className="mt-6 w-fit rounded-full bg-black px-6 py-2.5 text-sm font-semibold text-white hover:bg-black/90">
            OPEN
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl bg-white p-4 shadow-sm">
            <div className="relative h-28 w-full overflow-hidden rounded-lg">
              <Image src="/Image.png" alt="" fill className="object-cover" />
            </div>
            <h4 className="mt-3 font-semibold text-gray-800">Water efficiency</h4>
            <p className="mt-1 text-sm text-gray-600">
              LED hydroponics can increase yield while reducing water use.
            </p>
          </div>

          <div className="rounded-xl bg-white p-4 shadow-sm">
            <div className="relative h-28 w-full overflow-hidden rounded-lg">
              <Image src="/Image (1).png" alt="" fill className="object-cover" />
            </div>
            <h4 className="mt-3 font-semibold text-gray-800">Heat resilience</h4>
            <p className="mt-1 text-sm text-gray-600">
              Controlled environments help crops tolerate summer extremes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
