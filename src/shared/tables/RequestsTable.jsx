import { Link } from "react-router-dom";
import Badge from "../components/Badge.jsx";
import Icon from "../components/Icon.jsx";

const priorityTone = {
  Yüksək: "red",
  Orta: "amber",
  Aşağı: "emerald",
};

const statusTone = {
  "Yeni sorğu": "blue",
  "Məlumat dəqiqləşir": "teal",
  "Baxış planlanır": "blue",
  "BOQ hazırlanır": "amber",
  "Təqdim edildi": "violet",
  "Təsdiq gözlənilir": "emerald",
};

export default function RequestsTable({ rows, compact = false }) {
  return (
    <div className="overflow-x-auto thin-scrollbar">
      <table className="w-full min-w-[900px] border-separate border-spacing-0 text-left text-sm">
        <thead>
          <tr className="text-xs font-semibold text-slate-500">
            <th className="px-4 py-3">Sorğu No</th>
            <th className="px-4 py-3">Müştəri</th>
            <th className="px-4 py-3">Obyekt</th>
            <th className="px-4 py-3">Satış meneceri</th>
            {!compact && <th className="px-4 py-3">Layihə meneceri</th>}
            {!compact && <th className="px-4 py-3">Prioritet</th>}
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Son tarix</th>
            {!compact && <th className="px-4 py-3 text-right">Əməliyyat</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.no} className="border-t border-line text-xs text-ink hover:bg-slate-50/70">
              <td className="border-t border-line px-4 py-3 font-medium">{row.no}</td>
              <td className="border-t border-line px-4 py-3">{row.customer}</td>
              <td className="border-t border-line px-4 py-3">{row.object}</td>
              <td className="border-t border-line px-4 py-3">{row.sales}</td>
              {!compact && <td className="border-t border-line px-4 py-3">{row.manager}</td>}
              {!compact && (
                <td className="border-t border-line px-4 py-3">
                  <Badge tone={priorityTone[row.priority]}>{row.priority}</Badge>
                </td>
              )}
              <td className="border-t border-line px-4 py-3">
                <Badge tone={statusTone[row.status]}>{row.status}</Badge>
              </td>
              <td className="border-t border-line px-4 py-3">{row.due}</td>
              {!compact && (
                <td className="border-t border-line px-4 py-3">
                  <div className="flex justify-end gap-2 text-brand-700">
                    <Link to={`/sorgular/${row.no}`} aria-label={`${row.no} bax`}>
                      <Icon name="eye" className="h-4 w-4" />
                    </Link>
                    <button aria-label={`${row.no} redaktə et`}>
                      <Icon name="edit" className="h-4 w-4" />
                    </button>
                    <button aria-label={`${row.no} menyu`}>
                      <Icon name="dots" className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
