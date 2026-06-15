import Badge from "../../shared/components/Badge.jsx";
import Card from "../../shared/components/Card.jsx";
import Icon from "../../shared/components/Icon.jsx";
import PageHeader from "../../shared/components/PageHeader.jsx";
import { monthlyReport, reportRows, workload } from "../../data/mockData.js";

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        title="Hesabatlar"
        subtitle="Sorğu sayı, çevrilmə, gecikmə, komanda yükü və tamamlanan layihələr üzrə idarəetmə paneli."
        actions={
          <button className="inline-flex items-center gap-2 rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
            <Icon name="download" className="h-4 w-4" />
            Hesabatı ixrac et
          </button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {reportRows.map((row) => (
          <Card key={row.label} className="p-5">
            <p className="text-sm font-medium text-slate-600">{row.label}</p>
            <div className="mt-3 flex items-end justify-between">
              <strong className="text-3xl font-semibold text-ink">{row.value}</strong>
              <Badge tone={row.tone}>{row.change}</Badge>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <Card className="min-w-0 p-5">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-ink">Aylıq sorğu və layihə çevrilməsi</h2>
              <p className="mt-1 text-sm text-muted">Daxil olan sorğular və layihəyə çevrilən işlər müqayisəli göstərilir.</p>
            </div>
            <select className="h-10 rounded-lg border border-line bg-white px-3 text-sm text-slate-700">
              <option>2026</option>
            </select>
          </div>
          <div className="overflow-x-auto thin-scrollbar">
            <div className="flex min-w-[760px] items-end gap-4 border-b border-line pb-4">
              {monthlyReport.map(([month, requests, converted]) => (
                <div key={month} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex h-56 items-end gap-1.5">
                    <div className="w-5 rounded-t bg-brand-600" style={{ height: `${requests * 5}px` }} title={`${requests} sorğu`} />
                    <div className="w-5 rounded-t bg-emerald-500" style={{ height: `${converted * 7}px` }} title={`${converted} layihə`} />
                  </div>
                  <span className="text-xs font-medium text-slate-500">{month}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 flex gap-5 text-xs text-slate-600">
            <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-brand-600" /> Sorğular</span>
            <span className="flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-emerald-500" /> Layihəyə çevrilən</span>
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="text-base font-semibold text-ink">Komanda yükü</h2>
          <div className="mt-5 space-y-4">
            {workload.map((person) => (
              <div key={person.name} className="grid grid-cols-[120px_1fr_42px] items-center gap-3 text-xs">
                <span className="text-slate-700">{person.name}</span>
                <div className="h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-brand-600" style={{ width: `${person.value * 10}%` }} />
                </div>
                <strong className="text-right text-ink">{person.value}/10</strong>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Card className="min-w-0">
          <div className="border-b border-line px-5 py-4">
            <h2 className="text-base font-semibold text-ink">Mərhələlər üzrə vəziyyət</h2>
          </div>
          <div className="overflow-x-auto thin-scrollbar">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="text-xs font-semibold text-slate-500">
                <tr>
                  {["Mərhələ", "Sorğu sayı", "Orta gözləmə", "Risk"].map((head) => <th key={head} className="px-5 py-3">{head}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Yeni sorğu", 12, "1 gün", "Aşağı"],
                  ["Baxış", 10, "2 gün", "Orta"],
                  ["BOQ", 7, "3 gün", "Orta"],
                  ["İcra", 9, "6 gün", "Yüksək"],
                ].map(([stage, count, wait, risk]) => (
                  <tr key={stage} className="border-t border-line text-xs text-slate-700">
                    <td className="px-5 py-4 font-semibold text-ink">{stage}</td>
                    <td className="px-5 py-4">{count}</td>
                    <td className="px-5 py-4">{wait}</td>
                    <td className="px-5 py-4"><Badge tone={risk === "Yüksək" ? "red" : risk === "Orta" ? "amber" : "emerald"}>{risk}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="min-w-0 p-5">
          <h2 className="text-base font-semibold text-ink">Yekun nəticələr</h2>
          <div className="mt-5 grid gap-4">
            {[
              ["Sorğudan layihəyə çevrilmə", "32.8%", "bg-emerald-500"],
              ["Orta BOQ hazırlanma müddəti", "2.6 gün", "bg-brand-600"],
              ["Gecikmə faizi", "8.5%", "bg-amber-500"],
              ["Tamamlanma ritmi", "18 layihə", "bg-violet-500"],
            ].map(([label, value, color]) => (
              <div key={label} className="rounded-lg border border-line p-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-medium text-slate-600">{label}</span>
                  <strong className="text-lg text-ink">{value}</strong>
                </div>
                <div className="mt-3 h-2 rounded-full bg-slate-100">
                  <div className={`h-2 rounded-full ${color}`} style={{ width: label.includes("Gecikmə") ? "35%" : "72%" }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
