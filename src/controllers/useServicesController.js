import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { buildDefaultFilters, filterServices } from "../models/serviceQueries";

// Categoría presente en la URL; la vista la usa como "key" para reiniciar filtros al cambiar.
export function useCategoryParam() {
  const [params] = useSearchParams();
  return params.get("categoria") || "";
}

export function useServicesController() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const urlCategory = searchParams.get("categoria") || "";

  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState(() => buildDefaultFilters(urlCategory));

  const results = useMemo(() => filterServices(query, filters), [query, filters]);

  return {
    query,
    filters,
    setFilters,
    resetFilters: () => setFilters(buildDefaultFilters()),
    results,
    showFilters,
    toggleFilters: () => setShowFilters((s) => !s),
  };
}
