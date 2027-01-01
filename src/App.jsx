
import { useState } from "react";

import {
  Users,
  Ticket,
  DollarSign,
  Bot,
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import Charts from "./components/Charts";
import RecentTickets from "./components/RecentTickets";
import Clients from "./components/Clients";
import Analytics from "./components/Analytics";
import AIAssistant from "./components/AIAssistant";
import HelpCenter from "./components/HelpCenter";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="min-h-screen bg-[#0B1120] flex">

      {/* SIDEBAR */}
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8">

        {/* DYNAMIC HEADER + GLOBAL SEARCH */}
        <Header
          activePage={activePage}
          onNavigate={setActivePage}
        />

        {/* DASHBOARD */}
        {activePage === "Dashboard" && (
          <>
            <div className="grid grid-cols-4 gap-5 mt-8">

              <StatCard
                title="Total Customers"
                value="12,840"
                change="12.5%"
                icon={Users}
                color="bg-purple-500/20 text-purple-400"
              />

              <StatCard
                title="Active Tickets"
                value="248"
                change="8.2%"
                icon={Ticket}
                color="bg-cyan-500/20 text-cyan-400"
              />

              <StatCard
                title="Total Revenue"
                value="$48,290"
                change="15.3%"
                icon={DollarSign}
                color="bg-emerald-500/20 text-emerald-400"
              />

              <StatCard
                title="AI Resolutions"
                value="1,842"
                change="22.8%"
                icon={Bot}
                color="bg-pink-500/20 text-pink-400"
              />

            </div>

            <Charts />
            <RecentTickets />
          </>
        )}

        {/* CUSTOMERS */}
        {activePage === "Customers" && (
          <Clients />
        )}

        {/* TICKETS */}
        {activePage === "Tickets" && (
          <RecentTickets />
        )}

        {/* ANALYTICS */}
        {activePage === "Analytics" && (
          <Analytics />
        )}

        {/* AI ASSISTANT */}
        {activePage === "AI Assistant" && (
          <AIAssistant />
        )}

        {/* HELP CENTER */}
        {activePage === "Help Center" && (
          <HelpCenter />
        )}

        {/* SETTINGS */}
        {activePage === "Settings" && (
          <div className="mt-8 bg-[#151E30] border border-white/10 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white">
              Settings
            </h2>

            <p className="text-gray-400 mt-2">
              Manage your workspace settings.
            </p>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;
