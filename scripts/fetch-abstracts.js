// scripts/fetch-abstracts.js
import fs from "fs";
import path from "path";
import fetch from "node-fetch";
import { XMLParser } from "fast-xml-parser";

const INPUT = path.join(process.cwd(), "public", "data", "csvjson.json");
const OUTPUT = path.join(process.cwd(), "public", "data", "papers-with-abstract.json");

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "",
  trimValues: true,
});

function extractPMCID(link) {
  const m = link?.match(/PMC(\d+)/i);
  return m ? `PMC${m[1]}` : null;
}

function textify(v) {
  if (v == null) return "";
  if (Array.isArray(v)) return v.map(textify).join("\n\n");
  if (typeof v === "object") return textify(v.p ?? v["#text"] ?? Object.values(v));
  return String(v);
}

// يجمع الـ abstract من هياكل PMC المختلفة
function extractAbstractFromPMCXml(xmlStr) {
  const obj = parser.parse(xmlStr);

  // شائع: front > article-meta > abstract
  const front = obj?.article?.front;
  const meta = front?.["article-meta"];
  const abs = meta?.abstract;

  if (abs) {
    // ممكن يكون <abstract><p>...</p></abstract> أو array من الأقسام
    if (Array.isArray(abs)) {
      return abs.map((sec) => textify(sec)).filter(Boolean).join("\n\n").trim() || null;
    }
    return textify(abs).trim() || null;
  }

  // نماذج أخرى: بعض الـ PMC يرجع AbstractText (أقل شيوعًا في PMC)
  const txts = [];
  const walk = (node) => {
    if (!node || typeof node !== "object") return;
    for (const [k, v] of Object.entries(node)) {
      if (/AbstractText/i.test(k)) txts.push(textify(v));
      if (v && typeof v === "object") walk(v);
    }
  };
  walk(obj);
  if (txts.length) return txts.join("\n\n").trim();

  return null;
}

async function fetchPMCAbstract(pmcid) {
  const efetch = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pmc&id=${pmcid}&retmode=xml`;
  const res = await fetch(efetch);
  if (!res.ok) return null;
  const xml = await res.text();
  return extractAbstractFromPMCXml(xml);
}

// fallback بسيط لو XML ما عطانا نتيجة: نشفط من HTML
async function scrapeHtmlAbstract(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const html = await res.text();

    // أبسط التقاط للـ abstract من HTML
    const divAbstr = html.match(/<div[^>]+class=["'][^"']*abstr[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
    if (divAbstr?.[1]) {
      // اشيل التاجز
      const txt = divAbstr[1]
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      return txt || null;
    }
    const secAbs = html.match(/<section[^>]+id=["']abstract["'][^>]*>([\s\S]*?)<\/section>/i);
    if (secAbs?.[1]) {
      const txt = secAbs[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      return txt || null;
    }
    return null;
  } catch {
    return null;
  }
}

async function main() {
  const raw = fs.readFileSync(INPUT, "utf-8");
  const data = JSON.parse(raw);

  const out = [];
  for (const row of data) {
    const title = row.Title?.trim() ?? "";
    const link = row.Link?.trim() ?? "";
    console.log("Fetching abstract for:", title);

    let abstract = null;
    const pmcid = extractPMCID(link);

    if (pmcid) {
      abstract = await fetchPMCAbstract(pmcid);
    }
    if (!abstract) {
      abstract = await scrapeHtmlAbstract(link);
    }

    out.push({
      Title: title,
      Link: link,
      Abstract: abstract || "No abstract found",
    });

    // إراحة بسيطة للسيرفر
    await new Promise((r) => setTimeout(r, 300));
  }

  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  fs.writeFileSync(OUTPUT, JSON.stringify(out, null, 2), "utf-8");
  console.log("✅ Done! Updated file saved to:", OUTPUT);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
