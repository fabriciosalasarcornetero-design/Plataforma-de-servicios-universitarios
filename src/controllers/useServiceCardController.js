import { getCategory } from "../models/categories";
import { getProvider } from "../models/providers";
import { getPriceUnit } from "../models/serviceQueries";
import { useFavorites } from "./FavoritesController";
import { useUI } from "./UIController";

export function useServiceCardController(service) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { openRequest } = useUI();

  return {
    category: getCategory(service.category),
    provider: getProvider(service.providerId),
    priceUnit: getPriceUnit(service.category),
    favored: isFavorite(service.id),
    toggleFavorite: () => toggleFavorite(service.id),
    requestService: () => openRequest(service),
  };
}
