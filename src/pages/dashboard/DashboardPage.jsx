import Card from "../../shared/components/Card.jsx";
import PageHeader from "../../shared/components/PageHeader.jsx";
import Pipeline from "../../shared/components/Pipeline.jsx";
import RequestsTable from "../../shared/tables/RequestsTable.jsx";
import { activity, requests, workload } from "../../data/mockData.js";
import DashboardStats from "./components/DashboardStats.jsx";
import LineChartMock from "./components/LineChartMock.jsx";
import ActivityFeed from "./components/ActivityFeed.jsx";

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Ana panel"
        subtitle="Yeni sorğular, BOQ mərhələsi, icrada olan və tamamlanmış layihələr üzrə ümumi vəziyyət."
      />

      <DashboardStats />

      <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-5">
          <Card className="p-5">
            <h2 className="mb-5 text-base font-semibold text-ink">Sorğu və layihə mərhələləri üzrə ümumi vəziyyət</h2>
            <Pipeline />
          </Card>

          <Card>
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="text-base font-semibold text-ink">Son daxil olan sorğular</h2>
              <a className="text-sm font-medium text-brand-700" href="/sorgular">
                Bütün sorğulara bax
              </a>
            </div>
            <RequestsTable rows={requests.slice(0, 5)} compact />
          </Card>

          <div className="grid gap-5 lg:grid-cols-2">
            <Card className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-semibold text-ink">Aylıq sorğu statistikası</h2>
                <select className="rounded-md border border-line bg-white px-3 py-2 text-xs text-slate-600">
                  <option>Bu il</option>
                </select>
              </div>
              <LineChartMock />
            </Card>
            <Card className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-base font-semibold text-ink">Məsul şəxslər üzrə yük</h2>
                <select className="rounded-md border border-line bg-white px-3 py-2 text-xs text-slate-600">
                  <option>Aktiv layihələr</option>
                </select>
              </div>
              <div className="space-y-4">
                {workload.map((person) => (
                  <div key={person.name} className="grid grid-cols-[120px_1fr_42px] items-center gap-3 text-xs">
                    <span className="text-slate-700">{person.name}</span>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div className="h-2 rounded-full bg-brand-600" style={{ width: `${person.value * 10}%` }} />
                    </div>
                    <span className="text-right font-medium text-ink">{person.value} / 10</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        <ActivityFeed items={activity} title="Son yeniliklər" />
      </div>
    </>
  );
}
