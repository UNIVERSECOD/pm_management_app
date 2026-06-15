import Icon from "../components/Icon.jsx";
import SearchBox from "../components/SearchBox.jsx";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <SearchBox />
        <div className="flex items-center gap-4">
          <button className="relative grid h-10 w-10 place-items-center rounded-lg text-slate-600 hover:bg-slate-50" aria-label="Bildirişlər">
            <Icon name="bell" className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-4 min-w-4 rounded-full bg-red-500 px-1 text-[10px] leading-4 text-white">3</span>
          </button>
          <div className="flex items-center gap-3 rounded-lg border border-line bg-white px-3 py-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-50 text-brand-700">
              <Icon name="user" className="h-4 w-4" />
            </span>
            <span className="hidden text-sm font-semibold text-ink sm:inline">Hello, User</span>
          </div>
        </div>
      </div>
    </header>
  );
}
