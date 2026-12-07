import CategoryCard from "../components/CategoryCard";
import { useCategoriesController } from "../../controllers/useCategoriesController";

export default function Categories() {
  const { categories } = useCategoriesController();

  return (
    <div className="bg-mist py-14">
      <div className="container-app">
        <div className="mb-10 max-w-xl">
          <h1 className="text-4xl font-extrabold text-ink md:text-5xl">
            Categorías
          </h1>
          <p className="mt-3 text-graphite">
            Explora todos los tipos de servicios disponibles en Campus
            Servicios y encuentra el que se ajuste a lo que necesitas.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <CategoryCard key={c.id} category={c} count={c.count} />
          ))}
        </div>
      </div>
    </div>
  );
}
