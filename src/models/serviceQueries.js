// MODELO: reglas de negocio sobre servicios (filtrar, ordenar, relacionar, contar).
import { services } from "./services";

export const modalities = ["Presencial", "Virtual", "Ambos"];

export const sortOptions = [
  { value: "relevantes", label: "Más relevantes" },
  { value: "precio-asc", label: "Precio: menor a mayor" },
  { value: "precio-desc", label: "Precio: mayor a menor" },
  { value: "rating", label: "Mejor valorados" },
  { value: "recientes", label: "Más recientes" },
];

export const buildDefaultFilters = (category = "") => ({
  category,
  modality: "",
  minRating: 0,
  maxPrice: 50,
  sort: "relevantes",
});

const priceUnits = {
  tutorias: "por hora",
  impresiones: "por trabajo",
  fotografia: "por sesión",
  traduccion: "por texto",
};
export const getPriceUnit = (categoryId) => priceUnits[categoryId] || "por proyecto";

export function filterServices(query, filters) {
  const q = query.toLowerCase();
  const list = services.filter((s) => {
    const matchesQuery =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q);
    return (
      matchesQuery &&
      (!filters.category || s.category === filters.category) &&
      (!filters.modality || s.modality === filters.modality) &&
      s.rating >= filters.minRating &&
      s.price <= filters.maxPrice
    );
  });

  switch (filters.sort) {
    case "precio-asc":
      return list.sort((a, b) => a.price - b.price);
    case "precio-desc":
      return list.sort((a, b) => b.price - a.price);
    case "rating":
      return list.sort((a, b) => b.rating - a.rating);
    case "recientes":
      return list.sort((a, b) => b.id.localeCompare(a.id));
    default:
      return list;
  }
}

export const getTopRatedServices = (n) =>
  [...services].sort((a, b) => b.rating - a.rating).slice(0, n);

export const getRelatedServices = (service, n = 3) =>
  services.filter((s) => s.category === service.category && s.id !== service.id).slice(0, n);

export const countServicesByCategory = (categoryId) =>
  services.filter((s) => s.category === categoryId).length;

export const getHeroCollage = () => [services[0], services[3], services[7]];
