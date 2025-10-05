"use client";
import { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";

// استخدمي عامل pdf.js الرسمي (CDN)
pdfjs.GlobalWorkerOptions.workerSrc =
  `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default function PdfViewer({ src, height = "82vh" }: { src: string; height?: string }) {
  const [data, setData] = useState<Uint8Array | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [page, setPage] = useState<number>(1);
  const [scale, setScale] = useState<number>(1);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await fetch(src, { cache: "no-store" });
      if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
      const ab = await res.arrayBuffer();
      if (!cancelled) setData(new Uint8Array(ab));
    })().catch((e) => console.error(e));
    return () => { cancelled = true; };
  }, [src]);

  return (
    <div className="w-full rounded-lg border bg-white overflow-hidden">
      {/* شريط أدوات بسيط */}
      <div className="flex items-center gap-2 p-2 border-b">
        <button className="px-2 py-1 border rounded" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page<=1}>◀</button>
        <span className="text-sm">Page {page} / {numPages || "—"}</span>
        <button className="px-2 py-1 border rounded" onClick={() => setPage(p => Math.min(numPages, p + 1))} disabled={!numPages || page>=numPages}>▶</button>
        <div className="ml-auto flex items-center gap-2">
          <button className="px-2 py-1 border rounded" onClick={() => setScale(s => Math.max(0.5, s - 0.1))}>–</button>
          <span className="w-12 text-center text-sm">{Math.round(scale*100)}%</span>
          <button className="px-2 py-1 border rounded" onClick={() => setScale(s => Math.min(3, s + 0.1))}>+</button>
          <a className="px-3 py-1 border rounded" href={src} target="_blank" rel="noreferrer" download>Download</a>
        </div>
      </div>

      <div className="w-full" style={{ height, overflow: "auto" }}>
        {!data ? (
          <div className="p-6 text-center text-gray-600">Loading PDF…</div>
        ) : (
          <div className="flex justify-center py-4">
            <Document
              file={{ data }}
              onLoadSuccess={(info) => { setNumPages(info.numPages || 0); setPage(1); }}
            >
              <Page pageNumber={page} scale={scale} />
            </Document>
          </div>
        )}
      </div>
    </div>
  );
}