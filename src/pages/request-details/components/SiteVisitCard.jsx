const photos = [
  "linear-gradient(135deg,#d8e5ef,#2d6f9f)",
  "linear-gradient(135deg,#f3d7b6,#7a4d28)",
  "linear-gradient(135deg,#ccd4dd,#68798c)",
  "linear-gradient(135deg,#d5cab9,#493b2d)",
];

export default function SiteVisitCard() {
  return (
    <section>
      <h2 className="text-base font-semibold text-ink">Əraziyə baxış</h2>
      <div className="mt-4 grid gap-3 text-sm text-slate-700">
        <div className="flex justify-between gap-3">
          <span>Mühəndis</span>
          <strong className="text-ink">Rauf Həsənov</strong>
        </div>
        <div className="flex justify-between gap-3">
          <span>Tarix və saat</span>
          <strong className="text-ink">13.06.2026 10:00</strong>
        </div>
        <div>
          <span>Qeydlər</span>
          <p className="mt-1 leading-6 text-slate-600">Sahəyə baxış planlaşdırıldı. Anbarın yeni genişlənən hissəsi daxil olmaqla ölçülər və mövcud infrastruktur baxılacaq.</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-5 gap-2">
        {photos.map((bg, index) => (
          <div key={index} className="h-16 rounded-md border border-line bg-cover bg-center" style={{ background: bg }} />
        ))}
        <button className="grid h-16 place-items-center rounded-md border border-dashed border-slate-300 text-2xl text-slate-500">+</button>
      </div>
    </section>
  );
}
