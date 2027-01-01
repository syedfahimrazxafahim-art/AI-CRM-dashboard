
import { useState } from "react";

import {
  LayoutDashboard,
  Users,
  Ticket,
  BarChart3,
  Bot,
  Settings,
  HelpCircle,
  ChevronDown,
  Sparkles,
  X,
  Check,
  Crown,
  Zap,
} from "lucide-react";

function Sidebar({ activePage, setActivePage }) {
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [billing, setBilling] = useState("monthly");
  const [selectedPlan, setSelectedPlan] = useState("");

  const plans = [
    {
      name: "Free",
      price: billing === "monthly" ? "$0" : "$0",
      description: "For getting started",
      features: [
        "Basic CRM dashboard",
        "Customer management",
        "Support ticket management",
        "Basic analytics",
      ],
    },
    {
      name: "Pro",
      price: billing === "monthly" ? "$19" : "$190",
      description: "For growing businesses",
      popular: true,
      features: [
        "Everything in Free",
        "Advanced analytics",
        "AI assistant access",
        "Priority support",
        "Advanced reports",
      ],
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For larger teams",
      features: [
        "Everything in Pro",
        "Custom integrations",
        "Team management",
        "Dedicated support",
        "Custom solutions",
      ],
    },
  ];

  return (
    <>
      <aside className="w-64 min-h-screen bg-[#111827] text-white border-r border-white/10 flex flex-col p-5 shrink-0">

        {/* Logo */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-purple-500 to-cyan-400 flex items-center justify-center">
            <Sparkles size={22} />
          </div>

          <div>
            <h1 className="text-lg font-bold">NEXUS AI</h1>
            <p className="text-xs text-gray-400">CRM PLATFORM</p>
          </div>
        </div>

        {/* Workspace */}
        <div className="mb-8 p-3 rounded-xl bg-white/5 border border-white/10">
          <p className="text-xs text-gray-400 mb-1">WORKSPACE</p>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">My Workspace</span>
            <ChevronDown size={16} />
          </div>
        </div>

        {/* Navigation */}
        <p className="text-xs text-gray-500 mb-4 tracking-widest">
          MAIN MENU
        </p>

        <nav className="flex flex-col gap-2">
          <NavItem
            icon={LayoutDashboard}
            label="Dashboard"
            active={activePage === "Dashboard"}
            onClick={() => setActivePage("Dashboard")}
          />

          <NavItem
            icon={Users}
            label="Customers"
            active={activePage === "Customers"}
            onClick={() => setActivePage("Customers")}
          />

          <NavItem
            icon={Ticket}
            label="Tickets"
            active={activePage === "Tickets"}
            onClick={() => setActivePage("Tickets")}
          />

          <NavItem
            icon={BarChart3}
            label="Analytics"
            active={activePage === "Analytics"}
            onClick={() => setActivePage("Analytics")}
          />

          <NavItem
            icon={Bot}
            label="AI Assistant"
            active={activePage === "AI Assistant"}
            onClick={() => setActivePage("AI Assistant")}
          />
        </nav>

        {/* Bottom Menu */}
        <div className="mt-auto pt-8">

          <NavItem
            icon={Settings}
            label="Settings"
            active={activePage === "Settings"}
            onClick={() => setActivePage("Settings")}
          />

          <NavItem
            icon={HelpCircle}
            label="Help Center"
            active={activePage === "Help Center"}
            onClick={() => setActivePage("Help Center")}
          />

          {/* Upgrade Card */}
          <div className="mt-6 p-4 rounded-xl bg-linear-to-br from-purple-600/30 to-cyan-600/20 border border-purple-400/20">
            <Sparkles size={22} className="text-purple-300 mb-3" />

            <h3 className="text-sm font-semibold">
              Upgrade to Pro
            </h3>

            <p className="text-xs text-gray-400 mt-2">
              Unlock advanced AI features.
            </p>

            <button
              onClick={() => setShowUpgrade(true)}
              className="mt-3 w-full bg-purple-500 hover:bg-purple-600 rounded-lg py-2 text-xs font-semibold transition"
            >
              Upgrade Now
            </button>
          </div>
        </div>
      </aside>

      {/* UPGRADE MODAL */}
      {showUpgrade && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowUpgrade(false)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#111827] border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close */}
            <button
              onClick={() => setShowUpgrade(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-white p-2 rounded-lg hover:bg-white/10"
            >
              <X size={22} />
            </button>

            {/* Heading */}
            <div className="text-center mt-3">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                <Crown size={28} className="text-purple-400" />
              </div>

              <h2 className="text-3xl font-bold text-white">
                Upgrade Your Workspace
              </h2>

              <p className="text-gray-400 mt-2">
                Choose the perfect plan for your business.
              </p>
            </div>

            {/* Billing Toggle */}
            <div className="flex justify-center mt-7 mb-8">
              <div className="flex items-center gap-2 p-1 bg-[#0B1120] border border-white/10 rounded-xl">
                <button
                  onClick={() => setBilling("monthly")}
                  className={`px-5 py-2 rounded-lg text-sm transition ${
                    billing === "monthly"
                      ? "bg-purple-600 text-white"
                      : "text-gray-400"
                  }`}
                >
                  Monthly
                </button>

                <button
                  onClick={() => setBilling("yearly")}
                  className={`px-5 py-2 rounded-lg text-sm transition ${
                    billing === "yearly"
                      ? "bg-purple-600 text-white"
                      : "text-gray-400"
                  }`}
                >
                  Yearly
                </button>
              </div>
            </div>

            {/* Plans */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative rounded-2xl border p-6 flex flex-col ${
                    plan.popular
                      ? "border-purple-500 bg-purple-500/10"
                      : "border-white/10 bg-[#151E30]"
                  }`}
                >

                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-xs px-4 py-1 rounded-full">
                      MOST POPULAR
                    </span>
                  )}

                  <h3 className="text-white text-xl font-bold">
                    {plan.name}
                  </h3>

                  <p className="text-gray-400 text-sm mt-2">
                    {plan.description}
                  </p>

                  <div className="mt-5 mb-6">
                    <span className="text-3xl font-bold text-white">
                      {plan.price}
                    </span>

                    {plan.price !== "Custom" && plan.name !== "Free" && (
                      <span className="text-gray-400 text-sm">
                        /{billing === "monthly" ? "month" : "year"}
                      </span>
                    )}
                  </div>

                  <div className="space-y-4 flex-1">
                    {plan.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-2"
                      >
                        <Check
                          size={17}
                          className="text-emerald-400 shrink-0 mt-0.5"
                        />

                        <span className="text-sm text-gray-300">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedPlan(plan.name)}
                    className={`w-full mt-7 py-3 rounded-xl text-sm font-semibold transition ${
                      selectedPlan === plan.name
                        ? "bg-emerald-600 text-white"
                        : plan.popular
                        ? "bg-purple-600 hover:bg-purple-500 text-white"
                        : "bg-white/10 hover:bg-white/20 text-white"
                    }`}
                  >
                    {selectedPlan === plan.name
                      ? "Selected"
                      : plan.name === "Free"
                      ? "Current Plan"
                      : plan.name === "Enterprise"
                      ? "Select Enterprise"
                      : "Choose Pro"}
                  </button>

                </div>
              ))}

            </div>

            {/* Selection Message */}
            {selectedPlan && (
              <div className="mt-6 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-center">
                <p className="text-emerald-400 text-sm">
                  {selectedPlan} plan selected successfully.
                  Payment and subscription activation are not connected yet.
                </p>
              </div>
            )}

            <p className="text-center text-gray-500 text-xs mt-6">
              Demo pricing for the Nexus AI CRM prototype.
              No payment will be processed.
            </p>

          </div>
        </div>
      )}
    </>
  );
}

function NavItem({ icon: Icon, label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 w-full px-3 py-3 rounded-xl text-sm transition ${
        active
          ? "bg-purple-500/20 text-purple-300 border border-purple-400/20"
          : "text-gray-400 hover:bg-white/5 hover:text-white"
      }`}
    >
      <Icon size={19} />
      <span>{label}</span>
    </button>
  );
}

export default Sidebar;
