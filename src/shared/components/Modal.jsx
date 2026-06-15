import Icon from "./Icon.jsx";

export default function Modal({ title, description, children, open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 px-4 py-6">
      <div className="w-full max-w-2xl rounded-lg border border-line bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-ink">{title}</h2>
            {description && <p className="mt-1 text-sm text-muted">{description}</p>}
          </div>
          <button
            className="grid h-9 w-9 place-items-center rounded-md text-slate-500 hover:bg-slate-50 hover:text-ink"
            onClick={onClose}
            type="button"
            aria-label="Bağla"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
