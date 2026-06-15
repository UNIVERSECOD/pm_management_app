export default function FormField({ label, children }) {
  return (
    <label className="space-y-1.5 text-sm font-medium text-slate-600">
      {label}
      {children}
    </label>
  );
}
