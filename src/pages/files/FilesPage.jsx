import { useMemo, useState } from "react";
import Badge from "../../shared/components/Badge.jsx";
import Card from "../../shared/components/Card.jsx";
import FormField from "../../shared/components/FormField.jsx";
import Icon from "../../shared/components/Icon.jsx";
import Modal from "../../shared/components/Modal.jsx";
import PageHeader from "../../shared/components/PageHeader.jsx";
import SearchBox from "../../shared/components/SearchBox.jsx";
import { files as initialFiles } from "../../data/mockData.js";

const emptyFile = {
  name: "",
  request: "S-2026-041",
  type: "PDF",
  size: "0 KB",
  owner: "Admin User",
  uploadedAt: "15.06.2026 10:00",
  category: "Sorğu",
};

const typeTone = {
  Excel: "emerald",
  PDF: "red",
  Word: "blue",
  DWG: "violet",
  Şəkil: "amber",
};

export default function FilesPage() {
  const [files, setFiles] = useState(initialFiles);
  const [editingFile, setEditingFile] = useState(undefined);
  const [form, setForm] = useState(emptyFile);

  const stats = useMemo(
    () => [
      ["Bütün fayllar", files.length, "blue"],
      ["BOQ və sənədlər", files.filter((file) => ["Excel", "Word", "PDF"].includes(file.type)).length, "emerald"],
      ["Sxemlər", files.filter((file) => file.type === "DWG").length, "violet"],
      ["Bu gün yüklənən", files.filter((file) => file.uploadedAt.includes("15.06.2026")).length, "amber"],
    ],
    [files],
  );

  function openCreate() {
    setEditingFile(null);
    setForm(emptyFile);
  }

  function openEdit(file) {
    setEditingFile(file);
    setForm(file);
  }

  function closeModal() {
    setEditingFile(undefined);
  }

  function submitFile(event) {
    event.preventDefault();
    if (editingFile) {
      setFiles((items) => items.map((item) => (item.id === editingFile.id ? { ...item, ...form } : item)));
    } else {
      setFiles((items) => [{ ...form, id: `F-${String(items.length + 1).padStart(3, "0")}` }, ...items]);
    }
    closeModal();
  }

  return (
    <>
      <PageHeader
        title="Fayllar"
        subtitle="Sorğu, ərazi baxışı, BOQ, DWG və təhvil sənədləri vahid fayl arxivində saxlanılır."
        actions={
          <button className="inline-flex items-center gap-2 rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700" onClick={openCreate}>
            <Icon name="upload" className="h-4 w-4" />
            Fayl əlavə et
          </button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value, tone]) => (
          <Card key={label} className="p-5">
            <p className="text-sm font-medium text-slate-600">{label}</p>
            <div className="mt-3 flex items-end justify-between">
              <strong className="text-3xl font-semibold text-ink">{value}</strong>
              <Badge tone={tone}>Arxiv</Badge>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-5 p-5">
        <div className="grid gap-3 lg:grid-cols-[1.4fr_repeat(3,1fr)_auto]">
          <SearchBox placeholder="Fayl axtar..." />
          {["Fayl tipi", "Kateqoriya", "Sorğu"].map((label) => (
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
          <h2 className="text-base font-semibold text-ink">Fayllar siyahısı</h2>
        </div>
        <div className="overflow-x-auto thin-scrollbar">
          <table className="w-full min-w-[920px] text-left text-sm">
            <thead className="text-xs font-semibold text-slate-500">
              <tr>
                {["Fayl adı", "Sorğu", "Tip", "Ölçü", "Kateqoriya", "Yükləyən", "Yüklənmə tarixi", "Əməliyyat"].map((head) => (
                  <th key={head} className="px-5 py-3">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {files.map((file) => (
                <tr key={file.id} className="border-t border-line text-xs text-slate-700 hover:bg-slate-50">
                  <td className="px-5 py-4 font-semibold text-ink">{file.name}</td>
                  <td className="px-5 py-4">{file.request}</td>
                  <td className="px-5 py-4"><Badge tone={typeTone[file.type] || "slate"}>{file.type}</Badge></td>
                  <td className="px-5 py-4">{file.size}</td>
                  <td className="px-5 py-4">{file.category}</td>
                  <td className="px-5 py-4">{file.owner}</td>
                  <td className="px-5 py-4">{file.uploadedAt}</td>
                  <td className="px-5 py-4">
                    <div className="flex gap-3 text-brand-700">
                      <button className="inline-flex items-center gap-1" onClick={() => openEdit(file)}>
                        <Icon name="edit" className="h-4 w-4" />
                        Edit
                      </button>
                      <button className="inline-flex items-center gap-1">
                        <Icon name="download" className="h-4 w-4" />
                        Yüklə
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <FileModal form={form} mode={editingFile ? "edit" : "create"} open={editingFile !== undefined} setForm={setForm} onClose={closeModal} onSubmit={submitFile} />
    </>
  );
}

function FileModal({ form, mode, open, setForm, onClose, onSubmit }) {
  const inputClass = "h-10 rounded-lg border border-line bg-white px-3 text-sm text-ink outline-none focus:border-brand-500";

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={mode === "edit" ? "Faylı redaktə et" : "Yeni fayl əlavə et"}
      description="Real fayl yükləmə backend qoşulanda aktivləşəcək; bu formada metadata yaradılır."
    >
      <form className="grid gap-4" onSubmit={onSubmit}>
        <FormField label="Fayl adı">
          <input className={inputClass} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="məs: boq_v2.xlsx" required />
        </FormField>
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label="Sorğu">
            <input className={inputClass} value={form.request} onChange={(event) => setForm({ ...form, request: event.target.value })} />
          </FormField>
          <FormField label="Tip">
            <select className={inputClass} value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })}>
              {["Excel", "PDF", "Word", "DWG", "Şəkil"].map((item) => <option key={item}>{item}</option>)}
            </select>
          </FormField>
          <FormField label="Ölçü">
            <input className={inputClass} value={form.size} onChange={(event) => setForm({ ...form, size: event.target.value })} />
          </FormField>
          <FormField label="Kateqoriya">
            <input className={inputClass} value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} />
          </FormField>
          <FormField label="Yükləyən">
            <input className={inputClass} value={form.owner} onChange={(event) => setForm({ ...form, owner: event.target.value })} />
          </FormField>
          <FormField label="Yüklənmə tarixi">
            <input className={inputClass} value={form.uploadedAt} onChange={(event) => setForm({ ...form, uploadedAt: event.target.value })} />
          </FormField>
        </div>
        <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-5 text-center text-sm text-slate-500">
          Fayl seçmə sahəsi
        </div>
        <div className="flex justify-end gap-3 border-t border-line pt-4">
          <button className="rounded-md border border-line px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50" onClick={onClose} type="button">Ləğv et</button>
          <button className="rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700" type="submit">
            {mode === "edit" ? "Yadda saxla" : "Əlavə et"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
