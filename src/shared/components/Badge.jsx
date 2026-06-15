const toneMap = {
  blue: "bg-blue-50 text-blue-700",
  sky: "bg-sky-50 text-sky-700",
  indigo: "bg-indigo-50 text-indigo-700",
  amber: "bg-amber-50 text-amber-700",
  violet: "bg-violet-50 text-violet-700",
  emerald: "bg-emerald-50 text-emerald-700",
  teal: "bg-teal-50 text-teal-700",
  red: "bg-red-50 text-red-700",
  slate: "bg-slate-100 text-slate-700",
};

export default function Badge({ children, tone = "blue" }) {
  return (
    <span className={`inline-flex rounded px-2 py-1 text-xs font-medium ${toneMap[tone] || toneMap.blue}`}>
      {children}
    </span>
  );
}
