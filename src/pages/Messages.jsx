import { clients, messages } from "../data/dummy";
import { ToggleLeft, ToggleRight } from "lucide-react";

export default function Messages() {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,260px),minmax(0,1fr)] h-[calc(100vh-6rem)]">
      {/* Clients list */}
      <section className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
        <div className="px-4 py-3 border-b border-slate-100">
          <h2 className="text-sm font-semibold text-slate-800">
            Clients & jobs
          </h2>
          <p className="text-xs text-slate-500">
            Static demo list – nothing here sends for real.
          </p>
        </div>
        <div className="flex-1 overflow-y-auto">
          {clients.map((client) => (
            <button
              key={client.id}
              type="button"
              className="w-full text-left px-4 py-3 flex items-start gap-3 border-b border-slate-100 hover:bg-slate-50"
            >
              <div className="h-8 w-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-semibold">
                {client.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-800">
                  {client.name}
                </p>
                <p className="text-xs text-slate-500">{client.jobName}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {client.status}
                </p>
              </div>
              <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700">
                {client.badge}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Chat + automation */}
      <section className="bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-800">
              John Miller
            </p>
            <p className="text-xs text-slate-500">
              Bathroom remodel · 123 Oak Street
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-900 bg-white px-3 py-1.5 text-xs font-medium text-slate-900 hover:bg-slate-900 hover:text-white"
            >
              AI Generate Update
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-900 bg-white px-3 py-1.5 text-xs font-medium text-slate-900 hover:bg-slate-900 hover:text-white"
            >
              <ToggleRight className="w-3.5 h-3.5" />
              Auto follow-up
            </button>
          </div>
        </div>

        {/* Chat area */}
        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-slate-50">
          {messages.map((msg) => {
            const isContractor = msg.direction === "contractor";
            const isAI = msg.direction === "ai";
            return (
              <div
                key={msg.id}
                className={`flex ${
                  isContractor ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-3 py-2 text-sm shadow-sm border ${
                    isContractor
                      ? "bg-slate-900 text-white border-slate-900 rounded-br-sm"
                      : isAI
                        ? "bg-white text-slate-800 border-primary-100 rounded-bl-sm"
                        : "bg-white text-slate-800 border-slate-100 rounded-bl-sm"
                  }`}
                >
                  <p>{msg.content}</p>
                  <p
                    className={`mt-1 text-[10px] ${
                      isContractor ? "text-primary-100" : "text-slate-400"
                    }`}
                  >
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t border-slate-200 bg-white">
          <div className="flex items-end gap-2">
            <textarea
              rows={2}
              className="flex-1 resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-300"
              placeholder="Type a message to your client (demo only, nothing actually sends)…"
            />
            <button
              type="button"
              className="inline-flex items-center rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white shadow-sm hover:bg-black"
            >
              Send
            </button>
          </div>
        </div>

        {/* Automation toggles */}
        <div className="px-4 py-3 border-t border-slate-100 bg-slate-50 flex flex-wrap gap-3 text-xs text-slate-700">
          <AutomationToggle label="Auto send next-day follow-up" enabled />
          <AutomationToggle label="Auto send job completion message" />
          <AutomationToggle label="Auto send weekly summary" />
        </div>
      </section>
    </div>
  );
}

function AutomationToggle({ label, enabled }) {
  const Icon = enabled ? ToggleRight : ToggleLeft;
  return (
    <button
      type="button"
      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 ${
        enabled
          ? "border-slate-900 bg-slate-900 text-white hover:bg-black"
          : "border-slate-900 bg-white text-slate-900 hover:bg-slate-900 hover:text-white"
      }`}
    >
      <Icon className="w-3.5 h-3.5" />
      <span>{label}</span>
    </button>
  );
}


