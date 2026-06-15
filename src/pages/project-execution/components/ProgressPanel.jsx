import Card from "../../../shared/components/Card.jsx";

const rows = [
  ["Planlama", 100, "bg-emerald-500"],
  ["Satınalma", 60, "bg-amber-500"],
  ["Hazırlıq", 65, "bg-emerald-500"],
  ["İcra", 55, "bg-blue-500"],
  ["Test", 20, "bg-violet-500"],
  ["Təhvil", 0, "bg-slate-300"],
];

export default function ProgressPanel() {
  return (
    <Card className="p-5">
      <h2 className="text-base font-semibold text-ink">İrəliləyiş</h2>
      <div className="mt-4 space-y-3">
        {rows.map(([label, value, color]) => (
          <div key={label} className="grid grid-cols-[80px_1fr_42px] items-center gap-3 text-xs">
            <span className="text-slate-700">{label}</span>
            <div className="h-2 rounded-full bg-slate-100">
              <div className={`h-2 rounded-full ${color}`} style={{ width: `${value}%` }} />
            </div>
            <strong className="text-right text-ink">{value}%</strong>
          </div>
        ))}
      </div>
    </Card>
  );
}
