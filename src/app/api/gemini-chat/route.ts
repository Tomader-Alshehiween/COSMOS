export const runtime = "nodejs";
import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";
import path from "path";
const pdfParse = require("pdf-parse");

let cachedPDFText = "";

async function loadPDFText() {
  if (cachedPDFText) return cachedPDFText;

  // 🟢 عدلي المسار حسب مكان ملفك
  const pdfPath = path.join(process.cwd(), "public", "بحث.pdf");
  const buffer = fs.readFileSync(pdfPath);
  const parsed = await pdfParse(buffer);
  cachedPDFText = parsed.text.slice(0, 20000);
  return cachedPDFText;
}

export async function POST(req: NextRequest) {
  try {
    const { title, messages } = await req.json();
    const pdfText = await loadPDFText();

    const apiKey = process.env.GEMINI_API_KEY!;
    const modelName = process.env.GEMINI_MODEL || "gemini-1.5-flash";
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: modelName });

    const systemPrompt = `Answer only from this PDF content:
----
${pdfText}
----`;

    const conversation = messages
      .filter((m: any) => m.role !== "system")
      .map((m: any) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
      .join("\n");

    const prompt = `${systemPrompt}\n\n${conversation}\nAssistant:`;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const reply = result.response.text();
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("Gemini chat error:", err);
    return NextResponse.json({ error: "Gemini request failed." }, { status: 500 });
  }
}