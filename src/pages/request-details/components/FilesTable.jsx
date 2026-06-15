import Card from "../../../shared/components/Card.jsx";

const files = [
  ["sorgu_forma.xlsx", "Excel", "24 KB", "09.06.2026 10:15", "Murad Əliyev"],
  ["mail.pdf", "PDF", "312 KB", "09.06.2026 10:18", "Murad Əliyev"],
  ["basis_qeydleri.docx", "Word", "68 KB", "09.06.2026 14:22", "Rauf Həsənov"],
  ["ilkin_sxem.dwg", "DWG", "1.2 MB", "09.06.2026 15:05", "Rauf Həsənov"],
];

export default function FilesTable() {
  return (
    <Card>
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <h2 className="text-base font-semibold text-ink">Fayllar</h2>
        <button className="rounded-md border border-line bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Fayl əlavə et</button>
      </div>
      <div className="overflow-x-auto thin-scrollbar">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="text-xs font-semibold text-slate-500">
            <tr>
              {["Fayl adı", "Növ", "Ölçü", "Yüklənmə tarixi", "Yükləyən", ""].map((head) => (
                <th key={head} className="px-5 py-3">{head}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {files.map((file) => (
              <tr key={file[0]} className="border-t border-line text-xs text-slate-700">
                {file.map((cell) => (
                  <td key={cell} className="px-5 py-3">{cell}</td>
                ))}
                <td className="px-5 py-3 text-right text-brand-700">Yüklə</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
