import { Link, useParams } from "react-router-dom";
import Badge from "../../shared/components/Badge.jsx";
import Card from "../../shared/components/Card.jsx";
import Icon from "../../shared/components/Icon.jsx";
import PageHeader from "../../shared/components/PageHeader.jsx";
import Pipeline from "../../shared/components/Pipeline.jsx";
import ActivityFeed from "../dashboard/components/ActivityFeed.jsx";
import { activity, requests } from "../../data/mockData.js";
import FilesTable from "./components/FilesTable.jsx";
import SiteVisitCard from "./components/SiteVisitCard.jsx";

export default function RequestDetailsPage() {
  const { requestId } = useParams();
  const request = requests.find((item) => item.no === requestId) || requests[0];

  return (
    <>
      <PageHeader
        title="Sorğu detalları"
        subtitle="Layihə məlumatı, əraziyə baxış, fayllar, BOQ mərhələsi və dəyişiklik tarixçəsi bir kartda saxlanılır."
        actions={
          <Link to="/sorgular" className="inline-flex items-center gap-2 rounded-md border border-line bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            <Icon name="arrow" className="h-4 w-4" />
            Geri qayıt
          </Link>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-5">
          <Card className="p-5">
            <div className="grid gap-4 lg:grid-cols-[1.4fr_repeat(5,1fr)]">
              <div className="flex items-center gap-4">
                <div className="grid h-14 w-14 place-items-center rounded-lg bg-blue-50 text-blue-700">
                  <Icon name="file" className="h-7 w-7" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-ink">{request.no} - {request.customer} / {request.object}</h2>
                  <div className="mt-2 flex gap-2">
                    <Badge tone="blue">{request.status}</Badge>
                    <Badge tone="red">{request.priority}</Badge>
                  </div>
                </div>
              </div>
              {[
                ["Müştəri", request.customer],
                ["Obyekt", request.object],
                ["Satış meneceri", request.sales],
                ["Layihə meneceri", request.manager],
                ["Planlaşdırılan deadline", "22.06.2026"],
              ].map(([label, value]) => (
                <div key={label} className="border-l border-line pl-4">
                  <p className="text-xs font-medium text-slate-500">{label}</p>
                  <p className="mt-2 text-sm font-semibold text-ink">{value}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <Pipeline />
          </Card>

          <div className="grid gap-5 lg:grid-cols-2">
            <Card className="p-5">
              <h2 className="text-base font-semibold text-ink">Layihə haqqında məlumat</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Azərsun şirkətinin Xırdalan anbarında təhlükəsizlik və şəbəkə infrastrukturunun
                təkmilləşdirilməsi layihəsi nəzərdə tutulur. Layihə çərçivəsində müşahidə sistemi,
                girişə nəzarət və strukturlaşdırılmış şəbəkə infrastrukturu qurulacaq.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700">
                {["Kamera sayı: 28 ədəd", "Girişə nəzarət: 6 qapı", "Kabel xətti: təxmini 1200 m", "Şəbəkə nöqtələri: 42 ədəd"].map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
            <SiteVisitCard />
          </div>

          <FilesTable />
        </div>

        <ActivityFeed items={activity} title="Şərhlər və tarixçə" />
      </div>
    </>
  );
}
