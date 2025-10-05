"use client";

import Link from "next/link";
import ResearchTabs from "@/components/ResearchTabs";
import ConceptMap from "@/components/concept-map";
import Navbar from "@/components/navbar";
import data from "@/data/tno1.json";
import DataCharts from "@/components/DataCharts";
import AskAI from "@/components/AskAI";

function mapModeToTab(mode?: string) {
  const m = (mode || "").toLowerCase();
  if (["concept", "map", "concept-map"].includes(m)) return "Concept Map" as const;
  if (["quick", "quick-summary", "qs"].includes(m)) return "Quick Summary" as const;
  if (["detailed", "detailed-summary", "ds"].includes(m)) return "Detailed Summary" as const;
  if (["full", "full-research", "fr"].includes(m)) return "Full Research" as const;
  if (["charts", "data", "data-charts"].includes(m)) return "Data Charts" as const;
  return "Concept Map" as const;
}

export default function SpecificResearchPageClient({
  title,
  mode,
}: {
  title: string;
  mode: string;
}) {
  const initialTab = mapModeToTab(mode);

  const quickSummary = `• TNO1 interacts with SYP41 at the TGN
• Regulates protein trafficking to the vacuole
• Contributes to salt-stress response in Arabidopsis`;

  const detailedSummary = `Introduction:
- TNO1 is a membrane-bound protein localized at the trans-Golgi network (TGN) in Arabidopsis.

Methods:
- Protein–protein interaction assays, fluorescence microscopy, and trafficking readouts.

Results:
- TNO1 interacts with SYP41 and impacts membrane fusion factors.
- Deficiency perturbs vacuolar protein transport and secretion.
- Colocalization with VHAa1; formation of BFA compartments is affected.

Conclusion:
- TNO1 coordinates Rab/SNARE-mediated transport at the TGN and supports plant stress tolerance.`;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 text-gray-800">
        <section className="relative w-full overflow-hidden">
          <div className="absolute inset-0 bg-[url('/background.png')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-black/50" />

          <div className="relative z-10 mx-auto max-w-6xl h-56 md:h-72 flex items-center px-4">
            <div className="flex w-full flex-wrap items-center justify-between gap-4">
              <h1 className="text-white text-2xl md:text-3xl font-semibold leading-snug break-words flex-1 min-w-[200px]">
                {title || "Research Title Goes Here"}
              </h1>

              <AskAI
                initialTitle={title || "Research"}
                initialSystemPrompt={`You are a helpful research assistant. Base your answers only on the provided PDF content for "${title || "Research"}". Keep answers short and clear.`}
              />
            </div>
          </div>
        </section>

        <ResearchTabs
          initialTab={initialTab}
          quickSummary={quickSummary}
          quickSummaryData={{
            bannerTitle: title || "Research Title Goes Here",
            bannerSubtitle:
              "Authors: Chongjie Luo et al. | Journal: Cellular and Molecular Life Sciences | PMID: 11724066",
            sections: [
              {
                heading: "Background",
                body: (
                  <p className="text-gray-800">
                    This study explores vascular remodeling under simulated weightlessness using scRNA-seq on 20,000 cells from carotid (CA) and femoral arteries (FA).
                  </p>
                ),
              },
              {
                heading: "Methods",
                body: (
                  <ul className="list-disc pl-5 space-y-1 text-gray-800">
                    <li>Enzymatic cell dissociation and scRNA-seq (10x Genomics).</li>
                    <li>Analyses: clustering, DEGs, GO/KEGG, cell–cell communication (CellChat), TFs (SCENIC), trajectory (Monocle).</li>
                    <li>Validation: H&E staining, immunofluorescence.</li>
                  </ul>
                ),
              },
              {
                heading: "Key Results",
                body: (
                  <p className="text-gray-800">
                    Identified major cell types and differential vascular responses between CA and FA under unloading.
                  </p>
                ),
              },
              {
                heading: "Conclusion",
                body: (
                  <p className="text-gray-800">
                    Findings support future spaceflight research; results indicate ECM remodeling, inflammation, and EndoMT signals.
                  </p>
                ),
              },
            ],
            keyResults: [
              { cellType: "ECs", changeInCA: "Increased proportion, EndoMT", changeInFA: "Increased inflammation", keyGenes: "Notch3*, Ecm1*, Vcam1*" },
              { cellType: "SMCs", changeInCA: "Reduced proportion, hypertrophy", changeInFA: "Reduced proliferation", keyGenes: "Acta2*, Mki67*" },
              { cellType: "Fibroblasts", changeInCA: "High gene variability", changeInFA: "High gene variability", keyGenes: "Sparc1*, Tagln*, Pdgjf*" },
              { cellType: "Macrophages", changeInCA: "Increased inflammation", changeInFA: "Increased immune cells", keyGenes: "Ccl7" },
            ],
          }}
          conceptMap={
            <ConceptMap
              data={data}
              title="Concept Map: TNO1 Protein Function"
              subtitle="Loaded locally via import"
            />
          }
          detailedSummary={detailedSummary}
          fullText={"https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3177255/"}
          charts={<DataCharts />}
        />
      </main>
    </>
  );
}