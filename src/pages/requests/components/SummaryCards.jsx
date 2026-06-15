import Card from "../../../shared/components/Card.jsx";
import Icon from "../../../shared/components/Icon.jsx";

const cards = [
  { label: "Bu gün daxil olan", value: 12, icon: "file", tone: "bg-blue-50 text-blue-700", delta: "+20%" },
  { label: "Gözləyən", value: 28, icon: "bell", tone: "bg-amber-50 text-amber-700", delta: "+14%" },
  { label: "Gecikən", value: 6, icon: "check", tone: "bg-red-50 text-red-700", delta: "+25%" },
];

export default function SummaryCards() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {cards.map((card) => (
        <Card key={card.label} className="p-5">
          <div className="flex items-center gap-4">
            <div className={`grid h-12 w-12 place-items-center rounded-full ${card.tone}`}>
              <Icon name={card.icon} className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600">{card.label}</p>
              <p className="text-2xl font-semibold text-brand-700">{card.value}</p>
              <p className="text-xs font-semibold text-emerald-600">{card.delta}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
