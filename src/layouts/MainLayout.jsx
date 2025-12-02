import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  Home,
  MessagesSquare,
  Briefcase,
  BotMessageSquare,
} from "lucide-react";
import AIAssistantDrawer from "../components/AIAssistantDrawer";

const navItems = [
  { to: "/", label: "Dashboard", icon: Home },
  { to: "/messages", label: "Messages", icon: MessagesSquare },
  { to: "/jobs/201", label: "Jobs", icon: Briefcase },
];

export default function MainLayout() {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="px-6 py-5 border-b border-slate-200">
          <div
            className="text-lg font-semibold text-slate-900 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <span className="text-primary-600">AgentPM</span>{" "}
            <span className="text-slate-500">Prototype</span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Contractor-friendly AI project hub
          </p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  [
                    "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary-50 text-primary-700 border border-primary-100"
                      : "text-slate-700 hover:bg-slate-50",
                  ].join(" ")
                }
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          <button
            type="button"
            onClick={() => setAssistantOpen(true)}
            className="mt-4 inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium border border-slate-900 bg-white text-slate-900 hover:bg-slate-900 hover:text-white transition-colors w-full"
          >
            <BotMessageSquare className="w-4 h-4" />
            Open AI Assistant
          </button>
        </nav>

        <div className="px-4 pb-4 pt-2 border-t border-slate-200 text-xs text-slate-500">
          <div>Logged in as Roy</div>
          <button
            type="button"
            onClick={() => navigate("/onboarding")}
            className="mt-1 text-primary-600 hover:text-primary-700"
          >
            Rerun onboarding
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">
              AgentPM Mini Demo
            </p>
            <p className="text-sm text-slate-600">
              Keep clients updated without living in your inbox.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="hidden sm:inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50"
              onClick={() => navigate("/onboarding")}
            >
              Quick onboarding
            </button>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-xs font-semibold">
                R
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-medium text-slate-800">Roy</p>
                <p className="text-[11px] text-slate-500">
                  Owner · Roy Contracting
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Routed content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>

      <AIAssistantDrawer open={assistantOpen} onClose={() => setAssistantOpen(false)} />
    </div>
  );
}


