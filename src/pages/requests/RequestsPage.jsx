import Card from "../../shared/components/Card.jsx";
import Icon from "../../shared/components/Icon.jsx";
import PageHeader from "../../shared/components/PageHeader.jsx";
import SearchBox from "../../shared/components/SearchBox.jsx";
import RequestsTable from "../../shared/tables/RequestsTable.jsx";
import { requests } from "../../data/mockData.js";
import SummaryCards from "./components/SummaryCards.jsx";

export default function RequestsPage() {
  return (
    <>
      <PageHeader
        title="Sorğular"
        subtitle="Bütün sorğular vahid cədvəldə göstərilir. Status, məsul şəxslər, prioritet və son tarix üzrə axtarış və filtr tətbiq olunur."
        actions={
          <button className="inline-flex items-center gap-2 rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700">
            <Icon name="plus" className="h-4 w-4" />
            Yeni sorğu əlavə et
          </button>
        }
      />

      <SummaryCards />

      <Card className="mt-5 p-5">
        <div className="grid gap-3 lg:grid-cols-[1.4fr_repeat(4,1fr)_auto]">
          <SearchBox placeholder="Sorğu axtar..." />
          {["Status", "Satış meneceri", "Tarix", "Prioritet"].map((label) => (
            <label key={label} className="space-y-1 text-xs font-medium text-slate-500">
              {label}
              <select className="h-10 w-full rounded-lg border border-line bg-white px-3 text-sm font-normal text-ink">
                <option>Hamısı</option>
              </select>
            </label>
          ))}
          <button className="self-end rounded-lg border border-line bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50">
            Filtrləri sıfırla
          </button>
        </div>
      </Card>

      <Card className="mt-5">
        <div className="border-b border-line px-5 py-4">
          <h2 className="text-base font-semibold text-ink">Bütün sorğular</h2>
        </div>
        <RequestsTable rows={requests} />
        <div className="flex flex-col gap-3 border-t border-line px-5 py-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <span>Ümumi 128 sorğudan 1-8 göstərilir</span>
          <div className="flex items-center gap-2">
            <span>Səhifədə göstər:</span>
            <select className="rounded-md border border-line bg-white px-3 py-2">
              <option>10</option>
            </select>
            {[1, 2, 3, 4, 5].map((page) => (
              <button key={page} className={`h-8 w-8 rounded-md ${page === 1 ? "bg-brand-600 text-white" : "hover:bg-slate-50"}`}>
                {page}
              </button>
            ))}
          </div>
        </div>
      </Card>
    </>
  );
}
