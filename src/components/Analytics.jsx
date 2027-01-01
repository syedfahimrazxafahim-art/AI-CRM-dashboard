
import {
  TrendingUp,
  Users,
  Ticket,
  DollarSign,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const monthlyData = [
  { month: "Jan", revenue: 4200, customers: 120 },
  { month: "Feb", revenue: 5100, customers: 160 },
  { month: "Mar", revenue: 4800, customers: 145 },
  { month: "Apr", revenue: 6200, customers: 190 },
  { month: "May", revenue: 7100, customers: 220 },
  { month: "Jun", revenue: 6800, customers: 205 },
  { month: "Jul", revenue: 8500, customers: 260 },
];

function Analytics() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$48,290",
      change: "+15.3%",
      icon: DollarSign,
    },
    {
      title: "Total Customers",
      value: "12,840",
      change: "+12.5%",
      icon: Users,
    },
    {
      title: "Total Tickets",
      value: "1,248",
      change: "+8.2%",
      icon: Ticket,
    },
    {
      title: "Growth Rate",
      value: "22.8%",
      change: "+4.5%",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="mt-8 space-y-6">

      <div>
        <h2 className="text-2xl font-bold text-white">
          Analytics Overview
        </h2>
        <p className="text-gray-400 mt-2">
          Track your business performance and growth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-[#151E30] border border-white/10 rounded-2xl p-5"
            >
              <div className="flex justify-between items-center">
                <p className="text-gray-400 text-sm">
                  {stat.title}
                </p>
                <Icon className="text-purple-400" size={22} />
              </div>

              <h3 className="text-3xl font-bold text-white mt-5">
                {stat.value}
              </h3>

              <p className="text-emerald-400 text-sm mt-3">
                {stat.change} from last month
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        <div className="bg-[#151E30] border border-white/10 rounded-2xl p-6">
          <h3 className="text-white font-semibold text-lg mb-6">
            Revenue Performance
          </h3>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#A78BFA" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#A78BFA" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid stroke="#ffffff12" vertical={false} />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    background: "#111827",
                    border: "1px solid #374151",
                    borderRadius: "10px",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#A78BFA"
                  strokeWidth={3}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#151E30] border border-white/10 rounded-2xl p-6">
          <h3 className="text-white font-semibold text-lg mb-6">
            Customer Growth
          </h3>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid stroke="#ffffff12" vertical={false} />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    background: "#111827",
                    border: "1px solid #374151",
                    borderRadius: "10px",
                  }}
                />

                <Bar
                  dataKey="customers"
                  fill="#22D3EE"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Analytics;
