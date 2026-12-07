import { Link, NavLink } from "react-router-dom";
import { Search, Menu, X, Link2, Bell, User } from "lucide-react";
import { useHeaderController } from "../../controllers/useHeaderController";

const navItems = [
  { to: "/", label: "Inicio", end: true },
  { to: "/servicios", label: "Servicios" },
  { to: "/categorias", label: "Categorías" },
  { to: "/como-funciona", label: "Cómo funciona" },
  { to: "/nosotros", label: "Nosotros" },
];

export default function Header() {
  const { query, setQuery, menuOpen, toggleMenu, closeMenu, handleSearch, openLogin } =
    useHeaderController();

  return (
    <header className="sticky top-0 z-40 bg-white/95 shadow-[0_1px_0_rgba(23,35,45,0.06)] backdrop-blur">
      <div className="container-app flex h-[68px] items-center justify-between gap-6">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-lime">
            <Link2 size={19} strokeWidth={2.5} />
          </span>
          <span className="leading-none">
            <span className="block text-xl font-extrabold tracking-tight text-ink">
              Campus
            </span>
            <span className="block text-[11px] font-bold tracking-wide text-leaf">
              Servicios
            </span>
          </span>
        </Link>

        <nav className="hidden h-full items-center gap-8 text-sm font-semibold lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative flex h-full items-center transition-colors hover:text-leaf ${
                  isActive
                    ? "text-ink after:absolute after:bottom-3 after:left-0 after:h-[3px] after:w-full after:rounded-full after:bg-leaf"
                    : "text-graphite"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <form
            onSubmit={handleSearch}
            className="flex items-center gap-2 rounded-full bg-mist px-4 py-2.5 ring-1 ring-black/5 focus-within:ring-leaf"
          >
            <Search size={16} className="text-graphite" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar servicio..."
              aria-label="Buscar servicio"
              className="w-40 bg-transparent text-sm outline-none placeholder:text-graphite/70"
            />
          </form>
          <button
            aria-label="Notificaciones"
            className="relative grid h-10 w-10 place-items-center rounded-full text-ink transition hover:bg-mist"
          >
            <Bell size={19} />
            <span className="absolute right-2 top-2 grid h-4 w-4 place-items-center rounded-full bg-violet text-[9px] font-bold text-white">
              1
            </span>
          </button>
          <button
            onClick={openLogin}
            aria-label="Iniciar sesión"
            className="grid h-10 w-10 place-items-center rounded-full bg-ink text-lime transition hover:bg-black"
          >
            <User size={18} />
          </button>
          <Link
            to="/publicar"
            className="rounded-xl bg-lime px-5 py-2.5 text-sm font-bold text-ink shadow-card transition hover:bg-leaf hover:text-white"
          >
            Publicar mi servicio
          </Link>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-full text-ink md:hidden"
          onClick={() => toggleMenu()}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="animate-fadeUp border-t border-black/5 bg-white px-5 pb-6 pt-4 md:hidden">
          <form
            onSubmit={handleSearch}
            className="mb-4 flex items-center gap-2 rounded-full bg-mist px-4 py-2.5"
          >
            <Search size={16} className="text-graphite" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="¿Qué servicio necesitas hoy?"
              aria-label="Buscar servicio"
              className="w-full bg-transparent text-sm outline-none placeholder:text-graphite/70"
            />
          </form>
          <nav className="flex flex-col gap-1 text-base font-semibold text-ink">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 ${isActive ? "bg-lime/20 text-leaf" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3">
            <button
              onClick={() => {
                openLogin();
                closeMenu();
              }}
              className="rounded-xl border border-black/10 py-2.5 text-sm font-semibold text-ink"
            >
              Iniciar sesión
            </button>
            <Link
              to="/publicar"
              onClick={closeMenu}
              className="rounded-xl bg-lime py-2.5 text-center text-sm font-bold text-ink"
            >
              Publicar mi servicio
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
