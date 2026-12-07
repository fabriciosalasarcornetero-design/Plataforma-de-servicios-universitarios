import { categories } from "../models/categories";
import { countServicesByCategory } from "../models/serviceQueries";

export function useCategoriesController() {
  return {
    categories: categories.map((c) => ({ ...c, count: countServicesByCategory(c.id) })),
  };
}
