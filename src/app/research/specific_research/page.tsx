// app/research/specific_research/page.tsx
import Link from "next/link";
import ResearchTabs from "@/components/ResearchTabs";
import ConceptMap from "@/components/concept-map";
import Navbar from "@/components/navbar";
import data from "@/data/tno1.json";
import DataCharts from "@/components/DataCharts";
import AskAI from "@/components/AskAI";

type PageProps = {
  searchParams?: { title?: string; mode?: string };
};

function mapModeToTab(mode?: string) {
  const m = (mode || "").toLowerCase();
  if (["concept", "map", "concept-map"].includes(m)) return "Concept Map" as const;
  if (["quick", "quick-summary", "qs"].includes(m)) return "Quick Summary" as const;
  if (["detailed", "detailed-summary", "ds"].includes(m)) return "Detailed Summary" as const;
  if (["full", "full-research", "fr"].includes(m)) return "Full Research" as const;
  if (["charts", "data", "data-charts"].includes(m)) return "Data Charts" as const;
  return "Concept Map" as const;
}

export default function SpecificResearchPage({ searchParams }: PageProps) {
  const title = searchParams?.title ?? "";
  const mode = searchParams?.mode ?? "";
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
        {/* رأس الصفحة */}
        <section className="relative w-full overflow-hidden">
          <div className="absolute inset-0 bg-[url('/background.png')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-black/50" />

          <div className="relative z-10 mx-auto max-w-6xl h-56 md:h-72 flex items-center px-4">
            {/* جعل العناصر تلتف إذا العنوان طويل */}
            <div className="flex w-full flex-wrap items-center justify-between gap-4">
              {/* عنوان البحث */}
              <h1 className="text-white text-2xl md:text-3xl font-semibold leading-snug break-words flex-1 min-w-[200px]">
                {title || "Research Title Goes Here"}
              </h1>

              {/* زر Ask AI الأبيض */}
              <AskAI
                initialTitle={title || "Research"}
                initialSystemPrompt={`You are a concise and precise research assistant. Answer based on the context of the title"${title || "Research"}" with clear points and brief examples where needed.`}
              />
            </div>
          </div>
        </section>


        <ResearchTabs
          initialTab={initialTab}

          /* ---------- QUICK SUMMARY (English) ---------- */
          quickSummary={`• TNO1 localizes to the TGN and interacts with the SYP41 SNARE complex.
• tno1 mutants show hypersensitivity to salt/osmotic stress (NaCl, KCl, LiCl, mannitol).
• SYP61 is partially mislocalized; some vacuolar cargo (AALP, RD21) is secreted.
• BFA compartment formation is delayed in cotyledons of tno1.`}
          quickSummaryData={{
            bannerTitle: "Quick Summary — TNO1 & TGN/SNARE",
            bannerSubtitle:
              "Authors: Sang-Jin Kim & Diane C. Bassham | Plant Physiology (2011) | Open Access",
            sections: [
              {
                heading: "Background",
                body: (
                  <p className="text-gray-800">
                    TNO1 is a membrane protein at the trans-Golgi network (TGN) that associates with the
                    SYP41 SNARE complex and supports vacuolar protein trafficking and salt tolerance.
                  </p>
                ),
              },
              {
                heading: "Methods",
                body: (
                  <ul className="list-disc pl-5 space-y-1 text-gray-800">
                    <li>Co-immunoprecipitation + MS to identify partners (SYP41…)</li>
                    <li>Confocal immunofluorescence for subcellular localization (TGN/Golgi/PVC markers)</li>
                    <li>tno1 knockout confirmation and salt/osmotic stress plate assays</li>
                    <li>ICF (apoplastic wash) to detect secretion of vacuolar cargo (AALP, RD21, invertase)</li>
                    <li>BFA treatment to probe TGN fusion/compartment dynamics</li>
                  </ul>
                ),
              },
              {
                heading: "Key Findings",
                body: (
                  <ul className="list-disc pl-5 space-y-1 text-gray-800">
                    <li>TNO1 resides at the TGN and interacts with SYP41.</li>
                    <li>tno1 seedlings are hypersensitive to NaCl/KCl/LiCl and mannitol.</li>
                    <li>SYP61 shows reduced colocalization with VHAa1-GFP (partial mislocalization).</li>
                    <li>Partial secretion of AALP and RD21 (vacuolar cargo); invertase unaffected.</li>
                    <li>Delayed BFA body formation in cotyledons; TNO1 itself does not enter BFA bodies.</li>
                  </ul>
                ),
              },
              {
                heading: "Conclusion",
                body: (
                  <p className="text-gray-800">
                    TNO1 likely stabilizes/assists TGN fusion machinery, maintaining organelle identity and
                    efficient vacuolar trafficking, thereby contributing to salt tolerance.
                  </p>
                ),
              },
            ],
            keyResults: [
              {
                cellType: "TGN / SNARE complex",
                changeInCA: "TNO1 ↔ SYP41 complex; TGN localization",
                changeInFA: "SYP61 partially mislocalized (↓ colocalization)",
                keyGenes: "SYP41, SYP61, VTI12, AtVPS45",
              },
              {
                cellType: "Vacuolar trafficking",
                changeInCA: "AALP & RD21 secreted to apoplast",
                changeInFA: "Invertase not secreted",
                keyGenes: "AALP, RD21, VSR1",
              },
              {
                cellType: "Stress phenotype",
                changeInCA: "Sensitive to NaCl / KCl / LiCl",
                changeInFA: "Sensitive to mannitol (osmotic)",
                keyGenes: "—",
              },
              {
                cellType: "BFA / fusion",
                changeInCA: "Roots form BFA bodies (~1h)",
                changeInFA: "Cotyledons delayed (~5h)",
                keyGenes: "—",
              },
            ],
          }}

          /* ---------- DETAILED SUMMARY (English) ---------- */
          detailedSummary={"TNO1 detailed summary (fallback)."}
          detailedSummaryData={{
            bannerTitle: "Detailed Summary — TNO1, TGN & Salt Tolerance",
            bannerSubtitle:
              "Plant Physiology (Vol. 156, 2011): TNO1 in vacuolar trafficking and stress response",
            sections: [
              {
                heading: "Abstract",
                body: (
                  <p className="text-gray-800">
                    The study identifies TNO1 as an SYP41-associated protein at the TGN. tno1 mutants show
                    salt/osmotic hypersensitivity, SYP61 mislocalization, partial secretion of vacuolar cargo,
                    and delayed BFA compartment formation, supporting a role in vesicle fusion and TGN integrity.
                  </p>
                ),
              },
              {
                heading: "Introduction",
                body: (
                  <p className="text-gray-800">
                    Vacuolar protein sorting proceeds via ER→Golgi→TGN→PVC→vacuole. Tethering/stability
                    factors at the TGN are less defined; TNO1 emerges as a key candidate contributing to
                    SNARE-mediated trafficking and stress adaptation.
                  </p>
                ),
              },
              {
                heading: "Methods (high-level)",
                body: (
                  <ul className="list-disc pl-5 space-y-1 text-gray-800">
                    <li>Co-IP + LC-MS/MS (TNO1 partners with SYP41)</li>
                    <li>Anti-TNO1 immunolabeling and confocal imaging (TGN vs Golgi/PVC)</li>
                    <li>tno1 knockout &amp; complementation lines</li>
                    <li>Stress plates: 130 mM NaCl, 140 mM KCl, 17 mM LiCl, 300 mM mannitol</li>
                    <li>ICF westerns: AALP / RD21 / invertase</li>
                    <li>BFA (50 µg/mL) to assess TGN dynamics</li>
                  </ul>
                ),
              },

              { kind: "subcard", title: "1) Identification & Localization", body: <p className="text-gray-800">TNO1 co-purifies with SYP41 and appears as puncta overlapping VHAa1-GFP (TGN), distinct from Golgi/PVC markers.</p> },
              { kind: "subcard", title: "2) Stress Phenotype (tno1)", body: <p className="text-gray-800">Shorter roots and earlier chlorosis on salt/osmotic media compared to wild type.</p> },
              { kind: "subcard", title: "3) SYP61 Mislocalization", body: <p className="text-gray-800">Reduced SYP61↔VHAa1 colocalization (~70% WT → ~47% tno1); SYP41 unaffected.</p> },
              { kind: "subcard", title: "4) Vacuolar Cargo Secretion", body: <p className="text-gray-800">AALP and RD21 detected in apoplastic washes (ICF) in tno1; invertase unchanged.</p> },
              { kind: "subcard", title: "5) BFA Compartment Dynamics", body: <p className="text-gray-800">Normal BFA bodies in roots (~1 h) but delayed in cotyledons (~5 h). TNO1 does not enter BFA bodies.</p> },

              {
                kind: "table",
                title: "Stress challenge vs phenotype",
                headers: ["Condition", "Observation (tno1 vs WT)", "Readout"],
                rows: [
                  ["NaCl 130 mM", "Root growth ↓; earlier chlorosis", "Plate assay (7–10 d)"],
                  ["KCl 140 mM", "Root growth ↓", "Plate assay"],
                  ["LiCl 17 mM", "Root growth ↓", "Plate assay"],
                  ["Mannitol 300 mM", "Root growth ↓ (osmotic)", "Plate assay"],
                ],
              },
              {
                kind: "table",
                title: "SYP61 colocalization with VHAa1-GFP",
                headers: ["Genotype", "SYP61↔VHAa1 colocalization"],
                rows: [["WT", "≈70%"], ["tno1", "≈47%"]],
              },

              {
                heading: "Discussion",
                body: (
                  <p className="text-gray-800">
                    Data support TNO1 as a TGN tether/stability factor facilitating SNARE complex function.
                    Disruption compromises trafficking fidelity and stress resilience.
                  </p>
                ),
              },
              {
                heading: "Conclusion",
                body: (
                  <p className="text-gray-800">
                    TNO1 is integral to TGN-mediated trafficking and contributes to salt tolerance in
                    Arabidopsis by maintaining vesicle fusion efficiency and organelle identity.
                  </p>
                ),
              },
            ],
          }}

          conceptMap={
            <ConceptMap
              data={data}
              title="Concept Map: TNO1 Protein Function"
              subtitle=""
            />
          }
          fullText={"https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3177255/"}
          charts={<DataCharts />}
        />

      </main>
    </>
  );
}
