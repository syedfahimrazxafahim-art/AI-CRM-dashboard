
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

const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 18000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 24000 },
  { month: "May", revenue: 21000 },
  { month: "Jun", revenue: 32000 },
  { month: "Jul", revenue: 28000 },
];

const customerData = [
  { month: "Jan", customers: 400 },
  { month: "Feb", customers: 650 },
  { month: "Mar", customers: 500 },
  { month: "Apr", customers: 850 },
  { month: "May", customers: 700 },
  { month: "Jun", customers: 1100 },
  { month: "Jul", customers: 950 },
];

function Charts() {
  return (
    <div className="grid grid-cols-2 gap-6 mt-8">

      {/* Revenue Chart */}
      <div className="bg-[#151E30] border border-white/10 rounded-2xl p-6">

        <h2 className="text-lg font-semibold text-white">
          Revenue Analytics
        </h2>

        <p className="text-sm text-gray-400 mt-1 mb-6">
          Monthly revenue performance
        </p>

        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#A855F7" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#A855F7" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#293449" />

            <XAxis dataKey="month" stroke="#94A3B8" />
            <YAxis stroke="#94A3B8" />

            <Tooltip
              contentStyle={{
                backgroundColor: "#111827",
                border: "1px solid #374151",
                borderRadius: "10px",
                color: "#fff",
              }}
            />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#A855F7"
              strokeWidth={3}
              fill="url(#revenueGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Customer Chart */}
      <div className="bg-[#151E30] border border-white/10 rounded-2xl p-6">

        <h2 className="text-lg font-semibold text-white">
          Customer Growth
        </h2>

        <p className="text-sm text-gray-400 mt-1 mb-6">
          New customers every month
        </p>

        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={customerData}>

            <CartesianGrid strokeDasharray="3 3" stroke="#293449" />

            <XAxis dataKey="month" stroke="#94A3B8" />
            <YAxis stroke="#94A3B8" />

            <Tooltip
              contentStyle={{
                backgroundColor: "#111827",
                border: "1px solid #374151",
                borderRadius: "10px",
                color: "#fff",
              }}
            />

            <Bar
              dataKey="customers"
              fill="#06B6D4"
              radius={[6, 6, 0, 0]}
            />

          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default Charts;