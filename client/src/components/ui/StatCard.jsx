const StatCard = ({ icon, label, value, color = "orange" }) => {
  const colors = {
    orange: "from-orange-500 to-amber-500",
    green: "from-emerald-500 to-teal-500",
    blue: "from-blue-500 to-indigo-500",
    purple: "from-purple-500 to-violet-500",
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-shadow">
      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${colors[color]} text-white text-2xl mb-3`}>
        {icon}
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{label}</p>
      <p className="text-3xl font-bold text-slate-800 dark:text-white mt-1">{value}</p>
    </div>
  );
};

export default StatCard;
