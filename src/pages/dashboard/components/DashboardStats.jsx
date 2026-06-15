import Card from "../../../shared/components/Card.jsx";
import Icon from "../../../shared/components/Icon.jsx";

const stats = [
  { label: "Yeni sorğular", value: 12, delta: "+20%", tone: "bg-blue-50 text-blue-700", icon: "file" },
  { label: "BOQ hazırlanır", value: 7, delta: "+16%", tone: "bg-amber-50 text-amber-700", icon: "briefcase" },
  { label: "İcrada olan layihələr", value: 9, delta: "+12%", tone: "bg-violet-50 text-violet-700", icon: "briefcase" },
  { label: "Tamamlanmış layihələr", value: 18, delta: "+28%", tone: "bg-emerald-50 text-emerald-700", icon: "check" },
];

export default function DashboardStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="p-5">
          <div className="flex items-center gap-4">
            <div className={`grid h-14 w-14 place-items-center rounded-full ${stat.tone}`}>
              <Icon name={stat.icon} className="h-7 w-7" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600">{stat.label}</p>
              <p className="mt-1 text-3xl font-semibold text-brand-700">{stat.value}</p>
              <p className="mt-1 text-xs text-slate-500">Keçən aya nisbətən <span className="font-semibold text-emerald-600">{stat.delta}</span></p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
