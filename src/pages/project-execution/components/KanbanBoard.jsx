import { useState } from "react";
import Badge from "../../../shared/components/Badge.jsx";
import Card from "../../../shared/components/Card.jsx";
import FormField from "../../../shared/components/FormField.jsx";
import Modal from "../../../shared/components/Modal.jsx";

const tone = {
  Tamamlandı: "emerald",
  İcrada: "blue",
  Gecikir: "amber",
  Gözləyir: "amber",
  Planlanıb: "slate",
};

const emptyTask = {
  title: "",
  person: "Aysel Məmmədova",
  date: "2026-06-20",
  status: "Planlanıb",
};

export default function KanbanBoard({ columns }) {
  const [boardColumns, setBoardColumns] = useState(columns);
  const [activeColumn, setActiveColumn] = useState(undefined);
  const [form, setForm] = useState(emptyTask);
  const inputClass = "h-10 rounded-lg border border-line bg-white px-3 text-sm text-ink outline-none focus:border-brand-500";

  function openAdd(columnTitle) {
    setActiveColumn(columnTitle);
    setForm(emptyTask);
  }

  function closeModal() {
    setActiveColumn(undefined);
  }

  function submitTask(event) {
    event.preventDefault();
    setBoardColumns((items) =>
      items.map((column) => {
        if (column.title !== activeColumn) return column;
        return {
          ...column,
          count: column.count + 1,
          tasks: [[form.title, form.person, form.date, form.status], ...column.tasks],
        };
      }),
    );
    closeModal();
  }

  return (
    <>
      <div className="overflow-x-auto thin-scrollbar">
        <div className="grid min-w-[1120px] grid-cols-6 gap-3">
          {boardColumns.map((column) => (
            <Card key={column.title} className="bg-slate-50 p-3 shadow-none">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-ink">{column.title}</h2>
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-brand-700">{column.count}</span>
              </div>
              <div className="space-y-3">
                {column.tasks.map(([title, person, date, status]) => (
                  <article key={`${column.title}-${title}-${date}`} className="rounded-md border border-line bg-white p-3">
                    <h3 className="text-xs font-semibold leading-5 text-ink">{title}</h3>
                    <p className="mt-2 text-[11px] text-slate-500">{person}</p>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-500">{date}</span>
                      <Badge tone={tone[status]}>{status}</Badge>
                    </div>
                  </article>
                ))}
                <button
                  className="w-full rounded-md border border-dashed border-slate-300 bg-white py-2 text-xs font-medium text-slate-500 hover:border-brand-300 hover:text-brand-700"
                  onClick={() => openAdd(column.title)}
                  type="button"
                >
                  + Tapşırıq əlavə et
                </button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <Modal
        open={activeColumn !== undefined}
        onClose={closeModal}
        title="Layihə icrasına tapşırıq əlavə et"
        description={`${activeColumn || ""} mərhələsi üçün yeni iş kartı yaradılır.`}
      >
        <form className="grid gap-4" onSubmit={submitTask}>
          <FormField label="Tapşırıq adı">
            <input className={inputClass} value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
          </FormField>
          <div className="grid gap-4 md:grid-cols-3">
            <FormField label="Məsul şəxs">
              <input className={inputClass} value={form.person} onChange={(event) => setForm({ ...form, person: event.target.value })} />
            </FormField>
            <FormField label="Son tarix">
              <input className={inputClass} type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} />
            </FormField>
            <FormField label="Status">
              <select className={inputClass} value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
                {["Planlanıb", "Gözləyir", "İcrada", "Gecikir", "Tamamlandı"].map((item) => <option key={item}>{item}</option>)}
              </select>
            </FormField>
          </div>
          <div className="flex justify-end gap-3 border-t border-line pt-4">
            <button className="rounded-md border border-line px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50" onClick={closeModal} type="button">Ləğv et</button>
            <button className="rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700" type="submit">Əlavə et</button>
          </div>
        </form>
      </Modal>
    </>
  );
}
