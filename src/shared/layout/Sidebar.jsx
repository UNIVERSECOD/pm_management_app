import { NavLink } from "react-router-dom";
import Icon from "../components/Icon.jsx";

const navItems = [
  { to: "/ana-panel", label: "Ana panel", icon: "home" },
  { to: "/sorgular", label: "Sorğular", icon: "file" },
  { to: "/layihe-icrasi", label: "Layihə icrası", icon: "briefcase" },
  { to: "/tapsiriqlar", label: "Tapşırıqlar", icon: "check" },
  { to: "/fayllar", label: "Fayllar", icon: "file" },
  { to: "/hesabatlar", label: "Hesabatlar", icon: "chart" },
];

export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 border-r border-line bg-white lg:flex lg:flex-col">
      <div className="flex h-20 items-center gap-3 px-6">
        <div className="grid h-10 w-10 place-items-center rounded-lg bg-brand-600 text-white">
          <span className="text-lg font-bold">L</span>
        </div>
        <div className="text-sm font-semibold leading-5 text-ink">
          Layihə Sorğularının
          <br />
          İdarəetmə Sistemi
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-4 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium transition ${
                isActive ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-50 hover:text-ink"
              }`
            }
          >
            <Icon name={item.icon} className="h-5 w-5" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <button className="m-4 flex items-center gap-3 rounded-md px-3 py-3 text-sm text-muted hover:bg-slate-50">
        <span className="grid h-7 w-7 place-items-center rounded-full border border-line">‹</span>
        Menünü daralt
      </button>
    </aside>
  );
}
