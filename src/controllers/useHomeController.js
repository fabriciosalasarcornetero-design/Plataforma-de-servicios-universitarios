import { categories } from "../models/categories";
import { getTopRatedServices } from "../models/serviceQueries";

export function useHomeController() {
  return {
    featured: getTopRatedServices(3),
    exploreCategories: categories.slice(0, 4),
  };
}
