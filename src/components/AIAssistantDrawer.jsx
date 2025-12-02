import { X, Sparkles, MessageCircleMore } from "lucide-react";
import { useState } from "react";

const quickPrompts = [
  "Summarize client communication for today",
  "Write a professional job update",
  "Generate checklist for tomorrow",
  "Draft invoice explanation",
];

const promptResponses = {
  "Summarize client communication for today":
    "Today you messaged 3 clients. John received a tile delivery update, Sarah is still waiting on her estimate, and Adam is due for a follow-up about scheduling.",
  "Write a professional job update":
    "Hi [Client], quick update on your project: we’ve completed today’s planned work and remain on schedule. Tomorrow we’ll focus on the next phase and I’ll send fresh photos by the end of the day.",
  "Generate checklist for tomorrow":
    "1) Walk the site and capture 3–4 progress photos.\n2) Send a short status text to each active client.\n3) Confirm delivery windows for any pending materials.\n4) Update job timelines with any changes.\n5) Flag any jobs at risk of slipping behind.",
  "Draft invoice explanation":
    "This invoice covers labor to date, materials installed on-site, and any permit fees paid on your behalf. It does not include upcoming change orders or work not yet completed.",
};

export default function AIAssistantDrawer({ open, onClose }) {
  const [activePrompt, setActivePrompt] = useState(quickPrompts[0]);

  if (!open) return null;

  const answer = promptResponses[activePrompt];

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      {/* Backdrop */}
      <div
        className="flex-1 bg-slate-900/30"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <aside className="w-full max-w-md bg-white h-full shadow-xl border-l border-slate-200 flex flex-col">
        <header className="px-5 py-4 border-b border-slate-200 flex items-start justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-2.5 py-1 text-[11px] font-medium text-primary-700">
              <Sparkles className="w-3 h-3" />
              AgentPM AI Assistant
            </div>
            <p className="mt-2 text-sm text-slate-600">
              Ask for a summary, draft, or checklist. Everything here is static
              demo content—no real data is used.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 hover:bg-slate-100 text-slate-500"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="flex-1 flex flex-col gap-4 px-5 py-4 overflow-y-auto">
          <section>
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
              Quick prompts
            </h3>
            <div className="space-y-2">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => setActivePrompt(prompt)}
                  className={`w-full text-left text-xs sm:text-sm rounded-lg border px-3 py-2 flex items-start gap-2 transition-colors ${
                    activePrompt === prompt
                      ? "border-primary-200 bg-primary-50 text-primary-800"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <MessageCircleMore className="w-3.5 h-3.5 mt-0.5 text-primary-500" />
                  <span>{prompt}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="mt-2">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
              Sample AI response
            </h3>
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-3 text-sm text-slate-700 whitespace-pre-line">
              {answer}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}


