
function StatCard({ title, value, change, icon: Icon, color }) {
  return (
    <div className="bg-[#151E30] border border-white/10 rounded-2xl p-5 hover:border-purple-400/40 transition duration-300">

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">{title}</p>

        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={21} />
        </div>
      </div>

      <h2 className="text-3xl font-bold text-white mt-5">
        {value}
      </h2>

      <p className="text-sm text-emerald-400 mt-3">
        ↑ {change} from last month
      </p>

    </div>
  );
}

export default StatCard;
