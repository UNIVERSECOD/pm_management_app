import { useMemo, useState } from "react";
import Badge from "../../shared/components/Badge.jsx";
import Card from "../../shared/components/Card.jsx";
import FormField from "../../shared/components/FormField.jsx";
import Icon from "../../shared/components/Icon.jsx";
import Modal from "../../shared/components/Modal.jsx";
import PageHeader from "../../shared/components/PageHeader.jsx";
import SearchBox from "../../shared/components/SearchBox.jsx";
import { tasks as initialTasks } from "../../data/mockData.js";

const emptyTask = {
  title: "",
  project: "Azərsun / Xırdalan anbarı",
  owner: "Aysel İbrahimova",
  stage: "Planlama",
  status: "Planlanıb",
  priority: "Orta",
  due: "2026-06-20",
};

const statusTone = {
  Tamamlandı: "emerald",
  İcrada: "blue",
  Gecikir: "amber",
  Gözləyir: "amber",
  Planlanıb: "slate",
};

const priorityTone = {
  Yüksək: "red",
  Orta: "amber",
  Aşağı: "emerald",
};

export default function TasksPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [editingTask, setEditingTask] = useState(undefined);
  const [form, setForm] = useState(emptyTask);

  const stats = useMemo(
    () => [
      ["Bütün tapşırıqlar", tasks.length, "blue"],
      ["İcrada", tasks.filter((task) => task.status === "İcrada").length, "emerald"],
      ["Gecikən", tasks.filter((task) => task.status === "Gecikir").length, "amber"],
      ["Yüksək prioritet", tasks.filter((task) => task.priority === "Yüksək").length, "red"],
    ],
    [tasks],
  );

  function openCreate() {
    setEditingTask(null);
    setForm(emptyTask);
  }

  function openEdit(task) {
    setEditingTask(task);
    setForm(task);
  }

  function closeModal() {
    setEditingTask(undefined);
  }

  function submitTask(event) {
    event.preventDefault();
    if (editingTask) {
      setTasks((items) => items.map((item) => (item.id === editingTask.id ? { ...item, ...form } : item)));
    } else {
      setTasks((items) => [{ ...form, id: `T-${String(items.length + 1).padStart(3, "0")}` }, ...items]);
    }
    closeModal();
  }

  return (
    <>
      <PageHeader
        title="Tapşırıqlar"
        subtitle="Məsul şəxs, mərhələ, prioritet və son tarix üzrə işlərin gündəlik icrası izlənir."
        actions={
          <button className="inline-flex items-center gap-2 rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700" onClick={openCreate}>
            <Icon name="plus" className="h-4 w-4" />
            Yeni tapşırıq
          </button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, tone]) => (
          <Card key={label} className="p-5">
            <p className="text-sm font-medium text-slate-600">{label}</p>
            <div className="mt-3 flex items-end justify-between">
              <strong className="text-3xl font-semibold text-ink">{value}</strong>
              <Badge tone={tone}>Aktiv</Badge>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-5 p-5">
        <div className="grid gap-3 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <SearchBox placeholder="Tapşırıq axtar..." />
          {["Status", "Məsul şəxs", "Mərhələ", "Prioritet"].map((label) => (
            <label key={label} className="space-y-1 text-xs font-medium text-slate-500">
              {label}
              <select className="h-10 w-full rounded-lg border border-line bg-white px-3 text-sm font-normal text-ink">
                <option>Hamısı</option>
              </select>
            </label>
          ))}
        </div>
      </Card>

      <Card className="mt-5">
        <div className="border-b border-line px-5 py-4">
          <h2 className="text-base font-semibold text-ink">Tapşırıqlar siyahısı</h2>
        </div>
        <div className="overflow-x-auto thin-scrollbar">
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="text-xs font-semibold text-slate-500">
              <tr>
                {["Tapşırıq", "Layihə", "Məsul şəxs", "Mərhələ", "Prioritet", "Status", "Son tarix", "Əməliyyat"].map((head) => (
                  <th key={head} className="px-5 py-3">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-t border-line text-xs text-slate-700 hover:bg-slate-50">
                  <td className="px-5 py-4 font-semibold text-ink">{task.title}</td>
                  <td className="px-5 py-4">{task.project}</td>
                  <td className="px-5 py-4">{task.owner}</td>
                  <td className="px-5 py-4">{task.stage}</td>
                  <td className="px-5 py-4"><Badge tone={priorityTone[task.priority]}>{task.priority}</Badge></td>
                  <td className="px-5 py-4"><Badge tone={statusTone[task.status]}>{task.status}</Badge></td>
                  <td className="px-5 py-4">{task.due}</td>
                  <td className="px-5 py-4">
                    <button className="inline-flex items-center gap-2 text-brand-700" onClick={() => openEdit(task)}>
                      <Icon name="edit" className="h-4 w-4" />
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <TaskModal form={form} open={editingTask !== undefined} setForm={setForm} onClose={closeModal} onSubmit={submitTask} mode={editingTask ? "edit" : "create"} />
    </>
  );
}

function TaskModal({ form, mode, open, setForm, onClose, onSubmit }) {
  const inputClass = "h-10 rounded-lg border border-line bg-white px-3 text-sm text-ink outline-none focus:border-brand-500";

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={mode === "edit" ? "Tapşırığı redaktə et" : "Yeni tapşırıq yarat"}
      description="Tapşırığın mərhələsini, məsul şəxsi və icra tarixini qeyd edin."
    >
      <form className="grid gap-4" onSubmit={onSubmit}>
        <FormField label="Başlıq">
          <input className={inputClass} value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
        </FormField>
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label="Layihə">
            <input className={inputClass} value={form.project} onChange={(event) => setForm({ ...form, project: event.target.value })} />
          </FormField>
          <FormField label="Məsul şəxs">
            <input className={inputClass} value={form.owner} onChange={(event) => setForm({ ...form, owner: event.target.value })} />
          </FormField>
          <FormField label="Mərhələ">
            <select className={inputClass} value={form.stage} onChange={(event) => setForm({ ...form, stage: event.target.value })}>
              {["Planlama", "Satınalma", "Hazırlıq", "İcra", "Test", "Təhvil"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </FormField>
          <FormField label="Status">
            <select className={inputClass} value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}>
              {["Planlanıb", "Gözləyir", "İcrada", "Gecikir", "Tamamlandı"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </FormField>
          <FormField label="Prioritet">
            <select className={inputClass} value={form.priority} onChange={(event) => setForm({ ...form, priority: event.target.value })}>
              {["Aşağı", "Orta", "Yüksək"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </FormField>
          <FormField label="Son tarix">
            <input className={inputClass} type="date" value={form.due} onChange={(event) => setForm({ ...form, due: event.target.value })} />
          </FormField>
        </div>
        <div className="flex justify-end gap-3 border-t border-line pt-4">
          <button className="rounded-md border border-line px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50" onClick={onClose} type="button">Ləğv et</button>
          <button className="rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700" type="submit">
            {mode === "edit" ? "Yadda saxla" : "Yarat"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
