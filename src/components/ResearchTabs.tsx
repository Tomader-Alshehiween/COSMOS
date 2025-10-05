// components/ResearchTabs.tsx
"use client";

import Link from "next/link";
import { ReactNode, useEffect, useMemo, useState, Children } from "react";

type Tab = "Concept Map" | "Quick Summary" | "Detailed Summary" | "Full Research" | "Data Charts";

type QSSection = { heading: string; body: ReactNode };
type QSKeyResultRow = { cellType: string; changeInCA: string; changeInFA: string; keyGenes: string };
type QuickSummaryData = {
  bannerTitle?: string;
  bannerSubtitle?: string;
  sections?: QSSection[];
  keyResults?: QSKeyResultRow[];
};

type DSSection =
  | { kind?: "section"; heading: string; body: ReactNode }
  | { kind: "subcard"; title: string; body: ReactNode }
  | { kind: "table"; title?: string; headers: string[]; rows: (string | number)[][] };

type DetailedSummaryData = {
  bannerTitle?: string;
  bannerSubtitle?: string;
  sections: DSSection[];
};

type FullTextProp =
  | string
  | {
      href: string;
      label?: string;
    };

type Props = {
  conceptMap?: ReactNode;
  conceptMapImg?: string;

  quickSummary: string;
  quickSummaryData?: QuickSummaryData;

  detailedSummary: string;
  detailedSummaryData?: DetailedSummaryData;

  fullText: FullTextProp;
  charts?: ReactNode;
  initialTab?: Tab;
};

