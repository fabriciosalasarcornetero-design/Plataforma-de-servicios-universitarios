import { categories } from "../../models/categories";
import { modalities, sortOptions } from "../../models/serviceQueries";

export default function ServiceFilters({ filters, setFilters, onReset }) {
  const update = (key, value) => setFilters((f) => ({ ...f, [key]: value }));

  const toggleModality = (m) => {
    setFilters((f) => ({
      ...f,
      modality: f.modality === m ? "" : m,
    }));
  };

  return (
    <aside className="w-full space-y-6 rounded-2xl bg-white p-5 shadow-card ring-1 ring-black/5 lg:sticky lg:top-24 lg:w-72">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-extrabold text-ink">Filtros</h3>
        <button
          onClick={onReset}
          className="text-sm font-semibold text-violet hover:underline"
        >
          Limpiar
        </button>
      </div>

      <div>
        <p className="mb-2 text-sm font-bold text-ink">Categoría</p>
        <div className="flex flex-wrap gap-2">
          <Chip
            active={filters.category === ""}
            onClick={() => update("category", "")}
            label="Todas"
          />
          {categories.map((c) => (
            <Chip
              key={c.id}
              active={filters.category === c.id}
              onClick={() => update("category", c.id)}
              label={c.name}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-ink">Modalidad</p>
        <div className="flex flex-wrap gap-2">
          {modalities.map((m) => (
            <Chip
              key={m}
              active={filters.modality === m}
              onClick={() => toggleModality(m)}
              label={m}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 flex items-center justify-between text-sm font-semibold text-ink">
          Precio máximo <span className="text-graphite">S/ {filters.maxPrice}</span>
        </p>
        <input
          type="range"
          min={10}
          max={50}
          step={5}
          value={filters.maxPrice}
          onChange={(e) => update("maxPrice", Number(e.target.value))}
          className="w-full accent-leaf"
        />
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-ink">Valoración mínima</p>
        <div className="flex gap-2">
          {[0, 4, 4.5].map((r) => (
            <Chip
              key={r}
              active={filters.minRating === r}
              onClick={() => update("minRating", r)}
              label={r === 0 ? "Todas" : `${r}+`}
            />
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-semibold text-ink">Ordenar por</p>
        <select
          value={filters.sort}
          onChange={(e) => update("sort", e.target.value)}
          className="w-full rounded-xl border border-black/10 bg-mist px-3 py-2.5 text-sm font-medium text-ink outline-none focus:border-leaf"
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      
    </aside>
  );
}

function Chip({ active, onClick, label }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
        active
          ? "border-ink bg-ink text-white"
          : "border-transparent bg-mist text-graphite hover:border-leaf hover:text-leaf"
      }`}
    >
      {label}
    </button>
  );
}
