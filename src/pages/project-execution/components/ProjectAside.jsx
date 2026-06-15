const team = [
  ["AM", "Aysel Məmmədova", "Layihə meneceri"],
  ["RH", "Rauf Həsənov", "Layihə mühəndisi"],
  ["VN", "Vüsal Nəcəfov", "Briqadir"],
  ["ET", "Elvin Quliyev", "Elektrik mühəndisi"],
  ["SK", "Samir Əliyev", "Texniki işçi"],
  ["TN", "Tural Nərimanov", "Texniki işçi"],
];

export default function ProjectAside() {
  return (
    <aside className="rounded-lg border border-line bg-white p-5 shadow-soft">
      <h2 className="text-base font-semibold text-ink">Komanda və qeydlər</h2>
      <div className="mt-4 space-y-3">
        {team.map(([initials, name, role]) => (
          <div key={name} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">{initials}</span>
              <div>
                <p className="text-sm font-semibold text-ink">{name}</p>
                <p className="text-xs text-slate-500">{role}</p>
              </div>
            </div>
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-line pt-5">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-ink">Qeydlər</h3>
          <button className="text-xs font-medium text-brand-700">+ Yeni qeyd</button>
        </div>
        {[
          "Rəf sistemlərinin quraşdırılması plan üzrədir.",
          "Soyuducuların gəlişi 5 iyuna gözlənilir.",
        ].map((note) => (
          <article key={note} className="mb-3 rounded-md border border-line p-3">
            <p className="text-xs leading-5 text-slate-600">{note}</p>
          </article>
        ))}
        <button className="mt-2 text-sm font-medium text-brand-700">Bütün qeydləri göstər</button>
      </div>
    </aside>
  );
}