function normalizeUrl(url: string) {
  if (/^https?:\/\//i.test(url)) return url;
  return `https://${url}`;
}

function SimpleTable({ headers, rows }: { headers: string[]; rows: (string | number)[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-[#0a0b62] text-white">
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="px-3 py-2 text-left font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
              {r.map((c, j) => (
                <td key={j} className="px-3 py-2 border-b text-gray-800">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ResearchTabs({
  conceptMap,
  conceptMapImg,
  quickSummary,
  quickSummaryData,
  detailedSummary,
  detailedSummaryData,
  fullText,
  charts,
  initialTab = "Concept Map",
}: Props) {
  const tabs: Tab[] = ["Concept Map", "Quick Summary", "Detailed Summary", "Full Research", "Data Charts"];
  const [active, setActive] = useState<Tab>(initialTab);
  useEffect(() => setActive(initialTab), [initialTab]);

  const { href, label } =
    typeof fullText === "string"
      ? { href: normalizeUrl(fullText), label: "Open Full Text (PMC)" }
      : { href: normalizeUrl(fullText.href), label: fullText.label ?? "Open Full Text (PMC)" };

  const qs = useMemo<QuickSummaryData>(() => {
    if (quickSummaryData) return quickSummaryData;
    return {
      bannerTitle: "Summary of Research Article",
      sections: [{ heading: "Background", body: <p className="text-gray-800">{quickSummary}</p> }],
    };
  }, [quickSummaryData, quickSummary]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              active === t ? "bg-black text-white" : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="rounded-lg bg-white p-0 shadow-sm border border-gray-200">
        {active === "Concept Map" && (
          <>
            {conceptMap ? (
              conceptMap
            ) : conceptMapImg ? (
              <img src={conceptMapImg} alt="Concept map" className="w-full h-auto rounded-md" />
            ) : (
              <p className="p-4 text-sm text-gray-800">No concept map provided.</p>
            )}
          </>
        )}

        {/* QUICK SUMMARY — موف أغمق */}
        {active === "Quick Summary" && (
          <div className="w-full">
            <div className="bg-[#0a0b62] text-white rounded-t-lg px-4 py-3 flex items-center justify-between">
              <h2 className="text-sm md:text-base font-semibold">{qs.bannerTitle || "Summary of Research Article"}</h2>
              <span className="inline-flex items-center justify-center rounded-full bg-white/15 w-7 h-7">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-white">
                  <path d="M6 9l6 6 6-6" strokeWidth="2" />
                </svg>
              </span>
            </div>

            <div className="px-4 py-4">
              {qs.bannerSubtitle && <p className="text-xs md:text-sm text-gray-800 mb-4">{qs.bannerSubtitle}</p>}

              <div className="space-y-6">
                {(qs.sections ?? []).map((sec, i) => (
                  <div key={i} className="rounded-md border border-gray-200 overflow-hidden">
                    <div className="bg-[#0a0b62]/5 px-3 py-2 border-b border-gray-200">
                      <h3 className="text-sm font-semibold text-[#0a0b62]">{sec.heading}</h3>
                    </div>
                    <div className="p-3 text-sm leading-relaxed text-gray-800">{sec.body}</div>
                  </div>
                ))}

                {qs.keyResults && qs.keyResults.length > 0 && (
                  <div className="rounded-md border border-gray-200 overflow-hidden">
                    <div className="bg-[#0a0b62]/5 px-3 py-2 border-b border-gray-200">
                      <h3 className="text-sm font-semibold text-[#0a0b62]">Key Results</h3>
                    </div>
                    <div className="p-3">
                      <SimpleTable
                        headers={["Cell Type", "Change in CA", "Change in FA", "Key Genes"]}
                        rows={qs.keyResults.map((r) => [r.cellType, r.changeInCA, r.changeInFA, r.keyGenes])}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="h-2 bg-transparent rounded-b-lg" />
          </div>
        )}

        {/* DETAILED SUMMARY — موف أغمق */}
        {active === "Detailed Summary" && (
          <>
            {detailedSummaryData ? (
              <div className="w-full">
                <div className="bg-[#0a0b62] text-white rounded-t-lg px-4 py-4">
                  <h2 className="text-base md:text-lg font-semibold">{detailedSummaryData.bannerTitle || "Article"}</h2>
                  {detailedSummaryData.bannerSubtitle && (
                    <p className="mt-1 text-xs md:text-sm opacity-90">{detailedSummaryData.bannerSubtitle}</p>
                  )}
                </div>

                <div className="px-4 py-4 space-y-6">
                  {detailedSummaryData.sections.map((sec, idx) => {
                    if (sec.kind === "table") {
                      return (
                        <div key={idx} className="rounded-md border border-gray-200 overflow-hidden">
                          <div className="bg-[#0a0b62]/5 px-3 py-2 border-b border-gray-200">
                            <h3 className="text-sm font-semibold text-[#0a0b62]">{sec.title ?? "Table"}</h3>
                          </div>
                          <div className="p-3">
                            <SimpleTable headers={sec.headers} rows={sec.rows} />
                          </div>
                        </div>
                      );
                    }
                    if (sec.kind === "subcard") {
                      return (
                        <div key={idx} className="rounded-md border border-gray-200 overflow-hidden">
                          <div className="bg-gray-50 px-3 py-2 border-b border-gray-200">
                            <h4 className="text-sm font-semibold text-gray-900">{sec.title}</h4>
                          </div>
                          <div className="p-3 text-sm leading-relaxed text-gray-800">{sec.body}</div>
                        </div>
                      );
                    }
                    return (
                      <div key={idx} className="rounded-md border border-gray-200 overflow-hidden">
                        <div className="bg-[#0a0b62]/5 px-3 py-2 border-b border-gray-200">
                          <h3 className="text-sm font-semibold text-[#0a0b62]">{sec.heading}</h3>
                        </div>
                        <div className="p-3 text-sm leading-relaxed text-gray-800">{sec.body}</div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-[#0a0b62] text-white text-xs px-4 py-2 rounded-b-lg">
                  Presented by Q-Summary | Auto-styled
                </div>
              </div>
            ) : (
              <pre className="whitespace-pre-wrap p-4 text-sm leading-relaxed text-gray-800">{detailedSummary}</pre>
            )}
          </>
        )}

        {/* FULL RESEARCH */}
        {active === "Full Research" && (
          <div className="p-4 space-y-3">
            <Link
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-l-full rounded-r-full border border-gray-300 px-4 py-2 text-sm font-medium text-purple-700 hover:bg-purple-50"
            >
              <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
              {label}
            </Link>
            <p className="text-xs text-gray-500 break-all">{href}</p>
          </div>
        )}

        {/* DATA CHARTS */}
        {active === "Data Charts" && (charts ?? <p className="p-4 text-sm text-gray-800">No charts available.</p>)}
      </div>
    </section>
  );
}
