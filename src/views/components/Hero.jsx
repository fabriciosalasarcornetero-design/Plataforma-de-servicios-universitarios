import { Search, LayoutGrid, ChevronDown, Star } from "lucide-react";
import { useHeroController } from "../../controllers/useHeroController";

export default function Hero() {
  const { query, setQuery, category, setCategory, handleSearch, categories, collage } =
    useHeroController();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-lime-soft/70 via-white to-mist">
      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lime/25 blur-3xl" />
      <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-violet/10 blur-3xl" />

      <div className="container-app relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.05fr_1fr]">
        <div className="animate-fadeUp">
          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em] text-graphite">
            <span className="h-0.5 w-9 bg-leaf" />
            Estudiantes que apoyan estudiantes
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] text-ink md:text-5xl lg:text-[3.4rem]">
            Encuentra el servicio que necesitas,{" "}
            <span className="text-leaf">dentro de tu campus</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-graphite">
            Conecta con estudiantes que ofrecen servicios útiles, rápidos y a
            precios accesibles. Rápido, seguro y confiable.
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-8 flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-cardHover sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-2 px-3 py-2.5">
              <Search size={18} className="shrink-0 text-graphite" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="¿Qué servicio necesitas hoy?"
                aria-label="Buscar servicio"
                className="w-full bg-transparent text-sm outline-none placeholder:text-graphite/70"
              />
            </div>
            <label className="relative flex items-center gap-2 rounded-full border border-black/10 px-3 py-2.5 text-sm text-graphite">
              <LayoutGrid size={15} className="shrink-0" />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Categoría"
                className="w-full appearance-none bg-transparent pr-5 text-sm outline-none"
              >
                <option value="">Todas las categorías</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute right-3" />
            </label>
            <button
              type="submit"
              className="rounded-xl bg-lime px-7 py-3 text-sm font-bold text-ink transition hover:bg-leaf hover:text-white"
            >
              Buscar
            </button>
          </form>
        </div>

        <div className="relative mx-auto w-full max-w-lg animate-fadeUp [animation-delay:120ms]">
          <div className="grid h-[340px] grid-cols-2 grid-rows-2 gap-3 md:h-[400px]">
            <img
              src={collage[0].image}
              alt={collage[0].title}
              className="row-span-2 h-full w-full rounded-3xl object-cover shadow-cardHover"
            />
            <img
              src={collage[1].image}
              alt={collage[1].title}
              className="h-full w-full rounded-3xl object-cover shadow-cardHover"
            />
            <img
              src={collage[2].image}
              alt={collage[2].title}
              className="h-full w-full rounded-3xl object-cover shadow-cardHover"
            />
          </div>

          <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-cardHover md:-left-8">
            <div className="h-11 w-11 rounded-full bg-gradient-to-br from-lime to-leaf" />
            <div>
              <p className="text-sm font-bold text-ink">Andrea M.</p>
              <p className="text-xs text-graphite">Diseño de presentaciones</p>
            </div>
            <span className="ml-2 flex items-center gap-1 rounded-full bg-lime-soft px-2.5 py-1 text-xs font-bold text-leaf">
              <Star size={12} className="fill-leaf" /> 4.9
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
