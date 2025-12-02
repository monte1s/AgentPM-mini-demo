import { useParams } from "react-router-dom";
import { timelineEvents } from "../data/dummy";

const jobSummary = {
  id: 201,
  name: "Bathroom Remodel - John Miller",
  address: "123 Oak Street, Springfield",
  customer: "John Miller",
  phone: "(555) 123-9876",
  estimate: "$18,400",
};

const notes = [
  {
    id: 1,
    text: "Client confirmed tile selection and grout color.",
    timestamp: "Jan 10, 10:14 AM",
  },
  {
    id: 2,
    text: "Crew will arrive 8:00 AM tomorrow; text reminder sent.",
    timestamp: "Jan 14, 4:32 PM",
  },
];

const tasks = [
  { id: 1, label: "Send today’s progress photos", done: false },
  { id: 2, label: "Confirm vanity delivery time", done: true },
  { id: 3, label: "Update job timeline with any delays", done: false },
];

export default function JobTimeline() {
  const { id } = useParams();
  const jobId = id ?? jobSummary.id;

  return (
    <div className="space-y-6">
      {/* Top bar */}
      <section className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              Job #{jobId}
            </p>
            <h1 className="text-xl font-semibold text-slate-900">
              {jobSummary.name}
            </h1>
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-slate-600">
            <InfoBlock label="Address" value={jobSummary.address} />
            <InfoBlock label="Customer" value={jobSummary.customer} />
            <InfoBlock label="Phone" value={jobSummary.phone} />
            <InfoBlock label="Estimated total" value={jobSummary.estimate} />
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="grid gap-6 lg:grid-cols-[minmax(0,2fr),minmax(0,1.2fr)]">
        {/* Timeline */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
          <h2 className="text-sm font-semibold text-slate-800 mb-3">
            Project timeline
          </h2>
          <div className="relative pl-4">
            <div className="absolute left-3 top-1 bottom-1 w-px bg-slate-200" />
            <div className="space-y-4">
              {timelineEvents.map((event, index) => {
                const isComplete = event.status === "complete";
                const isActive = event.status === "active";
                return (
                  <div key={event.id} className="relative flex gap-3">
                    <div className="flex flex-col items-center">
                      <span
                        className={`h-3 w-3 rounded-full border-2 bg-white ${
                          isComplete
                            ? "border-emerald-500"
                            : isActive
                              ? "border-primary-500"
                              : "border-slate-300"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-slate-800">
                          {index + 1}. {event.label}
                        </p>
                        <p className="text-xs text-slate-500">{event.date}</p>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">
                        {event.description}
                      </p>
                      {isActive && (
                        <p className="mt-1 inline-flex rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-medium text-primary-700">
                          In progress
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Details / tabs + AI recs */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
            <div className="flex border-b border-slate-100 text-xs font-medium text-slate-600">
              <Tab label="Notes" active />
              <Tab label="Photos" />
              <Tab label="Tasks" />
              <Tab label="Files" />
            </div>
            <div className="pt-3 space-y-3 text-sm">
              {/* Notes content (static) */}
              {notes.map((note) => (
                <div
                  key={note.id}
                  className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2"
                >
                  <p className="text-slate-800 text-xs">{note.text}</p>
                  <p className="mt-1 text-[10px] text-slate-500">
                    {note.timestamp}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
            <h3 className="text-sm font-semibold text-slate-800 mb-2">
              Tasks checklist (demo only)
            </h3>
            <ul className="space-y-2 text-xs text-slate-700">
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2"
                >
                  <span
                    className={`inline-flex h-4 w-4 items-center justify-center rounded border text-[10px] ${
                      task.done
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-slate-300 bg-white text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  <span
                    className={task.done ? "line-through text-slate-400" : ""}
                  >
                    {task.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-50 rounded-xl border border-dashed border-primary-200 p-3">
            <h3 className="text-xs font-semibold text-primary-800 mb-1">
              AI recommendations
            </h3>
            <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
              <li>Recommend sending client a short progress update today.</li>
              <li>
                Based on material delivery, schedule may slip by 1 day — flag
                this before the next visit.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

function InfoBlock({ label, value }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="text-xs font-medium text-slate-800">{value}</p>
    </div>
  );
}

function Tab({ label, active }) {
  return (
    <button
      type="button"
      className={`px-3 py-1.5 -mb-px border-b text-xs ${
        active
          ? "border-primary-500 text-primary-700"
          : "border-transparent text-slate-500"
      }`}
    >
      {label}
    </button>
  );
}


