import { useNavigate } from "react-router-dom";
import { useState } from "react";

const steps = [
  "Business Info",
  "Work Types",
  "Service Area",
  "Messaging",
];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const next = () => setStep((s) => Math.min(4, s + 1));
  const prev = () => setStep((s) => Math.max(1, s - 1));

  const handleDone = () => {
    navigate("/");
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-slate-100 p-5 space-y-5">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-400">
            Quick onboarding
          </p>
          <h1 className="text-xl font-semibold text-slate-900">
            Let&apos;s tune AgentPM for your jobs
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            This is a non-functional demo wizard. Nothing is saved—just giving a
            feel for the real flow.
          </p>
        </div>
        <p className="text-xs font-medium text-slate-600">
          Step {step} of 4
        </p>
      </header>

      {/* Step indicators */}
      <div className="flex items-center gap-2 text-[11px]">
        {steps.map((label, index) => {
          const current = index + 1;
          const complete = current < step;
          const active = current === step;
          return (
            <div
              key={label}
              className={`flex-1 flex items-center gap-2 rounded-full border px-2 py-1 ${
                active
                  ? "border-primary-500 bg-primary-50 text-primary-700"
                  : complete
                    ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 bg-slate-50 text-slate-500"
              }`}
            >
              <span
                className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-semibold ${
                  active
                    ? "bg-slate-900 text-white"
                    : complete
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-200 text-slate-700"
                }`}
              >
                {current}
              </span>
              <span className="truncate">{label}</span>
            </div>
          );
        })}
      </div>

      {/* Step content */}
      <div className="border border-slate-100 rounded-lg p-4 bg-slate-50 space-y-4 text-sm">
        {step === 1 && <StepOne />}
        {step === 2 && <StepTwo />}
        {step === 3 && <StepThree />}
        {step === 4 && <StepFour />}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-1">
        <button
          type="button"
          disabled={step === 1}
          onClick={prev}
          className="text-xs text-slate-600 hover:text-slate-800 disabled:text-slate-300"
        >
          Back
        </button>
        <div className="flex gap-2">
          {step < 4 ? (
            <button
              type="button"
              onClick={next}
              className="inline-flex items-center rounded-full bg-slate-900 px-4 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-black"
            >
              Next →
            </button>
          ) : (
            <button
              type="button"
              onClick={handleDone}
              className="inline-flex items-center rounded-full bg-emerald-600 px-4 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-emerald-700"
            >
              Finish &amp; view dashboard
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Label({ children }) {
  return (
    <p className="text-xs font-medium text-slate-700 mb-1">{children}</p>
  );
}

function Input(props) {
  return (
    <input
      {...props}
      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-100 focus:border-primary-300"
    />
  );
}

function StepOne() {
  return (
    <>
      <h2 className="text-sm font-semibold text-slate-800">
        Step 1 — Business info
      </h2>
      <div className="space-y-3">
        <div>
          <Label>Company name</Label>
          <Input placeholder="Roy Contracting LLC" />
        </div>
        <div>
          <Label>Phone</Label>
          <Input placeholder="(555) 000-1234" />
        </div>
        <div>
          <Label>Primary service type</Label>
          <Input placeholder="Bathroom remodels, kitchen updates, etc." />
        </div>
      </div>
    </>
  );
}

function StepTwo() {
  const options = [
    "Roofing",
    "Plumbing",
    "Electrical",
    "Renovation",
    "Landscaping",
  ];
  return (
    <>
      <h2 className="text-sm font-semibold text-slate-800">
        Step 2 — Work type selection
      </h2>
      <p className="text-xs text-slate-600 mb-2">
        Pick a few so the assistant speaks your language. These are just
        checkboxes for the demo.
      </p>
      <div className="grid grid-cols-2 gap-2 text-xs">
        {options.map((opt) => (
          <label
            key={opt}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 hover:bg-slate-50 cursor-pointer"
          >
            <input type="checkbox" className="h-3 w-3 rounded border-slate-300" />
            <span>{opt}</span>
          </label>
        ))}
      </div>
    </>
  );
}

function StepThree() {
  return (
    <>
      <h2 className="text-sm font-semibold text-slate-800">
        Step 3 — Service area
      </h2>
      <div className="space-y-3">
        <div>
          <Label>Zip codes you serve</Label>
          <Input placeholder="e.g. 02108, 02115, 02118" />
        </div>
        <div>
          <Label>Radius from home base (demo slider)</Label>
          <input type="range" min="5" max="60" defaultValue="25" className="w-full" />
          <p className="mt-1 text-[11px] text-slate-500">
            Approx. 25 miles from your main office.
          </p>
        </div>
      </div>
    </>
  );
}

function StepFour() {
  return (
    <>
      <h2 className="text-sm font-semibold text-slate-800">
        Step 4 — Messaging integration (demo only)
      </h2>
      <p className="text-xs text-slate-600 mb-3">
        In the real product, you&apos;d connect SMS or email so AgentPM can
        prep drafts for you. Here we just fake the connection.
      </p>
      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2">
        <div>
          <p className="text-sm font-medium text-slate-800">Connect SMS</p>
          <p className="text-[11px] text-slate-500">
            Power your follow-ups and updates from one place.
          </p>
        </div>
        <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-medium text-emerald-700 border border-emerald-200">
          Connected · demo
        </span>
      </div>
    </>
  );
}


