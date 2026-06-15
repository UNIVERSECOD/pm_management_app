import Icon from "./Icon.jsx";

export default function SearchBox({ placeholder = "Axtarış..." }) {
  return (
    <label className="flex h-10 w-full max-w-sm items-center gap-2 rounded-lg border border-line bg-white px-3 text-sm text-muted">
      <Icon name="search" className="h-4 w-4" />
      <input className="w-full border-0 bg-transparent text-ink outline-none placeholder:text-muted" placeholder={placeholder} />
    </label>
  );
}
