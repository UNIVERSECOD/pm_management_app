import Badge from "../../shared/components/Badge.jsx";
import Card from "../../shared/components/Card.jsx";
import Icon from "../../shared/components/Icon.jsx";
import PageHeader from "../../shared/components/PageHeader.jsx";
import { taskColumns } from "../../data/mockData.js";
import KanbanBoard from "./components/KanbanBoard.jsx";
import ProjectAside from "./components/ProjectAside.jsx";
import ProgressPanel from "./components/ProgressPanel.jsx";

export default function ProjectExecutionPage() {
  return (
    <>
      <PageHeader
        title="Layihə icrası"
        subtitle="Planlama, satınalma, hazırlıq, icra, test və təhvil mərhələləri Kanban formatında izlənir."
        actions={
          <button className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            <Icon name="arrow" className="h-4 w-4" />
            Layihələrə qayıt
          </button>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-5">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[
              ["İcra faizi", "68%", "Plan üzrə irəliləyiş", "emerald"],
              ["Komanda", "6 nəfər", "Aktiv komanda üzvü", "blue"],
              ["Gecikən tapşırıq", "2", "Gecikən tapşırıqlar", "amber"],
              ["Qalan gün", "9", "Layihənin bitməsinə", "violet"],
            ].map(([label, value, note, tone]) => (
              <Card key={label} className="p-5">
                <p className="text-sm font-medium text-slate-600">{label}</p>
                <div className="mt-2 flex items-end justify-between">
                  <strong className="text-3xl font-semibold text-ink">{value}</strong>
                  <Badge tone={tone}>{note}</Badge>
                </div>
              </Card>
            ))}
          </div>

          <KanbanBoard columns={taskColumns} />

          <div className="grid gap-5 lg:grid-cols-3">
            <Card className="p-5">
              <h2 className="text-base font-semibold text-ink">Layihə məlumatları</h2>
              <div className="mt-4 space-y-3 text-sm text-slate-700">
                {[
                  ["Başlama tarixi", "20.05.2026"],
                  ["Bitmə tarixi", "12.06.2026"],
                  ["Layihə meneceri", "Aysel Məmmədova"],
                  ["Layihə mühəndisi", "Rauf Həsənov"],
                  ["Briqada", "Vüsal Nəcəfov"],
                  ["Cari status", "İcrada"],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <span>{label}</span>
                    <strong className="text-right text-ink">{value}</strong>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-5">
              <h2 className="text-base font-semibold text-ink">Layihə mərhələləri</h2>
              <div className="mt-4 space-y-4">
                {["Materiallar hazır", "Montaj başladı", "Test mərhələsi", "Təhvil"].map((item, index) => (
                  <div key={item} className="flex gap-3">
                    <span className={`mt-1 h-4 w-4 rounded-full ${index < 2 ? "bg-emerald-500" : "border border-slate-300 bg-white"}`} />
                    <div>
                      <p className="text-sm font-semibold text-ink">{item}</p>
                      <p className="text-xs text-slate-500">{index < 2 ? "Tamamlandı" : "Planlaşdırılıb"}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
            <ProgressPanel />
          </div>
        </div>

        <ProjectAside />
      </div>
    </>
  );
}
