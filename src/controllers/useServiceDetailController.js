import { getService, sampleReviews } from "../models/services";
import { getProvider } from "../models/providers";
import { getCategory } from "../models/categories";
import { getRelatedServices } from "../models/serviceQueries";
import { useFavorites } from "./FavoritesController";
import { useUI } from "./UIController";

export function useServiceDetailController(id) {
  const service = getService(id);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { openRequest } = useUI();

  if (!service) return { service: null };

  return {
    service,
    provider: getProvider(service.providerId),
    category: getCategory(service.category),
    related: getRelatedServices(service),
    reviews: sampleReviews,
    favored: isFavorite(service.id),
    toggleFavorite: () => toggleFavorite(service.id),
    requestService: () => openRequest(service),
  };
}
