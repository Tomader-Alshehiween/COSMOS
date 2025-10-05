"use client";
import { useEffect } from "react";

type ModeValue = "concept" | "quick" | "detailed" | "full" | "charts" | "podcast";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (mode: ModeValue) => void; // نرسل قيمة ثابتة
};

export default function ViewModeModal({ isOpen, onClose, onSelect }: Props) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handleEsc);
    // (اختياري) قفل سكرول الخلفية
    if (isOpen) document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose, isOpen]);

  if (!isOpen) return null;

  const options: { label: string; icon: string; value: ModeValue; disabled?: boolean }[] = [
    { label: "Concept Map",     icon: "🚀", value: "concept" },
    { label: "Quick Summary",   icon: "⚡", value: "quick" },
    { label: "Detailed Summary",icon: "📑", value: "detailed" },
    { label: "Full Research",   icon: "📘", value: "full" },
    { label: "Podcast Mode",    icon: "🎙️", value: "podcast", disabled: true },
  ];

  const handleBackdrop = () => onClose();
  const stop = (e: React.MouseEvent) => e.stopPropagation();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={handleBackdrop}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-lg rounded-xl bg-white p-6 shadow-lg"
        onClick={stop}
      >
        <button
          onClick={onClose}
          className="absolute right-3 top-3 text-gray-500 hover:text-gray-800"
          aria-label="Close"
        >
          ✕
        </button>

        <h2 className="mb-2 text-xl font-semibold text-center text-gray-800">
          Choose a viewing mode
        </h2>
        <p className="mb-6 text-center text-gray-600 text-sm">
          How would you like to explore this paper?
        </p>

        <div className="grid grid-cols-2 gap-4">
          {options.map((opt) =>
            opt.disabled ? (
              // بطاقة تنقلب عند الهوفر — Podcast Mode (Coming Soon)
              <div key={opt.value} className="group [perspective:1000px]">
                <button
                  type="button"
                  disabled
                  className="relative h-28 w-full rounded-xl border border-gray-200 bg-gray-50 text-center
                             transition-transform duration-500
                             [transform-style:preserve-3d]
                             group-hover:[transform:rotateY(180deg)]
                             cursor-not-allowed"
                  aria-label="Podcast mode coming soon"
                >
                  {/* الوجه الأمامي */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2
                                  [backface-visibility:hidden] rounded-xl">
                    <span className="text-2xl">{opt.icon}</span>
                    <span className="font-medium text-gray-800">{opt.label}</span>
                  </div>
                  {/* الوجه الخلفي */}
                  <div className="absolute inset-0 flex items-center justify-center rounded-xl
                                  bg-gray-900 text-white text-sm font-semibold tracking-wider
                                  [transform:rotateY(180deg)] [backface-visibility:hidden]">
                    COMING SOON
                  </div>
                </button>
              </div>
            ) : (
              <button
                key={opt.value}
                onClick={() => onSelect(opt.value)}
                className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-gray-50 p-6 text-center hover:bg-purple-50 hover:border-purple-400 transition"
              >
                <span className="mb-2 text-2xl">{opt.icon}</span>
                <span className="font-medium text-gray-800">{opt.label}</span>
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
