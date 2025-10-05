"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type ChatRole = "user" | "assistant" | "system";
type ChatMessage = {
  role: ChatRole;
  content: string;
};

export default function AskAI({
  initialTitle,
  initialSystemPrompt,
}: {
  initialTitle: string;
  initialSystemPrompt?: string;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    const cleaned = initialSystemPrompt?.trim();
    const sys: ChatMessage[] = cleaned ? [{ role: "system", content: cleaned }] : [];
    return sys;
  });

  const backdropRef = useRef<HTMLDivElement>(null);

  // Close panel when clicking outside
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (!open) return;
      if (backdropRef.current && e.target === backdropRef.current) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);

  async function sendMessage() {
    if (!canSend) return;

    const userMsg: ChatMessage = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/gemini-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: initialTitle,
          messages: messages.concat(userMsg),
        }),
      });

      const data: { reply?: string; error?: string } = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || `HTTP ${res.status}`);
      }

      const botMsg: ChatMessage = { role: "assistant", content: data.reply || "…" };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      const botMsg: ChatMessage = {
        role: "assistant",
        content:
          "⚠️ Failed to connect to Gemini. Please make sure the GOOGLE_API_KEY and model name are correctly configured on the server, then try again.",
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setLoading(false);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <>
      {/* Button to open side panel */}
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center gap-2 px-8 py-2 text-base font-medium
                   bg-white text-black border border-white
                   rounded-l-full rounded-r-full
                   hover:opacity-80 transition duration-200"
        style={{ minWidth: "150px" }}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <svg
          aria-hidden="true"
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 20v-6" />
          <path d="M8 14h8" />
          <path d="M4 8h16" />
          <path d="M12 4v4" />
        </svg>
        Ask AI
      </button>

      {/* Backdrop */}
      {open && (
        <div
          ref={backdropRef}
          className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-[1px]"
          aria-hidden="true"
        />
      )}

      {/* Side Panel */}
      <aside
        role="dialog"
        aria-label="Gemini Chat Panel"
        className={`fixed right-0 top-0 z-[61] h-screen w-full max-w-[480px]
                    bg-white shadow-2xl transition-transform duration-300
                    border-l border-gray-200 flex flex-col
                    ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold truncate">
              Ask AI — {initialTitle || "Research"}
            </h2>
            <p className="text-sm text-gray-500 truncate">Powered by Gemini</p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="rounded-full p-2 hover:bg-gray-100"
            aria-label="Close"
            title="Close"
          >
            ✕
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
          {messages.length === 0 ? (
            <div className="text-sm text-gray-500">
              Type your question about this research… the AI will answer based on Gemini.
            </div>
          ) : (
            messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-2xl px-3 py-2 text-sm whitespace-pre-wrap ${
                  m.role === "user"
                    ? "bg-indigo-50 text-gray-900 self-end"
                    : m.role === "assistant"
                    ? "bg-gray-50 text-gray-800"
                    : "bg-white text-gray-500 border"
                }`}
              >
                {m.content}
              </div>
            ))
          )}

          {loading && <div className="text-sm text-gray-500 animate-pulse">…Generating</div>}
        </div>

        {/* Input */}
        <div className="border-t border-gray-200 p-3">
          <div className="rounded-2xl border border-gray-300 focus-within:ring-2 focus-within:ring-indigo-500">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Type your question and press Enter (Shift+Enter for a new line)"
              className="w-full resize-none p-3 outline-none rounded-2xl min-h-[52px] max-h-[160px]"
            />
          </div>
          <div className="mt-2 flex items-center justify-end gap-2">
            <button
              onClick={() => setOpen(false)}
              className="px-3 py-1.5 text-sm rounded-full border hover:bg-gray-50"
            >
              Close
            </button>
            <button
              onClick={sendMessage}
              disabled={!canSend}
              className={`px-4 py-1.5 text-sm rounded-full text-white ${
                canSend ? "bg-indigo-600 hover:bg-indigo-700" : "bg-gray-300 cursor-not-allowed"
              }`}
            >
              Send
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}