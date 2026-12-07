import { Link } from "react-router-dom";
import { categoryIcons } from "../icons";

export default function CategoryCard({ category, count }) {
  const Icon = categoryIcons[category.icon];
  const isViolet = category.accent === "violet";

  return (
    <Link
      to={`/servicios?categoria=${category.id}`}
      className="group relative flex h-full flex-col gap-3 rounded-2xl bg-white p-5 shadow-card ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-cardHover"
    >
      {count !== undefined && (
        <span
          className={`absolute right-4 top-4 grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-xs font-bold ${
            isViolet ? "bg-violet-soft text-violet" : "bg-lime-soft text-leaf"
          }`}
        >
          {count}
        </span>
      )}
      <span
        className={`grid h-12 w-12 place-items-center rounded-xl transition ${
          isViolet
            ? "bg-violet-soft text-violet group-hover:bg-violet group-hover:text-white"
            : "bg-lime-soft text-leaf group-hover:bg-leaf group-hover:text-white"
        }`}
      >
        <Icon size={22} />
      </span>
      <h3 className="mt-1 text-lg font-extrabold text-ink">{category.name}</h3>
      {category.items?.length > 0 ? (
        <ul className="space-y-1.5 text-sm text-graphite">
          {category.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-graphite">{category.description}</p>
      )}
    </Link>
  );
}
