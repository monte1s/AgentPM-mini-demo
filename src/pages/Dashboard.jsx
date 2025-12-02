import { dashboardStats, jobs, aiSuggestions } from "../data/dummy";
import { ArrowUpRight, ClipboardList, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
            Good afternoon, Roy
          </h1>
          <p className="mt-1 text-sm text-slate-600 max-w-xl">
            Here’s a quick snapshot of your jobs, clients, and follow-ups for
            today.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-slate-900 bg-white text-xs sm:text-sm font-medium text-slate-900 px-4 py-2 shadow-sm hover:bg-slate-900 hover:text-white"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
            New Job
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white text-xs sm:text-sm font-medium px-4 py-2 text-slate-800 hover:bg-slate-50"
          >
            <ClipboardList className="w-3.5 h-3.5" />
            Send Estimate
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white text-xs sm:text-sm font-medium px-4 py-2 text-slate-800 hover:bg-slate-50"
            onClick={() => navigate("/messages")}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Message Client
          </button>
        </div>
      </section>

      {/* Today overview */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-800">
            Today&apos;s overview
          </h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {dashboardStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl shadow-sm p-4 border border-slate-100"
            >
              <p className="text-xs text-slate-500">{stat.label}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-slate-500">{stat.trend}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Active jobs + AI suggestions */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100">
          <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-800">
                Active jobs
              </h3>
              <p className="text-xs text-slate-500">
                Quick view of jobs that could use a touch today.
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50">
                <tr className="text-xs text-slate-500 text-left">
                  <th className="py-2.5 pl-4 pr-2 font-medium">Job</th>
                  <th className="px-2 font-medium">Client</th>
                  <th className="px-2 font-medium">Status</th>
                  <th className="px-2 font-medium">Next step</th>
                  <th className="px-2 font-medium whitespace-nowrap">
                    Last update
                  </th>
                  <th className="py-2.5 pl-2 pr-4" />
                </tr>
              </thead>
              <tbody>
                {jobs.map((job, index) => (
                  <tr
                    key={job.id}
                    className={`border-t border-slate-100 ${
                      index % 2 === 0 ? "bg-white" : "bg-slate-50/40"
                    }`}
                  >
                    <td className="py-2.5 pl-4 pr-2 text-slate-800">
                      {job.name}
                    </td>
                    <td className="px-2 text-slate-700">{job.client}</td>
                    <td className="px-2">
                      <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                        {job.status}
                      </span>
                    </td>
                    <td className="px-2 text-slate-700">{job.nextStep}</td>
                    <td className="px-2 text-slate-500">{job.lastUpdate}</td>
                    <td className="py-2.5 pl-2 pr-4 text-right">
                      <button
                        type="button"
                        onClick={() => navigate(`/jobs/${job.id}`)}
                        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        View timeline
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col">
          <div className="px-4 py-3 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-800">
              AI suggestions
            </h3>
            <p className="text-xs text-slate-500">
              Static “AI-style” nudges based on your jobs.
            </p>
          </div>
          <div className="p-4 space-y-3">
            {aiSuggestions.map((s) => (
              <div
                key={s.id}
                className="bg-slate-50 rounded-lg border border-slate-100 p-3"
              >
                <p className="text-xs font-semibold text-slate-800">
                  {s.title}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


