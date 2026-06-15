const colors = {
  amber: "bg-amber-50 text-amber-700",
  blue: "bg-blue-50 text-blue-700",
  teal: "bg-teal-50 text-teal-700",
  emerald: "bg-emerald-50 text-emerald-700",
  violet: "bg-violet-50 text-violet-700",
};

export default function ActivityFeed({ items, title }) {
  return (
    <aside className="rounded-lg border border-line bg-white p-5 shadow-soft">
      <h2 className="mb-5 text-base font-semibold text-ink">{title}</h2>
      <div className="space-y-6">
        {items.map((item) => (
          <div key={item.title} className="relative pl-9">
            <span className="absolute left-3 top-7 h-full w-px bg-line last:hidden" />
            <span className={`absolute left-0 top-0 grid h-7 w-7 place-items-center rounded-full text-xs font-bold ${colors[item.tone]}`}>
              {item.title[0]}
            </span>
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
              <span className="text-xs text-slate-500">{item.time}</span>
            </div>
            <p className="mt-1 text-xs leading-5 text-slate-600">{item.text}</p>
            <p className="mt-1 text-xs font-medium text-slate-700">{item.person}</p>
          </div>
        ))}
      </div>
      <button className="mt-6 text-sm font-medium text-brand-700">Bütün yeniliklərə bax</button>
    </aside>
  );
}
