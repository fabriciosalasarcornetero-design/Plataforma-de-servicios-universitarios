import { SlidersHorizontal, X } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import ServiceFilters from "../components/ServiceFilters";
import {
  useCategoryParam,
  useServicesController,
} from "../../controllers/useServicesController";

// Se remonta al cambiar la categoría de la URL para reiniciar los filtros.
export default function Services() {
  return <ServicesList key={useCategoryParam()} />;
}

function ServicesList() {
  const { query, filters, setFilters, resetFilters, results, showFilters, toggleFilters } =
    useServicesController();

  return (
    <div className="bg-mist py-8">
      <div className="container-app">
        <div className="mb-5 flex items-center justify-between gap-3">
          <p className="text-sm text-graphite">
            {query ? (
              <>
                Resultados para <span className="font-bold text-ink">“{query}”</span> ·{" "}
              </>
            ) : null}
            <span className="font-semibold text-ink">{results.length}</span> servicios encontrados
          </p>
          <button
            type="button"
            onClick={toggleFilters}
            className="flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-ink shadow-card lg:hidden"
          >
            {showFilters ? <X size={16} /> : <SlidersHorizontal size={16} />}
            Filtros
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[270px_1fr]">
          <div className={`${showFilters ? "block" : "hidden"} lg:block`}>
            <ServiceFilters
              filters={filters}
              setFilters={setFilters}
              onReset={resetFilters}
            />
          </div>

          {results.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((s) => (
                <ServiceCard key={s.id} service={s} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-black/15 bg-white p-12 text-center">
              <p className="font-bold text-ink">No encontramos servicios con esos filtros</p>
              <p className="mt-1 text-sm text-graphite">
                Intenta ajustar la categoría, el precio o el término de búsqueda.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
