"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ViewModeModal from "@/components/ViewModeModal";
import type { Paper } from "@/lib/papers";

export default function ResearchCard({ paper }: { paper: Paper }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  const handleSelect = (mode: string) => {
    router.push(`/research/specific_research?title=${paper.slug}&mode=${encodeURIComponent(mode)}`);
    setOpen(false);
  };

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="cursor-pointer rounded-lg border border-gray-200 bg-white p-4 transition hover:bg-gray-50 mb-4"
      >
        <div className="mb-2 inline-block rounded-full bg-gray-100 text-black px-2 py-0.5 text-xs">
          {paper.category}
        </div>
        <h3 className="font-semibold leading-snug text-black">{paper.title}</h3>
      </div>

      <ViewModeModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSelect={handleSelect}
      />
    </>
  );
}
